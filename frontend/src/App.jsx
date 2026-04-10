import { Navigate, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { fetchUserProfile, loginUser, registerUser } from './api'

const STORAGE_KEY = 'skill14User'

function getStoredUser() {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : null
}

function setStoredUser(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

function clearStoredUser() {
  localStorage.removeItem(STORAGE_KEY)
}

function ProtectedRoute({ user, children }) {
  return user ? children : <Navigate to="/login" replace />
}

function Layout({ user, onLogout, children }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Skill 14</p>
          <h1>User Authentication</h1>
        </div>
        {user ? <span className="badge">{user.username}</span> : null}
      </header>

      {user ? (
        <nav className="nav">
          <NavLink to="/home">Home</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <button type="button" className="link-button" onClick={onLogout}>
            Logout
          </button>
        </nav>
      ) : null}

      <main className="content">{children}</main>
    </div>
  )
}

function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', password: '', fullName: '' })
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    try {
      await registerUser(form)
      setMessage('Registration successful. Redirecting to login...')
      setTimeout(() => navigate('/login'), 900)
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <section className="card">
      <h2>Register</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input placeholder="Full Name" value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} />
        <input placeholder="Username" value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} required />
        <input type="email" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
        <input type="password" placeholder="Password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
        <button type="submit">Create Account</button>
      </form>
      {error ? <p className="error">{error}</p> : null}
      {message ? <p className="success">{message}</p> : null}
      <p className="helper-text">
        Already registered? <NavLink to="/login">Login here</NavLink>
      </p>
    </section>
  )
}

function LoginPage({ onLogin }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    try {
      const user = await loginUser(form)
      onLogin(user)
      navigate('/home', { replace: true })
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <section className="card">
      <h2>Login</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input placeholder="Username" value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} required />
        <input type="password" placeholder="Password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
        <button type="submit">Login</button>
      </form>
      {error ? <p className="error">{error}</p> : null}
      <p className="helper-text">
        New user? <NavLink to="/register">Register here</NavLink>
      </p>
    </section>
  )
}

function HomePage({ user }) {
  return (
    <section className="card">
      <h2>Home</h2>
      <p>Welcome, {user.username}. You are signed in.</p>
      <p>This page is protected and only appears when a user is stored in browser storage.</p>
    </section>
  )
}

function ProfilePage({ user }) {
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function loadProfile() {
      try {
        const data = await fetchUserProfile(user.id)
        if (active) {
          setProfile(data)
        }
      } catch (requestError) {
        if (active) {
          setError(requestError.message)
        }
      }
    }

    loadProfile()
    return () => {
      active = false
    }
  }, [user.id])

  return (
    <section className="card">
      <h2>Profile</h2>
      {error ? <p className="error">{error}</p> : null}
      {profile ? (
        <div className="profile-grid">
          <div>
            <span>Id</span>
            <strong>{profile.id}</strong>
          </div>
          <div>
            <span>Username</span>
            <strong>{profile.username}</strong>
          </div>
          <div>
            <span>Full Name</span>
            <strong>{profile.fullName}</strong>
          </div>
          <div>
            <span>Email</span>
            <strong>{profile.email}</strong>
          </div>
        </div>
      ) : (
        <p>Loading profile...</p>
      )}
    </section>
  )
}

export default function App() {
  const [user, setUser] = useState(() => getStoredUser())
  const isLoggedIn = useMemo(() => Boolean(user), [user])

  function handleLogin(nextUser) {
    setStoredUser(nextUser)
    setUser(nextUser)
  }

  function handleLogout() {
    clearStoredUser()
    setUser(null)
  }

  return (
    <Layout user={user} onLogout={handleLogout}>
      <Routes>
        <Route path="/" element={<Navigate to={isLoggedIn ? '/home' : '/login'} replace />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/home" element={<ProtectedRoute user={user}><HomePage user={user} /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute user={user}><ProfilePage user={user} /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to={isLoggedIn ? '/home' : '/login'} replace />} />
      </Routes>
    </Layout>
  )
}
