import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  )

  const { type, from } = await req.json()
  const VAPID_PRIVATE_KEY = Deno.env.get('VAPID_PRIVATE_KEY')!
  const VAPID_PUBLIC_KEY = Deno.env.get('VAPID_PUBLIC_KEY')!
  const VAPID_SUBJECT = Deno.env.get('VAPID_SUBJECT') || 'mailto:hello@example.com'

  const payload = JSON.stringify({
    title: 'Thinking of Rasha 💗',
    body: type === 'note'
      ? `${from} left you a memory ✨`
      : 'Someone is thinking of you right now 💗',
  })

  const { data: subs } = await supabase.from('push_subscriptions').select('subscription')
  if (!subs || subs.length === 0) return new Response('no subscribers', { headers: corsHeaders })

  const results = await Promise.allSettled(
    subs.map(async ({ subscription }) => {
      const sub = JSON.parse(subscription)
      const { sendNotification, setVapidDetails } = await import('npm:web-push@3.6.7')
      setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY)
      await sendNotification(sub, payload)
    })
  )

  return new Response(JSON.stringify({ sent: results.filter(r => r.status === 'fulfilled').length }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
})
