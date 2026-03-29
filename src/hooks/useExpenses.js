import { useState, useEffect, useCallback } from 'react'
import { useUser } from '@clerk/clerk-react'
import { getExpenses, addExpense as dbAdd, deleteExpense as dbDelete } from '../lib/db.js'

export function useExpenses() {
  const { user } = useUser()
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    if (!user?.id) return
    try {
      setLoading(true)
      setError(null)
      const rows = await getExpenses(user.id)
      setExpenses(rows)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [user?.id])

  useEffect(() => { load() }, [load])

  const addExpense = useCallback(async (data) => {
    const row = await dbAdd(user.id, data)
    setExpenses(prev => [row, ...prev])
    return row
  }, [user?.id])

  const deleteExpense = useCallback(async (id) => {
    await dbDelete(user.id, id)
    setExpenses(prev => prev.filter(e => e.id !== id))
  }, [user?.id])

  return { expenses, loading, error, addExpense, deleteExpense, reload: load }
}
