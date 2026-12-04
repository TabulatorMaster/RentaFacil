import { FormEvent, ReactNode, useState } from 'react'

type Screen = 'login' | 'register' | 'home' | 'rentals' | 'account'
type IconName =
  | 'home'
  | 'rentals'
  | 'user'
  | 'mail'
  | 'lock'
  | 'eye'
  | 'arrow'
  | 'plus'
  | 'google'
  | 'logout'

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    home: (
      <>
        <path d="M3 10.8 12 3l9 7.8" />
        <path d="M5 9.5V21h14V9.5M9 21v-7h6v7" />
      </>
    ),
    rentals: (
      <>
        <path d="M4 7h16v14H4zM8 7V4h8v3M9 7v14M15 7v14" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="7.5" r="3.5" />
        <path d="M5.5 21v-2.5a6.5 6.5 0 0 1 13 0V21" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    lock: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="2.5" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    eye: (
      <>
        <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" />
        <circle cx="12" cy="12" r="2.2" />
      </>
    ),
    arrow: <path d="m9 18 6-6-6-6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    google: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M14.8 9.3A4 4 0 1 0 16 12h-4" />
      </>
    ),
    logout: (
      <>
        <path d="M10 5H5v14h5M14 8l4 4-4 4M9 12h9" />
      </>
    ),
  }

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

function Brand() {
  return (
    <div className="brand">
      <span className="brand-mark">
        <Icon name="home" size={21} />
      </span>
      <span>
        Renta<span>Fácil</span>
      </span>
    </div>
  )
}

function Field({
  label,
  icon,
  type = 'text',
  placeholder,
  required = true,
}: {
  label: string
  icon: IconName
  type?: string
  placeholder: string
  required?: boolean
}) {
  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'

  return (
    <label className="field">
      <span>{label}</span>
      <span className="input-wrap">
        <Icon name={icon} size={19} />
        <input
          type={isPassword && visible ? 'text' : type}
          placeholder={placeholder}
          required={required}
        />
        {isPassword && (
          <button
            type="button"
            className="eye-button"
            aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            onClick={() => setVisible((value) => !value)}
          >
            <Icon name="eye" size={18} />
          </button>
        )}
      </span>
    </label>
  )
}

function Login({ navigate }: { navigate: (screen: Screen) => void }) {
  const submit = (event: FormEvent) => {
    event.preventDefault()
    navigate('home')
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Brand />
        <div className="auth-heading">
          <p className="eyebrow">TU NUEVO HOGAR EMPIEZA AQUÍ</p>
          <h1>¡Hola, bienvenido!</h1>
          <p>Encuentra el lugar perfecto para vivir con una experiencia de renta más simple.</p>
        </div>
        <form onSubmit={submit} className="auth-form">
          <Field label="Correo electrónico" icon="mail" type="email" placeholder="nombre@correo.com" />
          <Field label="Contraseña" icon="lock" type="password" placeholder="Tu contraseña" />
          <button type="button" className="forgot-link">
            ¿Olvidé mi contraseña?
          </button>
          <button className="primary-button" type="submit">
            Iniciar sesión
          </button>
        </form>
        <div className="divider">
          <span>o continúa con</span>
        </div>
        <button className="google-button" onClick={() => navigate('home')}>
          <Icon name="google" size={18} />
          Google
        </button>
        <p className="switch-auth">
          ¿No tienes cuenta?{' '}
          <button onClick={() => navigate('register')}>Crear cuenta</button>
        </p>
      </section>
      <aside className="auth-aside">
        <div>
          <Brand />
          <h2>Tu próximo hogar, más cerca de ti.</h2>
          <p>Organiza tus rentas, descubre oportunidades y lleva todo el proceso desde un solo lugar.</p>
        </div>
        <div className="aside-stats">
          <span>
            <strong>Simple</strong> de principio a fin
          </span>
          <span>
            <strong>Seguro</strong> para ti y tu hogar
          </span>
        </div>
      </aside>
    </main>
  )
}

