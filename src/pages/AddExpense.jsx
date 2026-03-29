import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useExpenses } from '../hooks/useExpenses.js'
import { CATEGORIES, today } from '../lib/helpers.js'

export default function AddExpense() {
  const navigate = useNavigate()
  const { addExpense } = useExpenses()
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(today())
  const [desc, setDesc] = useState('')
  const [cat, setCat] = useState('Other')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  function showToast(msg) {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2800)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!amount || Number(amount) <= 0) return showToast('Enter a valid amount')
    if (!date) return showToast('Select a date')
    if (!desc.trim()) return showToast('Add a description')
    try {
      setSaving(true)
      await addExpense({ amount: Number(amount), description: desc.trim(), category: cat, date })
      showToast('Expense saved! 🎯')
      setAmount('')
      setDesc('')
      setDate(today())
      setCat('Other')
    } catch (err) {
      showToast('Error: ' + err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <div style={s.header}>
        <h1 style={s.h1}>Add Expense</h1>
        <p style={s.sub}>Log what you spent today</p>
      </div>

      <div style={s.card}>
        <form onSubmit={handleSubmit}>
          <div style={s.grid}>
            <div style={s.group}>
              <label style={s.label}>Amount (₹) *</label>
              <input
                type="number"
                placeholder="0.00"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                style={s.input}
                required
              />
            </div>

            <div style={s.group}>
              <label style={s.label}>Date *</label>
              <input
                type="date"
                value={date}
                max={today()}
                onChange={e => setDate(e.target.value)}
                style={s.input}
                required
              />
            </div>

            <div style={{ ...s.group, gridColumn: '1 / -1' }}>
              <label style={s.label}>Description / Reason *</label>
              <textarea
                placeholder="What did you spend on? e.g. Lunch at Meghana Foods, Uber to airport..."
                value={desc}
                onChange={e => setDesc(e.target.value)}
                style={{ ...s.input, minHeight: 100, resize: 'vertical' }}
                required
              />
            </div>

            <div style={{ ...s.group, gridColumn: '1 / -1' }}>
              <label style={s.label}>Category</label>
              <div style={s.cats}>
                {CATEGORIES.map(c => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setCat(c.label)}
                    style={{
                      ...s.chip,
                      ...(cat === c.label ? s.chipSelected : {}),
                    }}
                  >
                    <span style={{ fontSize: 15 }}>{c.icon}</span>
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={s.actions}>
            <button type="button" style={s.cancelBtn} onClick={() => navigate('/app/dashboard')}>
              Cancel
            </button>
            <button type="submit" style={s.submitBtn} disabled={saving}>
              {saving ? 'Saving...' : 'Save Expense'}
            </button>
          </div>
        </form>
      </div>

      <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
    </div>
  )
}

const s = {
  header: { marginBottom: 24 },
  h1: { fontSize: 26, fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.5px' },
  sub: { fontSize: 13, color: 'var(--muted)', marginTop: 4 },
  card: { background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 28 },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 },
  group: { display: 'flex', flexDirection: 'column', gap: 8 },
  label: { fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', color: 'var(--muted)' },
  input: {},
  cats: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  chip: { display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', border: '1.5px solid var(--border)', borderRadius: 20, background: 'var(--surface)', fontSize: 13, fontWeight: 500, color: 'var(--muted)', cursor: 'pointer', fontFamily: 'var(--font)', transition: 'all 0.15s' },
  chipSelected: { borderColor: 'var(--accent)', background: 'var(--accent-light)', color: 'var(--accent)' },
  actions: { display: 'flex', gap: 12, marginTop: 24, justifyContent: 'flex-end' },
  cancelBtn: { padding: '12px 24px', background: 'transparent', color: 'var(--muted)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font)', fontSize: 14, fontWeight: 600, cursor: 'pointer' },
  submitBtn: { padding: '12px 32px', background: 'var(--accent)', color: 'white', border: 'none', borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font)', fontSize: 15, fontWeight: 600, cursor: 'pointer', transition: 'opacity 0.15s' },
}
