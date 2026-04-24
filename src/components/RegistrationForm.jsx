import { useState } from 'react'
import styles from './RegistrationForm.module.css'

const PLANS = [
  { value: 'momento', label: 'Plan Momento — S/ 80–120 / sesión' },
  { value: 'presencia', label: 'Plan Presencia — S/ 600–900 / mes' },
  { value: 'vinculo', label: 'Plan Vínculo — S/ 1,400–2,000 / mes' },
]

const DISTRICTS = [
  'Miraflores', 'San Borja', 'La Molina', 'Surco', 'San Isidro',
  'Barranco', 'Jesús María', 'Magdalena', 'Pueblo Libre', 'Otro',
]

const NEEDS = [
  'Conversación y compañía en casa',
  'Acompañamiento a citas médicas',
  'Paseos y actividad física',
  'Actividades culturales (cine, teatro)',
  'Juegos y entretenimiento',
  'Gestión de trámites',
  'Acompañamiento a eventos sociales',
]

const initialForm = {
  // Solicitante
  requesterName: '',
  requesterPhone: '',
  requesterEmail: '',
  relationship: '',
  // Adulto mayor
  elderName: '',
  elderAge: '',
  elderDistrict: '',
  elderAddress: '',
  // Servicio
  plan: '',
  preferredDays: '',
  preferredTime: '',
  needs: [],
  mobility: '',
  medicalNotes: '',
  additionalNotes: '',
}