function Register({ navigate }: { navigate: (screen: Screen) => void }) {
  const submit = (event: FormEvent) => {
    event.preventDefault()
    navigate('home')
  }

  return (
    <main className="register-page">
      <section className="register-card">
        <header className="simple-header">
          <button aria-label="Volver" onClick={() => navigate('login')}>
            <Icon name="arrow" size={20} />
          </button>
          <span>Crear cuenta</span>
          <span />
        </header>
        <div className="register-heading">
          <p className="eyebrow">EMPIEZA HOY</p>
          <h1>Crea tu cuenta</h1>
          <p>Regístrate gratis y encuentra un espacio que realmente se sienta como tuyo.</p>
        </div>
        <form onSubmit={submit} className="auth-form">
          <Field label="Nombre completo" icon="user" placeholder="Tu nombre" />
          <Field label="Correo electrónico" icon="mail" type="email" placeholder="nombre@correo.com" />
          <div className="password-grid">
            <Field label="Contraseña" icon="lock" type="password" placeholder="Crea una contraseña" />
            <Field label="Confirmar contraseña" icon="lock" type="password" placeholder="Repítela" />
          </div>
          <label className="terms">
            <input type="checkbox" required />
            <span>
              Acepto los <u>Términos de servicio</u> y la <u>Política de privacidad</u>.
            </span>
          </label>
          <button className="primary-button" type="submit">
            Registrarme
          </button>
        </form>
        <p className="switch-auth">
          ¿Ya tienes cuenta? <button onClick={() => navigate('login')}>Inicia sesión</button>
        </p>
      </section>
    </main>
  )
}

