import { useNavigate } from 'react-router-dom'
import { useExpenses } from '../hooks/useExpenses.js'
import { fmtAmount, fmtDate, today, currentMonthKey, getCatMeta, CAT_COLORS } from '../lib/helpers.js'

export default function Dashboard() {
  const { expenses, loading, deleteExpense } = useExpenses()
  const navigate = useNavigate()

  const now = today()
  const thisMonth = currentMonthKey()
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const d = new Date()

  const total = expenses.reduce((s, e) => s + Number(e.amount), 0)
  const monthTotal = expenses.filter(e => e.date?.slice(0, 7) === thisMonth).reduce((s, e) => s + Number(e.amount), 0)
  const todayTotal = expenses.filter(e => e.date === now).reduce((s, e) => s + Number(e.amount), 0)

  const recent = expenses.slice(0, 10)

  return (
    <div>
      <div style={s.header}>
        <div>
          <h1 style={s.h1}>Dashboard</h1>
          <p style={s.sub}>{d.toDateString()}</p>
        </div>
        <button style={s.addBtn} onClick={() => navigate('/app/add')}>+ Add Expense</button>
      </div>

      {loading ? (
        <div className="spinner" />
      ) : (
        <>
          <div style={s.statsGrid}>
            <StatCard label="Total spent" value={total} sub="All time" accent />
            <StatCard label={`${months[d.getMonth()]} ${d.getFullYear()}`} value={monthTotal} sub="This month" />
            <StatCard label="Today" value={todayTotal} sub={d.toLocaleDateString('en-IN', { weekday: 'long' })} />
          </div>

          <div style={s.sectionHeader}>
            <span style={s.sectionTitle}>Recent expenses</span>
            <span style={s.badge}>{expenses.length} entries</span>
          </div>

          {!recent.length ? (
            <Empty />
          ) : (
            <div style={s.list}>
              {recent.map(e => (
                <ExpenseRow key={e.id} e={e} onDelete={() => deleteExpense(e.id)} />
              ))}
              {expenses.length > 10 && (
                <button style={s.moreBtn} onClick={() => navigate('/app/history')}>
                  View all {expenses.length} expenses →
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div style={{ ...s.statCard, ...(accent ? s.statAccent : {}) }}>
      <div style={{ ...s.statLabel, ...(accent ? { color: 'rgba(255,255,255,0.8)' } : {}) }}>{label}</div>
      <div style={{ ...s.statAmt, ...(accent ? { color: 'white' } : {}) }}>
        <span style={{ fontSize: 14, opacity: 0.7 }}>₹</span>
        {fmtAmount(value)}
      </div>
      <div style={{ ...s.statSub, ...(accent ? { color: 'rgba(255,255,255,0.65)' } : {}) }}>{sub}</div>
    </div>
  )
}

function ExpenseRow({ e, onDelete }) {
  const cat = getCatMeta(e.category)
  const color = CAT_COLORS[e.category] || '#8e8e93'
  return (
    <div style={s.row}>
      <div style={{ ...s.rowIcon, background: color + '22' }}>{cat.icon}</div>
      <div style={s.rowInfo}>
        <div style={s.rowDesc}>{e.description}</div>
        <div style={s.rowMeta}>{fmtDate(e.date)} · {e.category}</div>
      </div>
      <div style={s.rowAmt}>−₹{fmtAmount(e.amount)}</div>
      <button style={s.delBtn} onClick={onDelete}>✕</button>
    </div>
  )
}

function Empty() {
  const navigate = useNavigate()
  return (
    <div style={s.empty}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>🌿</div>
      <p style={{ color: 'var(--muted)', marginBottom: 16 }}>No expenses yet. Start tracking!</p>
      <button style={s.addBtn} onClick={() => navigate('/app/add')}>Add first expense</button>
    </div>
  )
}

const s = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 12 },
  h1: { fontSize: 26, fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.5px' },
  sub: { fontSize: 13, color: 'var(--muted)', marginTop: 4 },
  addBtn: { padding: '10px 20px', background: 'var(--accent)', color: 'white', border: 'none', borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font)', fontSize: 14, fontWeight: 600, cursor: 'pointer' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 28 },
  statCard: { background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '20px 18px' },
  statAccent: { background: 'var(--accent)', border: 'none' },
  statLabel: { fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.7px', color: 'var(--muted)', marginBottom: 8 },
  statAmt: { fontFamily: 'var(--mono)', fontSize: 24, fontWeight: 500, color: 'var(--ink)', letterSpacing: '-0.5px' },
  statSub: { fontSize: 11, color: 'var(--muted2)', marginTop: 6 },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 15, fontWeight: 600, color: 'var(--ink)' },
  badge: { background: 'var(--accent-light)', color: 'var(--accent)', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 20 },
  list: { display: 'flex', flexDirection: 'column', gap: 10 },
  row: { background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 14 },
  rowIcon: { width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 },
  rowInfo: { flex: 1, minWidth: 0 },
  rowDesc: { fontSize: 14, fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  rowMeta: { fontSize: 11, color: 'var(--muted)', marginTop: 2 },
  rowAmt: { fontFamily: 'var(--mono)', fontSize: 15, fontWeight: 500, color: 'var(--red)', whiteSpace: 'nowrap' },
  delBtn: { background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted2)', padding: '4px', borderRadius: 5, fontSize: 14, transition: 'color 0.15s' },
  moreBtn: { textAlign: 'center', padding: 14, background: 'var(--surface)', border: '1px dashed var(--border)', borderRadius: 'var(--radius-sm)', cursor: 'pointer', color: 'var(--accent)', fontFamily: 'var(--font)', fontSize: 13, fontWeight: 600 },
  empty: { textAlign: 'center', padding: '60px 20px' },
}
