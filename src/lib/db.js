/**
 * Supabase client — free tier gives you:
 *  - Unlimited rows (only 500MB file storage limit, rows are free)
 *  - 50,000 monthly active users
 *  - Works directly from the browser, no server needed
 *
 * HOW TO SET UP (3 mins):
 * 1. Go to https://supabase.com → Sign up free
 * 2. Click "New Project" → name it "spendly"
 * 3. Set a database password → Create project (wait ~1 min)
 * 4. Go to Project Settings → API
 *    - Copy "Project URL"       → VITE_SUPABASE_URL
 *    - Copy "anon public" key   → VITE_SUPABASE_ANON_KEY
 * 5. Go to SQL Editor → paste the SQL below → Run
 */

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

async function supabase(path, options = {}) {
  const url = `${SUPABASE_URL}/rest/v1${path}`
  const res = await fetch(url, {
    ...options,
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation',
      ...options.headers,
    },
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || `Supabase error ${res.status}`)
  }
  const text = await res.text()
  return text ? JSON.parse(text) : []
}

export async function getExpenses(userId, from = null, to = null) {
  let query = `/expenses?user_id=eq.${encodeURIComponent(userId)}&order=date.desc,created_at.desc`
  if (from) query += `&date=gte.${from}`
  if (to)   query += `&date=lte.${to}`
  return await supabase(query)
}

export async function addExpense(userId, { amount, description, category, date }) {
  const rows = await supabase('/expenses', {
    method: 'POST',
    body: JSON.stringify({ user_id: userId, amount, description, category, date }),
  })
  return Array.isArray(rows) ? rows[0] : rows
}

export async function deleteExpense(userId, id) {
  await supabase(`/expenses?id=eq.${id}&user_id=eq.${encodeURIComponent(userId)}`, {
    method: 'DELETE',
  })
}