export default function RegistrationForm({ initialPlan = '', onSuccess }) {
  const [form, setForm] = useState({ ...initialForm, plan: initialPlan })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [lastId, setLastId] = useState('')

  const set = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const toggleNeed = (need) => {
    setForm(prev => ({
      ...prev,
      needs: prev.needs.includes(need)
        ? prev.needs.filter(n => n !== need)
        : [...prev.needs, need]
    }))
  }

  const validate = () => {
    const errs = {}
    if (!form.requesterName.trim()) errs.requesterName = 'Requerido'
    if (!form.requesterPhone.trim()) errs.requesterPhone = 'Requerido'
    if (!form.requesterEmail.trim()) errs.requesterEmail = 'Requerido'
    if (!form.relationship) errs.relationship = 'Requerido'
    if (!form.elderName.trim()) errs.elderName = 'Requerido'
    if (!form.elderAge) errs.elderAge = 'Requerido'
    if (!form.elderDistrict) errs.elderDistrict = 'Requerido'
    if (!form.plan) errs.plan = 'Selecciona un plan'
    if (form.needs.length === 0) errs.needs = 'Selecciona al menos una necesidad'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    const id = onSuccess(form)
    setLastId(id)
    setSubmitted(true)
  }

  const handleNew = () => {
    setForm({ ...initialForm })
    setErrors({})
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <section className={styles.section}>
        <div className={styles.success}>
          <div className={styles.successIcon}>✅</div>
          <h2 className={styles.successTitle}>¡Solicitud registrada!</h2>
          <p className={styles.successDesc}>
            Hemos recibido la solicitud de servicio para <strong>{form.elderName}</strong>.
            Nuestro equipo se comunicará con <strong>{form.requesterName}</strong> en menos de 24 horas.
          </p>
          <div className={styles.successId}>
            ID de solicitud: <span>{lastId}</span>
          </div>
          <div className={styles.successActions}>
            <button className={styles.btnSecondary} onClick={handleNew}>Nueva solicitud</button>
            <button className={styles.btnPrimary} onClick={() => onSuccess(null, 'citas')}>Ver mis citas</button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.eyebrow}>Solicitar Servicio</div>
        <h2 className={styles.title}>Cuéntanos sobre tu familiar</h2>
        <p className={styles.desc}>
          Completa el formulario y nos comunicaremos contigo en menos de 24 horas para coordinar la primera visita de presentación.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {/* Bloque 1: Solicitante */}
        <div className={styles.block}>
          <div className={styles.blockTitle}>
            <span className={styles.blockNum}>01</span>
            Datos del solicitante
          </div>
          <div className={styles.grid2}>
            <Field label="Nombre completo *" error={errors.requesterName}>
              <input
                value={form.requesterName}
                onChange={e => set('requesterName', e.target.value)}
                placeholder="Tu nombre completo"
              />
            </Field>
            <Field label="Teléfono / WhatsApp *" error={errors.requesterPhone}>
              <input
                value={form.requesterPhone}
                onChange={e => set('requesterPhone', e.target.value)}
                placeholder="+51 999 999 999"
                type="tel"
              />
            </Field>
            <Field label="Correo electrónico *" error={errors.requesterEmail}>
              <input
                value={form.requesterEmail}
                onChange={e => set('requesterEmail', e.target.value)}
                placeholder="tu@correo.com"
                type="email"
              />
            </Field>
            <Field label="Parentesco con el adulto mayor *" error={errors.relationship}>
              <select value={form.relationship} onChange={e => set('relationship', e.target.value)}>
                <option value="">Seleccionar...</option>
                <option>Hijo/a</option>
                <option>Nieto/a</option>
                <option>Sobrino/a</option>
                <option>Esposo/a</option>
                <option>El mismo adulto mayor</option>
                <option>Otro</option>
              </select>
            </Field>
          </div>
        </div>

        {/* Bloque 2: Adulto mayor */}
        <div className={styles.block}>
          <div className={styles.blockTitle}>
            <span className={styles.blockNum}>02</span>
            Datos del adulto mayor
          </div>
          <div className={styles.grid2}>
            <Field label="Nombre completo *" error={errors.elderName}>
              <input
                value={form.elderName}
                onChange={e => set('elderName', e.target.value)}
                placeholder="Nombre de tu familiar"
              />
            </Field>
            <Field label="Edad *" error={errors.elderAge}>
              <input
                value={form.elderAge}
                onChange={e => set('elderAge', e.target.value)}
                placeholder="Ej. 72"
                type="number"
                min="60"
                max="110"
              />
            </Field>
            <Field label="Distrito *" error={errors.elderDistrict}>
              <select value={form.elderDistrict} onChange={e => set('elderDistrict', e.target.value)}>
                <option value="">Seleccionar distrito...</option>
                {DISTRICTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </Field>
            <Field label="Dirección referencial">
              <input
                value={form.elderAddress}
                onChange={e => set('elderAddress', e.target.value)}
                placeholder="Av. o calle referencial"
              />
            </Field>
            <Field label="Movilidad / condición física" className={styles.fullWidth}>
              <select value={form.mobility} onChange={e => set('mobility', e.target.value)}>
                <option value="">Seleccionar...</option>
                <option>Camina sin asistencia</option>
                <option>Camina con bastón</option>
                <option>Usa andadera</option>
                <option>Silla de ruedas</option>
              </select>
            </Field>
          </div>
          <Field label="Notas médicas relevantes (opcional)">
            <textarea
              value={form.medicalNotes}
              onChange={e => set('medicalNotes', e.target.value)}
              rows={2}
              placeholder="Ej. hipertensión controlada, diabetes tipo 2, pérdida auditiva leve..."
            />
          </Field>
        </div>

        {/* Bloque 3: Servicio */}
        <div className={styles.block}>
          <div className={styles.blockTitle}>
            <span className={styles.blockNum}>03</span>
            Servicio solicitado
          </div>
          <Field label="Plan de servicio *" error={errors.plan}>
            <div className={styles.planOptions}>
              {PLANS.map(p => (
                <label key={p.value} className={`${styles.planOption} ${form.plan === p.value ? styles.selected : ''}`}>
                  <input
                    type="radio"
                    name="plan"
                    value={p.value}
                    checked={form.plan === p.value}
                    onChange={() => set('plan', p.value)}
                    className={styles.radioHidden}
                  />
                  <span className={styles.planDot} />
                  {p.label}
                </label>
              ))}
            </div>
          </Field>

          <Field label="Necesidades específicas * (selecciona todas las que apliquen)" error={errors.needs}>
            <div className={styles.checkGrid}>
              {NEEDS.map(n => (
                <label key={n} className={`${styles.checkOption} ${form.needs.includes(n) ? styles.checked : ''}`}>
                  <input
                    type="checkbox"
                    checked={form.needs.includes(n)}
                    onChange={() => toggleNeed(n)}
                    className={styles.radioHidden}
                  />
                  <span className={styles.checkMark}>{form.needs.includes(n) ? '✓' : ''}</span>
                  {n}
                </label>
              ))}
            </div>
          </Field>

          <div className={styles.grid2}>
            <Field label="Días preferidos">
              <select value={form.preferredDays} onChange={e => set('preferredDays', e.target.value)}>
                <option value="">Sin preferencia</option>
                <option>Lunes a Viernes</option>
                <option>Fines de semana</option>
                <option>Cualquier día</option>
                <option>Días específicos (indicar en notas)</option>
              </select>
            </Field>
            <Field label="Horario preferido">
              <select value={form.preferredTime} onChange={e => set('preferredTime', e.target.value)}>
                <option value="">Sin preferencia</option>
                <option>Mañana (9am – 12pm)</option>
                <option>Tarde (12pm – 6pm)</option>
                <option>Tarde-noche (6pm – 9pm)</option>
              </select>
            </Field>
          </div>

          <Field label="Notas adicionales">
            <textarea
              value={form.additionalNotes}
              onChange={e => set('additionalNotes', e.target.value)}
              rows={3}
              placeholder="Cualquier información adicional que consideres relevante para encontrar el acompañante ideal..."
            />
          </Field>
        </div>

        <div className={styles.formFooter}>
          <p className={styles.privacy}>
            🔒 Tus datos se almacenan de forma segura y no son compartidos con terceros.
          </p>
          <button type="submit" className={styles.submitBtn}>
            Enviar solicitud →
          </button>
        </div>
      </form>
    </section>
  )
}

function Field({ label, error, children, className }) {
  return (
    <div className={`${styles.field} ${className || ''}`}>
      <label className={styles.label}>{label}</label>
      {children}
      {error && <span className={styles.error}>{error}</span>}
    </div>
  )
}
