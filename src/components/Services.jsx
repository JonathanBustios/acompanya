import styles from './Services.module.css'

const SERVICES = [
  {
    icon: '☕',
    plan: 'momento',
    name: 'Plan Momento',
    price: 'S/ 80 – 120',
    unit: 'por sesión de 2–3 horas',
    color: '#6b9fe4',
    features: [
      'Conversación en casa o cafetería',
      'Acompañamiento a cita médica',
      'Paseo por parque o Malecón',
      'Juegos de mesa y entretenimiento',
    ],
    desc: 'Ideal para quienes desean una primera experiencia o necesitan compañía puntual sin compromiso.'
  },
  {
    icon: '🌿',
    plan: 'presencia',
    name: 'Plan Presencia',
    price: 'S/ 600 – 900',
    unit: 'plan mensual · 4–6 visitas',
    color: '#c9a84c',
    featured: true,
    features: [
      'Visitas regulares con el mismo acompañante',
      'Reporte de bienestar semanal a la familia',
      'Actividades culturales (cine, teatro)',
      'Trámites y gestiones sencillas',
    ],
    desc: 'El plan más solicitado. Genera vínculo real y brinda tranquilidad continua a toda la familia.'
  },
  {
    icon: '✨',
    plan: 'vinculo',
    name: 'Plan Vínculo',
    price: 'S/ 1,400 – 2,000',
    unit: 'plan premium · 12+ visitas/mes',
    color: '#a78bfa',
    features: [
      'Acompañante exclusivo asignado',
      'Eventos, celebraciones y viajes cortos',
      'Coordinación directa con médicos',
      'App de seguimiento en tiempo real',
    ],
    desc: 'Atención integral y personalizada para quienes valoran la continuidad y la excelencia en cada detalle.'
  },
]

const VALUES = [
  { icon: '🤝', title: 'Confianza verificada', desc: 'Todos nuestros acompañantes pasan verificación de antecedentes, capacitación en trato al adulto mayor y primeros auxilios.' },
  { icon: '💛', title: 'Trato digno', desc: 'No somos cuidadores ni enfermeros. Somos compañía. El adulto mayor es tratado como par, con respeto y calidez.' },
  { icon: '📱', title: 'Familia informada', desc: 'Los hijos o familiares reciben reportes regulares de bienestar. Transparencia total en cada visita.' },
  { icon: '📍', title: 'Lima: Miraflores, San Borja, La Molina, Surco', desc: 'Operamos en los principales distritos de Lima con horarios flexibles de lunes a sábado.' },
]

export default function Services({ onRequestService }) {
  return (
    <section className={styles.section}>
      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroEyebrow}>Servicios</div>
        <h1 className={styles.heroTitle}>
          Porque los mejores momentos<br />
          <em>se viven acompañado</em>
        </h1>
        <p className={styles.heroDesc}>
          ACOMPAÑA conecta a adultos mayores con personas cálidas, confiables y capacitadas
          que brindan compañía genuina: para conversar, salir, disfrutar y simplemente estar presentes.
        </p>
      </div>

      {/* Plans */}
      <div className={styles.plans}>
        {SERVICES.map(svc => (
          <div key={svc.plan} className={`${styles.card} ${svc.featured ? styles.featured : ''}`}>
            {svc.featured && <div className={styles.featuredBadge}>Más solicitado</div>}
            <div className={styles.cardIcon} style={{ '--card-color': svc.color }}>{svc.icon}</div>
            <div className={styles.cardName}>{svc.name}</div>
            <div className={styles.cardPrice} style={{ color: svc.color }}>{svc.price}</div>
            <div className={styles.cardUnit}>{svc.unit}</div>
            <p className={styles.cardDesc}>{svc.desc}</p>
            <ul className={styles.features}>
              {svc.features.map((f, i) => (
                <li key={i} className={styles.feature}>
                  <span className={styles.featureDot} style={{ background: svc.color }} />
                  {f}
                </li>
              ))}
            </ul>
            <button
              className={styles.cardCta}
              style={{ '--btn-color': svc.color }}
              onClick={() => onRequestService(svc.plan)}
            >
              Solicitar {svc.name}
            </button>
          </div>
        ))}
      </div>

      {/* Values */}
      <div className={styles.valuesWrap}>
        <h2 className={styles.valuesTitle}>¿Por qué ACOMPAÑA?</h2>
        <div className={styles.values}>
          {VALUES.map((v, i) => (
            <div key={i} className={styles.valueCard}>
              <div className={styles.valueIcon}>{v.icon}</div>
              <div className={styles.valueTitle}>{v.title}</div>
              <div className={styles.valueDesc}>{v.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
