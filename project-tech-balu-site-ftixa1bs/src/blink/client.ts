import { createClient } from '@blinkdotnew/sdk'

export const blink = createClient({
  projectId: import.meta.env.VITE_BLINK_PROJECT_ID || 'tech-balu-site-ftixa1bs',
  publishableKey: import.meta.env.VITE_BLINK_PUBLISHABLE_KEY || 'blnk_pk_AyxGU-z3YrZNgd9EfFY0vcLPhIDvaRZg',
  authRequired: false,
  auth: { mode: 'managed' },
})
