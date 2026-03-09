import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { FaLeaf, FaLock, FaEnvelope, FaEye, FaEyeSlash } from 'react-icons/fa'
import './Login.css'

export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/admin')
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { error?: string } } }
      setError(axiosErr.response?.data?.error || 'Erro ao fazer login. Verifique suas credenciais.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-bg-circle login-bg-circle--1" />
      <div className="login-bg-circle login-bg-circle--2" />

      <div className="login-card">
        <div className="login-card__header">
          <div className="login-logo">
            <FaLeaf />
          </div>
          <h1>Área Exclusiva</h1>
          <p>Acesso restrito à terapeuta</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          <div className="form-group">
            <label className="form-label">E-mail</label>
            <div className="login-input-wrapper">
              <FaEnvelope className="login-input-icon" />
              <input
                type="email"
                className="form-control login-input"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="seu@email.com"
                autoComplete="email"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Senha</label>
            <div className="login-input-wrapper">
              <FaLock className="login-input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control login-input login-input--password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
              />
              <button
                type="button"
                className="login-toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            style={{ width: '100%', justifyContent: 'center' }}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="loading-spinner" />
                Entrando...
              </>
            ) : (
              <>
                <FaLock /> Entrar
              </>
            )}
          </button>
        </form>

        <div className="login-footer">
          <p>🔒 Área protegida. Acesso monitorado.</p>
        </div>
      </div>
    </div>
  )
}