function BottomNav({ screen, navigate }: { screen: Screen; navigate: (screen: Screen) => void }) {
  const items: { screen: Screen; icon: IconName; label: string }[] = [
    { screen: 'home', icon: 'home', label: 'Inicio' },
    { screen: 'rentals', icon: 'rentals', label: 'Rentas' },
    { screen: 'account', icon: 'user', label: 'Cuenta' },
  ]

  return (
    <nav className="bottom-nav" aria-label="Navegación principal">
      {items.map((item) => (
        <button
          key={item.screen}
          className={screen === item.screen ? 'active' : ''}
          onClick={() => navigate(item.screen)}
        >
          <Icon name={item.icon} size={22} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  )
}

function AppShell({
  screen,
  navigate,
  children,
}: {
  screen: Screen
  navigate: (screen: Screen) => void
  children: ReactNode
}) {
  return (
    <div className="app-shell">
      <aside className="desktop-nav">
        <Brand />
        <div>
          {[
            ['home', 'home', 'Inicio'],
            ['rentals', 'rentals', 'Mis rentas'],
            ['account', 'user', 'Mi cuenta'],
          ].map(([target, icon, label]) => (
            <button
              key={target}
              className={screen === target ? 'active' : ''}
              onClick={() => navigate(target as Screen)}
            >
              <Icon name={icon as IconName} />
              {label}
            </button>
          ))}
        </div>
        <p>RentaFácil<br />Tu hogar, más cerca.</p>
      </aside>
      <div className="app-content">
        {children}
        <BottomNav screen={screen} navigate={navigate} />
      </div>
    </div>
  )
}

function Home({ navigate }: { navigate: (screen: Screen) => void }) {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">BIENVENIDA DE NUEVO</p>
          <h1>Inicio</h1>
        </div>
        <button className="avatar" onClick={() => navigate('account')} aria-label="Abrir mi cuenta">
          US
        </button>
      </header>
      <section className="welcome">
        <h2>¡Hola, Usuario!</h2>
        <p>Qué gusto tenerte de vuelta.</p>
      </section>
      <section className="hero-card">
        <div className="hero-label">
          <Icon name="home" />
          TU HOGAR, MÁS CERCA
        </div>
        <h2>Tu próximo hogar<br />empieza aquí.</h2>
        <p>Encuentra tu espacio y da el siguiente paso con RentaFácil.</p>
        <button onClick={() => navigate('rentals')}>
          Ver mis rentas <Icon name="arrow" size={18} />
        </button>
      </section>
      <section className="quick-section">
        <div className="section-title">
          <h2>Todo a la mano</h2>
          <span>Accesos rápidos</span>
        </div>
        <div className="quick-grid">
          <button onClick={() => navigate('rentals')}>
            <span className="quick-icon"><Icon name="rentals" /></span>
            <strong>Mis rentas</strong>
            <small>Gestiona tus rentas</small>
            <span className="circle-arrow"><Icon name="arrow" size={16} /></span>
          </button>
          <button onClick={() => navigate('account')}>
            <span className="quick-icon"><Icon name="user" /></span>
            <strong>Mi cuenta</strong>
            <small>Tu perfil y ajustes</small>
            <span className="circle-arrow"><Icon name="arrow" size={16} /></span>
          </button>
        </div>
      </section>
      <section className="support-card">
        <span className="support-icon">?</span>
        <div>
          <h3>Te acompañamos en cada paso</h3>
          <p>¿Tienes dudas sobre cómo rentar?</p>
          <button>Visitar ayuda y soporte <span>→</span></button>
        </div>
      </section>
    </div>
  )
}

type Rental = { name: string; location: string; status: 'Activa' | 'Borrador' | 'Pausada' }

function Rentals() {
  const [rentals, setRentals] = useState<Rental[]>([])
  const [filter, setFilter] = useState('Todas')
  const [adding, setAdding] = useState(false)

  const addRental = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setRentals((current) => [
      ...current,
      {
        name: String(data.get('name')),
        location: String(data.get('location')),
        status: 'Borrador',
      },
    ])
    setAdding(false)
  }

  const statusByFilter: Record<string, Rental['status']> = {
    Activas: 'Activa',
    Pausadas: 'Pausada',
    Borradores: 'Borrador',
  }
  const visible = rentals.filter((rental) => filter === 'Todas' || rental.status === statusByFilter[filter])

  return (
    <div className="dashboard rentals-page">
      <header className="page-heading">
        <div>
          <p className="eyebrow">TU ESPACIO</p>
          <h1>Mis rentas</h1>
          <p>Administra tus propiedades en un solo lugar.</p>
        </div>
        <button className="add-button desktop-add" onClick={() => setAdding(true)}>
          <Icon name="plus" size={18} /> Agregar nueva renta
        </button>
      </header>
      <div className="stats-grid">
        <div><strong>{rentals.length}</strong><span>Propiedades</span></div>
        <div><strong>{rentals.filter((item) => item.status === 'Activa').length}</strong><span>Activas</span></div>
        <div><strong>{rentals.filter((item) => item.status === 'Borrador').length}</strong><span>Borradores</span></div>
      </div>
      <button className="add-button mobile-add" onClick={() => setAdding(true)}>
        <Icon name="plus" size={18} /> Agregar nueva renta
      </button>
      <div className="filters">
        {['Todas', 'Activas', 'Pausadas', 'Borradores'].map((item) => (
          <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <div className="empty-state">
          <span><Icon name="home" size={30} /></span>
          <h2>Aún no tienes rentas</h2>
          <p>Cuando agregues una propiedad, podrás gestionarla desde aquí.</p>
          <button onClick={() => setAdding(true)}>Crear mi primera renta</button>
        </div>
      ) : (
        <div className="rental-list">
          {visible.map((rental, index) => (
            <article key={`${rental.name}-${index}`}>
              <div className="rental-image"><Icon name="home" size={28} /></div>
              <div>
                <span className="status">{rental.status}</span>
                <h3>{rental.name}</h3>
                <p>{rental.location}</p>
              </div>
              <button aria-label={`Abrir ${rental.name}`}><Icon name="arrow" size={18} /></button>
            </article>
          ))}
        </div>
      )}
      {adding && (
        <div className="modal-backdrop" onMouseDown={() => setAdding(false)}>
          <section className="modal" onMouseDown={(event) => event.stopPropagation()}>
            <div className="modal-heading">
              <div><p className="eyebrow">NUEVA PROPIEDAD</p><h2>Agrega una renta</h2></div>
              <button onClick={() => setAdding(false)} aria-label="Cerrar">×</button>
            </div>
            <form onSubmit={addRental}>
              <label>Nombre de la propiedad<input name="name" placeholder="Ej. Loft Roma Norte" required /></label>
              <label>Ubicación<input name="location" placeholder="Ciudad, colonia" required /></label>
              <button className="primary-button">Guardar como borrador</button>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

function Account({ logout }: { logout: () => void }) {
  return (
    <div className="dashboard account-page">
      <header className="page-heading">
        <div><p className="eyebrow">TU PERFIL</p><h1>Mi cuenta</h1><p>Administra tu información y preferencias.</p></div>
      </header>
      <section className="profile-card">
        <div className="profile-avatar">US</div>
        <div><h2>Usuario RentaFácil</h2><p>usuario@correo.com</p></div>
        <button>Editar perfil</button>
      </section>
      <section className="settings-card">
        <h2>Configuración</h2>
        <button><span><Icon name="user" /> Información personal</span><Icon name="arrow" size={18} /></button>
        <button><span><Icon name="lock" /> Seguridad y contraseña</span><Icon name="arrow" size={18} /></button>
        <button className="logout" onClick={logout}><span><Icon name="logout" /> Cerrar sesión</span><Icon name="arrow" size={18} /></button>
      </section>
    </div>
  )
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('login')

  if (screen === 'login') return <Login navigate={setScreen} />
  if (screen === 'register') return <Register navigate={setScreen} />

  return (
    <AppShell screen={screen} navigate={setScreen}>
      {screen === 'home' && <Home navigate={setScreen} />}
      {screen === 'rentals' && <Rentals />}
      {screen === 'account' && <Account logout={() => setScreen('login')} />}
    </AppShell>
  )
}
