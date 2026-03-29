import { useState, useRef } from 'react'
import { useExpenses } from '../hooks/useExpenses.js'
import { fmtAmount, fmtDate, today, getCatMeta, CAT_COLORS, currentMonthKey } from '../lib/helpers.js'

export default function History() {
  const { expenses, loading, deleteExpense } = useExpenses()
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [filtered, setFiltered] = useState(null)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  const data = filtered ?? expenses
  const sorted = [...data].sort((a, b) => b.date?.localeCompare(a.date))
  const total = data.reduce((s, e) => s + Number(e.amount), 0)

  function showToast(msg) {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2800)
  }

  function applyFilter() {
    let d = expenses
    if (from) d = d.filter(e => e.date >= from)
    if (to) d = d.filter(e => e.date <= to)
    setFiltered(d)
  }

  function clearFilter() {
    setFrom('')
    setTo('')
    setFiltered(null)
  }

  async function handleDelete(id) {
    await deleteExpense(id)
    if (filtered) setFiltered(prev => prev.filter(e => e.id !== id))
  }

  function downloadPDF() {
    if (!data.length) return showToast('No data to export')
    import('jspdf').then(({ default: jsPDF }) => {
      import('jspdf-autotable').then(() => {
        const doc = new jsPDF()

        doc.setFont('helvetica', 'bold')
        doc.setFontSize(22)
        doc.setTextColor(91, 78, 255)
        doc.text('Spendly — Expense Report', 14, 22)

        doc.setFontSize(10)
        doc.setFont('helvetica', 'normal')
        doc.setTextColor(100, 100, 130)
        const rangeText = from || to ? `Period: ${from || 'Start'} → ${to || 'Today'}` : 'All time'
        doc.text(rangeText, 14, 30)
        doc.text('Generated: ' + new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }), 14, 36)

        doc.setDrawColor(200, 200, 220)
        doc.line(14, 41, 196, 41)

        const rows = sorted.map(e => [
          fmtDate(e.date),
          e.description,
          e.category,
          '₹' + fmtAmount(e.amount),
        ])

        doc.autoTable({
          startY: 48,
          head: [['Date', 'Description', 'Category', 'Amount (₹)']],
          body: rows,
          headStyles: {
            fillColor: [91, 78, 255],
            textColor: 255,
            fontStyle: 'bold',
            fontSize: 10,
          },
          bodyStyles: { fontSize: 10, textColor: [40, 40, 60] },
          columnStyles: {
            0: { cellWidth: 38 },
            2: { cellWidth: 30 },
            3: { cellWidth: 34, halign: 'right' },
          },
          alternateRowStyles: { fillColor: [245, 244, 255] },
        })

        const finalY = doc.lastAutoTable.finalY + 8
        doc.setFont('helvetica', 'bold')
        doc.setFontSize(12)
        doc.setTextColor(91, 78, 255)
        doc.text('Total:', 14, finalY)
        doc.text('₹' + fmtAmount(total), 196, finalY, { align: 'right' })

        const fname = `spendly_${from || 'all'}_to_${to || today()}.pdf`
        doc.save(fname)
        showToast('PDF downloaded! 📄')
      })
    })
  }

  return (
    <div>
      <div style={s.header}>
        <div>
          <h1 style={s.h1}>Expense History</h1>
          <p style={s.sub}>Filter by date range, export as PDF</p>
        </div>
      </div>

      {/* Filter bar */}
      <div style={s.filterBar}>
        <div style={s.filterGroup}>
          <label style={s.label}>From date</label>
          <input type="date" value={from} onChange={e => setFrom(e.target.value)} />
        </div>
        <div style={s.filterGroup}>
          <label style={s.label}>To date</label>
          <input type="date" value={to} max={today()} onChange={e => setTo(e.target.value)} />
        </div>
        <div style={s.filterBtns}>
          <button style={s.filterBtn} onClick={applyFilter}>Filter</button>
          <button style={{ ...s.filterBtn, ...s.filterBtnGhost }} onClick={clearFilter}>Clear</button>
          <button style={{ ...s.filterBtn, ...s.pdfBtn }} onClick={downloadPDF}>
            ⬇ PDF
          </button>
        </div>
      </div>

      {loading ? (
        <div className="spinner" />
      ) : (
        <div style={s.tableWrap}>
          {!sorted.length ? (
            <div style={s.empty}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
              <p style={{ color: 'var(--muted)' }}>No expenses in this range.</p>
            </div>
          ) : (
            <table style={s.table}>
              <thead>
                <tr>
                  {['Date', 'Description', 'Category', 'Amount', ''].map(h => (
                    <th key={h} style={{ ...s.th, ...(h === 'Amount' ? { textAlign: 'right' } : {}) }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map(e => {
                  const cat = getCatMeta(e.category)
                  const color = CAT_COLORS[e.category] || '#8e8e93'
                  return (
                    <tr key={e.id} style={s.tr}>
                      <td style={{ ...s.td, whiteSpace: 'nowrap', color: 'var(--muted)' }}>{fmtDate(e.date)}</td>
                      <td style={s.td}>{e.description}</td>
                      <td style={s.td}>
                        <span style={{ ...s.catTag, background: color + '22', color }}>
                          {cat.icon} {e.category}
                        </span>
                      </td>
                      <td style={{ ...s.td, textAlign: 'right', fontFamily: 'var(--mono)', fontWeight: 500, color: 'var(--red)' }}>
                        ₹{fmtAmount(e.amount)}
                      </td>
                      <td style={s.td}>
                        <button style={s.delBtn} onClick={() => handleDelete(e.id)}>✕</button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}

          <div style={s.totalRow}>
            <span style={s.totalLabel}>
              {filtered ? `Showing ${data.length} of ${expenses.length}` : `${expenses.length} entries`}
            </span>
            <span style={s.totalAmt}>Total: ₹{fmtAmount(total)}</span>
          </div>
        </div>
      )}

      <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
    </div>
  )
}

const s = {
  header: { marginBottom: 20 },
  h1: { fontSize: 26, fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.5px' },
  sub: { fontSize: 13, color: 'var(--muted)', marginTop: 4 },
  filterBar: { background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '18px 20px', marginBottom: 18, display: 'flex', gap: 14, alignItems: 'flex-end', flexWrap: 'wrap' },
  filterGroup: { display: 'flex', flexDirection: 'column', gap: 6, flex: 1, minWidth: 130 },
  label: { fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', color: 'var(--muted)' },
  filterBtns: { display: 'flex', gap: 8, alignItems: 'flex-end' },
  filterBtn: { padding: '11px 18px', background: 'var(--accent)', color: 'white', border: 'none', borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font)', fontSize: 13, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap' },
  filterBtnGhost: { background: 'var(--surface2)', color: 'var(--ink)' },
  pdfBtn: { background: 'var(--green)', color: 'white' },
  tableWrap: { background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', color: 'var(--muted)', background: 'var(--surface)', borderBottom: '1px solid var(--border)' },
  tr: { borderBottom: '1px solid var(--border)' },
  td: { padding: '13px 16px', fontSize: 13, color: 'var(--ink)' },
  catTag: { display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 9px', borderRadius: 20, fontSize: 11, fontWeight: 600 },
  delBtn: { background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted2)', fontSize: 13 },
  totalRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderTop: '2px solid var(--border)', background: 'var(--surface2)' },
  totalLabel: { fontSize: 12, color: 'var(--muted)', fontWeight: 600 },
  totalAmt: { fontFamily: 'var(--mono)', fontSize: 18, fontWeight: 700, color: 'var(--ink)' },
  empty: { textAlign: 'center', padding: 48 },
}
