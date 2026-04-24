import { useState } from 'react'
import Header from './components/Header'
import Services from './components/Services'
import RegistrationForm from './components/RegistrationForm'
import AppointmentsManager from './components/AppointmentsManager'
import Reports from './components/Reports'
import { useAppointments } from './hooks/useAppointments'

export default function App() {
  const [activeSection, setActiveSection] = useState('servicios')
  const [initialPlan, setInitialPlan] = useState('')
  const { appointments, addAppointment, updateStatus, deleteAppointment } = useAppointments()

  const handleNavigate = (section) => {
    setActiveSection(section)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleRequestService = (plan) => {
    setInitialPlan(plan || '')
    handleNavigate('registro')
  }

  const handleFormSuccess = (data, redirect) => {
    if (redirect) {
      handleNavigate(redirect)
      return
    }
    if (data) {
      const id = addAppointment(data)
      return id
    }
  }

  return (
    <>
      <Header activeSection={activeSection} onNavigate={handleNavigate} />
      <main>
        {activeSection === 'servicios' && (
          <Services onRequestService={handleRequestService} />
        )}
        {activeSection === 'registro' && (
          <RegistrationForm
            key={initialPlan}
            initialPlan={initialPlan}
            onSuccess={handleFormSuccess}
          />
        )}
        {activeSection === 'citas' && (
          <AppointmentsManager
            appointments={appointments}
            onUpdateStatus={updateStatus}
            onDelete={deleteAppointment}
          />
        )}
        {activeSection === 'reportes' && (
          <Reports appointments={appointments} />
        )}
      </main>
    </>
  )
}
