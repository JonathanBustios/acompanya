import { useState } from 'react'
import styles from './Reports.module.css'

const MONTHS_ES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio',
                   'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

const PLAN_PRICES = { momento: 100, presencia: 750, vinculo: 1700 }
const PLAN_LABELS = { momento: 'Momento', presencia: 'Presencia', vinculo: 'Vínculo' }

const STATUS_COLORS = {
  pendiente: '#e0aa45', confirmada: '#6b9fe4', completada: '#4caf88', cancelada: '#e05555'
}

export default function Reports({ appointments }) {
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())

  // Get all months with data
  const monthsWithData = [...new Set(appointments.map(a => {
    const d = new Date(a.createdAt)
    return `${d.getFullYear()}-${d.getMonth()}`
  }))].sort().reverse()

  // Filter by selected month
  const monthAppts = appointments.filter(a => {
    const d = new Date(a.createdAt)
    return d.getFullYear() === year && d.getMonth() === month
  })

  // Revenue (completed only)
  const revenue = monthAppts
    .filter(a => a.status === 'completada')
    .reduce((s, a) => s + (PLAN_PRICES[a.plan] || 0), 0)

  const projectedRevenue = monthAppts
    .filter(a => a.status === 'confirmada' || a.status === 'completada')
    .reduce((s, a) => s + (PLAN_PRICES[a.plan] || 0), 0)

  // By status
  const byStatus = {}
  monthAppts.forEach(a => {
    byStatus[a.status] = (byStatus[a.status] || 0) + 1
  })

  // By plan
  const byPlan = {}
  monthAppts.forEach(a => {
    byPlan[a.plan] = (byPlan[a.plan] || 0) + 1
  })

  // By district
  const byDistrict = {}
  monthAppts.forEach(a => {
    if (a.elderDistrict) {
      byDistrict[a.elderDistrict] = (byDistrict[a.elderDistrict] || 0) + 1
    }
  })
  const topDistricts = Object.entries(byDistrict).sort((a,b) => b[1]-a[1]).slice(0,5)
  const maxDist = topDistricts[0]?.[1] || 1

  // Yearly summary
  const yearly = Array.from({ length: 12 }, (_, m) => {
    const appts = appointments.filter(a => {
      const d = new Date(a.createdAt)
      return d.getFullYear() === year && d.getMonth() === m
    })
    const rev = appts.filter(a => a.status === 'completada').reduce((s,a) => s + (PLAN_PRICES[a.plan]||0), 0)
    return { month: m, total: appts.length, revenue: rev }
  })
  const maxMonthly = Math.max(...yearly.map(y => y.total), 1)

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.eyebrow}>Reportes</div>
        <h2 className={styles.title}>Reporte Consolidado</h2>
        <p className={styles.desc}>Analiza el rendimiento mensual del servicio y el comportamiento de los clientes.</p>
      </div>

      {/* Period selector */}
      <div className={styles.periodSelector}>
        <div className={styles.periodLabel}>Período:</div>
        <select className={styles.yearSelect} value={year} onChange={e => setYear(+e.target.value)}>
          {[now.getFullYear() - 1, now.getFullYear(), now.getFullYear() + 1].map(y => (
            <option key={y}>{y}</option>
          ))}
        </select>
        <div className={styles.monthGrid}>
          {MONTHS_ES.map((m, i) => {
            const hasData = appointments.some(a => {
              const d = new Date(a.createdAt)
              return d.getFullYear() === year && d.getMonth() === i
            })
            return (
              <button
                key={i}
                className={`${styles.monthBtn} ${month === i ? styles.activeMonth : ''} ${hasData ? styles.hasData : ''}`}
                onClick={() => setMonth(i)}
              >
                {m.slice(0,3)}
              </button>
            )
          })}
        </div>
      </div>

      {/* KPIs */}
      <div className={styles.kpiGrid}>
        <div className={styles.kpi}>
          <div className={styles.kpiValue}>{monthAppts.length}</div>
          <div className={styles.kpiLabel}>Solicitudes recibidas</div>
        </div>
        <div className={`${styles.kpi} ${styles.kpiGold}`}>
          <div className={styles.kpiValue}>S/ {revenue.toLocaleString('es-PE')}</div>
          <div className={styles.kpiLabel}>Ingresos confirmados</div>
        </div>
        <div className={`${styles.kpi} ${styles.kpiBlue}`}>
          <div className={styles.kpiValue}>S/ {projectedRevenue.toLocaleString('es-PE')}</div>
          <div className={styles.kpiLabel}>Ingresos proyectados</div>
        </div>
        <div className={styles.kpi}>
          <div className={styles.kpiValue}>
            {monthAppts.length > 0
              ? Math.round((byStatus['completada'] || 0) / monthAppts.length * 100)
              : 0}%
          </div>
          <div className={styles.kpiLabel}>Tasa de completado</div>
        </div>
      </div>

      <div className={styles.chartsGrid}>
        {/* By status */}
        <div className={styles.chartCard}>
          <div className={styles.chartTitle}>Por Estado</div>
          {monthAppts.length === 0 ? (
            <div className={styles.noData}>Sin datos en este período</div>
          ) : (
            <div className={styles.statusBars}>
              {['pendiente','confirmada','completada','cancelada'].map(s => {
                const count = byStatus[s] || 0
                const pct = monthAppts.length > 0 ? (count / monthAppts.length * 100) : 0
                return (
                  <div key={s} className={styles.barRow}>
                    <span className={styles.barLabel}>{s.charAt(0).toUpperCase() + s.slice(1)}</span>
                    <div className={styles.barTrack}>
                      <div
                        className={styles.barFill}
                        style={{ width: `${pct}%`, background: STATUS_COLORS[s] }}
                      />
                    </div>
                    <span className={styles.barValue}>{count}</span>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* By plan */}
        <div className={styles.chartCard}>
          <div className={styles.chartTitle}>Por Plan</div>
          {monthAppts.length === 0 ? (
            <div className={styles.noData}>Sin datos en este período</div>
          ) : (
            <div className={styles.planDonut}>
              {['momento','presencia','vinculo'].map((p, i) => {
                const count = byPlan[p] || 0
                const pct = monthAppts.length > 0 ? Math.round(count / monthAppts.length * 100) : 0
                const colors = ['#6b9fe4','#c9a84c','#a78bfa']
                return (
                  <div key={p} className={styles.planRow}>
                    <span className={styles.planDot} style={{ background: colors[i] }} />
                    <span className={styles.planName}>{PLAN_LABELS[p]}</span>
                    <span className={styles.planBar}>
                      <span style={{ width: `${pct}%`, background: colors[i] }} />
                    </span>
                    <span className={styles.planPct}>{count} ({pct}%)</span>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* By district */}
        <div className={styles.chartCard}>
          <div className={styles.chartTitle}>Top Distritos</div>
          {topDistricts.length === 0 ? (
            <div className={styles.noData}>Sin datos en este período</div>
          ) : (
            <div className={styles.districtBars}>
              {topDistricts.map(([dist, count]) => (
                <div key={dist} className={styles.barRow}>
                  <span className={styles.barLabel}>{dist}</span>
                  <div className={styles.barTrack}>
                    <div className={styles.barFill} style={{ width: `${count/maxDist*100}%`, background: 'var(--gold)' }} />
                  </div>
                  <span className={styles.barValue}>{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Yearly trend */}
      <div className={styles.chartCard} style={{ marginTop: 20 }}>
        <div className={styles.chartTitle}>Tendencia anual {year} — Solicitudes por mes</div>
        <div className={styles.yearChart}>
          {yearly.map(({ month: m, total, revenue: rev }) => (
            <div key={m} className={`${styles.yearCol} ${m === month ? styles.yearColActive : ''}`} onClick={() => setMonth(m)}>
              <div className={styles.yearBarWrap}>
                <div
                  className={styles.yearBar}
                  style={{ height: `${(total / maxMonthly) * 80}px` }}
                  title={`${total} solicitudes`}
                />
              </div>
              <div className={styles.yearLabel}>{MONTHS_ES[m].slice(0,3)}</div>
              <div className={styles.yearCount}>{total || '—'}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail table */}
      <div className={styles.tableWrap}>
        <div className={styles.tableTitle}>
          Detalle: {MONTHS_ES[month]} {year}
          <span className={styles.tableCount}>{monthAppts.length} registros</span>
        </div>
        {monthAppts.length === 0 ? (
          <div className={styles.noData} style={{ padding: '32px' }}>No hay solicitudes en este período.</div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Adulto mayor</th>
                <th>Solicitante</th>
                <th>Plan</th>
                <th>Distrito</th>
                <th>Estado</th>
                <th>Ingreso</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {monthAppts.map(a => (
                <tr key={a.id}>
                  <td className={styles.tdMono}>{a.id}</td>
                  <td>{a.elderName}</td>
                  <td className={styles.tdMuted}>{a.requesterName}</td>
                  <td><span className={styles.planPill}>{PLAN_LABELS[a.plan]}</span></td>
                  <td className={styles.tdMuted}>{a.elderDistrict}</td>
                  <td>
                    <span className={styles.statusDot} style={{ background: STATUS_COLORS[a.status] }} />
                    {a.status}
                  </td>
                  <td className={styles.tdRevenue}>
                    {a.status === 'completada' ? `S/ ${PLAN_PRICES[a.plan]?.toLocaleString()}` : '—'}
                  </td>
                  <td className={styles.tdMuted}>
                    {new Date(a.createdAt).toLocaleDateString('es-PE', { day:'2-digit', month:'short' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}
