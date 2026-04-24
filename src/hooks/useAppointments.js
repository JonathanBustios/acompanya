import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'acompanya_citas'

export function useAppointments() {
  const [appointments, setAppointments] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments))
  }, [appointments])

  const addAppointment = useCallback((data) => {
    const newAppt = {
      id: `AC-${Date.now()}`,
      ...data,
      status: 'pendiente',
      createdAt: new Date().toISOString(),
    }
    setAppointments(prev => [newAppt, ...prev])
    return newAppt.id
  }, [])

  const updateStatus = useCallback((id, status) => {
    setAppointments(prev =>
      prev.map(a => a.id === id ? { ...a, status, updatedAt: new Date().toISOString() } : a)
    )
  }, [])

  const deleteAppointment = useCallback((id) => {
    setAppointments(prev => prev.filter(a => a.id !== id))
  }, [])

  const getByMonth = useCallback((year, month) => {
    return appointments.filter(a => {
      const d = new Date(a.createdAt)
      return d.getFullYear() === year && d.getMonth() === month
    })
  }, [appointments])

  const getStats = useCallback(() => {
    const total = appointments.length
    const pendiente = appointments.filter(a => a.status === 'pendiente').length
    const confirmada = appointments.filter(a => a.status === 'confirmada').length
    const completada = appointments.filter(a => a.status === 'completada').length
    const cancelada = appointments.filter(a => a.status === 'cancelada').length

    const revenueMap = { 'momento': 100, 'presencia': 750, 'vinculo': 1700 }
    const revenueCompleted = appointments
      .filter(a => a.status === 'completada')
      .reduce((sum, a) => sum + (revenueMap[a.plan] || 0), 0)

    return { total, pendiente, confirmada, completada, cancelada, revenueCompleted }
  }, [appointments])

  return { appointments, addAppointment, updateStatus, deleteAppointment, getByMonth, getStats }
}
