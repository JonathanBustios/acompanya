import { useState } from 'react'
import styles from './AppointmentsManager.module.css'

const STATUS_CONFIG = {
  pendiente:  { label: 'Pendiente',  color: '#e0aa45', bg: 'rgba(224,170,69,0.12)' },
  confirmada: { label: 'Confirmada', color: '#6b9fe4', bg: 'rgba(107,159,228,0.12)' },
  completada: { label: 'Completada', color: '#4caf88', bg: 'rgba(76,175,136,0.12)' },
  cancelada:  { label: 'Cancelada',  color: '#e05555', bg: 'rgba(224,85,85,0.12)' },
}

const PLAN_LABELS = { momento: 'Momento', presencia: 'Presencia', vinculo: 'Vínculo' }
const PLAN_PRICES = { momento: 'S/ 80–120', presencia: 'S/ 600–900', vinculo: 'S/ 1,400–2,000' }

export default function AppointmentsManager({ appointments, onUpdateStatus, onDelete }) {
  const [filter, setFilter] = useState('todos')
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const filtered = appointments.filter(a => {
    const matchStatus = filter === 'todos' || a.status === filter
    const q = search.toLowerCase()
    const matchSearch = !q ||
      a.elderName?.toLowerCase().includes(q) ||
      a.requesterName?.toLowerCase().includes(q) ||
      a.id?.toLowerCase().includes(q) ||
      a.elderDistrict?.toLowerCase().includes(q)
    return matchStatus && matchSearch
  })

  const handleDelete = (id) => {
    if (confirmDelete === id) {
      onDelete(id)
      setConfirmDelete(null)
    } else {
      setConfirmDelete(id)
      setTimeout(() => setConfirmDelete(null), 3000)
    }
  }

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.eyebrow}>Administración</div>
        <h2 className={styles.title}>Gestión de Citas</h2>
        <p className={styles.desc}>Administra todas las solicitudes recibidas, actualiza estados y lleva el seguimiento.</p>
      </div>

      {/* Stats bar */}
      <div className={styles.statsBar}>
        {Object.entries(STATUS_CONFIG).map(([key, cfg]) => {
          const count = appointments.filter(a => a.status === key).length
          return (
            <button
              key={key}
              className={`${styles.statChip} ${filter === key ? styles.active : ''}`}
              style={{ '--chip-color': cfg.color, '--chip-bg': cfg.bg }}
              onClick={() => setFilter(filter === key ? 'todos' : key)}
            >
              <span className={styles.statCount}>{count}</span>
              {cfg.label}
            </button>
          )
        })}
        <button
          className={`${styles.statChip} ${filter === 'todos' ? styles.active : ''}`}
          style={{ '--chip-color': 'var(--text-secondary)', '--chip-bg': 'rgba(255,255,255,0.05)' }}
          onClick={() => setFilter('todos')}
        >
          <span className={styles.statCount}>{appointments.length}</span>
          Todos
        </button>
      </div>

      {/* Search */}
      <div className={styles.searchWrap}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          className={styles.search}
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar por nombre, distrito o ID..."
        />
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📋</div>
          <div className={styles.emptyTitle}>
            {appointments.length === 0 ? 'Aún no hay solicitudes' : 'Sin resultados'}
          </div>
          <div className={styles.emptyDesc}>
            {appointments.length === 0
              ? 'Las solicitudes registradas aparecerán aquí.'
              : 'Prueba con otro término de búsqueda o filtro.'}
          </div>
        </div>
      ) : (
        <div className={styles.list}>
          {filtered.map(appt => {
            const cfg = STATUS_CONFIG[appt.status] || STATUS_CONFIG.pendiente
            const isExpanded = expandedId === appt.id
            const createdDate = new Date(appt.createdAt).toLocaleDateString('es-PE', {
              day: '2-digit', month: 'short', year: 'numeric'
            })

            return (
              <div key={appt.id} className={`${styles.card} ${isExpanded ? styles.expanded : ''}`}>
                <div className={styles.cardTop} onClick={() => setExpandedId(isExpanded ? null : appt.id)}>
                  <div className={styles.cardLeft}>
                    <div className={styles.cardId}>{appt.id}</div>
                    <div className={styles.cardName}>{appt.elderName}</div>
                    <div className={styles.cardMeta}>
                      {appt.elderAge} años · {appt.elderDistrict} · Solicitante: {appt.requesterName}
                    </div>
                  </div>
                  <div className={styles.cardRight}>
                    <span className={styles.planBadge}>{PLAN_LABELS[appt.plan] || appt.plan}</span>
                    <span
                      className={styles.statusBadge}
                      style={{ color: cfg.color, background: cfg.bg }}
                    >
                      {cfg.label}
                    </span>
                    <span className={styles.date}>{createdDate}</span>
                    <span className={styles.chevron}>{isExpanded ? '▲' : '▽'}</span>
                  </div>
                </div>

                {isExpanded && (
                  <div className={styles.cardDetail}>
                    <div className={styles.detailGrid}>
                      <Detail label="Plan" value={`${PLAN_LABELS[appt.plan]} (${PLAN_PRICES[appt.plan]})`} />
                      <Detail label="Teléfono" value={appt.requesterPhone} />
                      <Detail label="Correo" value={appt.requesterEmail} />
                      <Detail label="Parentesco" value={appt.relationship} />
                      <Detail label="Movilidad" value={appt.mobility || '—'} />
                      <Detail label="Días preferidos" value={appt.preferredDays || '—'} />
                      <Detail label="Horario" value={appt.preferredTime || '—'} />
                      <Detail label="Dirección" value={appt.elderAddress || '—'} />
                    </div>
                    {appt.needs?.length > 0 && (
                      <div className={styles.needsWrap}>
                        <div className={styles.detailLabel}>Necesidades</div>
                        <div className={styles.needsTags}>
                          {appt.needs.map(n => <span key={n} className={styles.needTag}>{n}</span>)}
                        </div>
                      </div>
                    )}
                    {appt.medicalNotes && (
                      <div className={styles.notes}>
                        <span className={styles.detailLabel}>Notas médicas:</span> {appt.medicalNotes}
                      </div>
                    )}
                    {appt.additionalNotes && (
                      <div className={styles.notes}>
                        <span className={styles.detailLabel}>Notas adicionales:</span> {appt.additionalNotes}
                      </div>
                    )}

                    <div className={styles.actions}>
                      <div className={styles.statusActions}>
                        <span className={styles.actionsLabel}>Cambiar estado:</span>
                        {Object.entries(STATUS_CONFIG).map(([key, c]) => (
                          <button
                            key={key}
                            className={`${styles.statusBtn} ${appt.status === key ? styles.currentStatus : ''}`}
                            style={{ '--s-color': c.color }}
                            onClick={() => onUpdateStatus(appt.id, key)}
                            disabled={appt.status === key}
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>
                      <button
                        className={`${styles.deleteBtn} ${confirmDelete === appt.id ? styles.confirmDel : ''}`}
                        onClick={() => handleDelete(appt.id)}
                      >
                        {confirmDelete === appt.id ? '¿Confirmar eliminación?' : '🗑 Eliminar'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

function Detail({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '3px' }}>{label}</div>
      <div style={{ fontSize: '13.5px', color: 'var(--text-primary)' }}>{value}</div>
    </div>
  )
}
