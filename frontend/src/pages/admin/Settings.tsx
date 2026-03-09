import { useState } from 'react'
import { FaLock, FaSave } from 'react-icons/fa'
import { useAuth } from '../../contexts/AuthContext'
import api from '../../services/api'
import './Settings.css'

export default function Settings() {
  const { admin } = useAuth()
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setSuccess('')
    setError('')

    if (form.newPassword !== form.confirmPassword) {
      setError('A nova senha e a confirmação não coincidem.')
      return
    }
    if (form.newPassword.length < 8) {
      setError('A nova senha deve ter pelo menos 8 caracteres.')
      return
    }

    setLoading(true)
    try {
      await api.post('/auth/change-password', {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword
      })
      setSuccess('Senha alterada com sucesso!')
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao alterar senha')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="settings-page">
      <h1 style={{ fontSize: '1.4rem', marginBottom: '28px' }}>Configurações</h1>

      <div className="settings-grid">
        {/* Account info */}
        <div className="settings-card">
          <div className="settings-card__header">
            <h2>Informações da Conta</h2>
          </div>
          <div className="settings-card__body">
            <div className="settings-info">
              <div>
                <label>Nome</label>
                <span>{admin?.name}</span>
              </div>
              <div>
                <label>E-mail</label>
                <span>{admin?.email}</span>
              </div>
              <div>
                <label>Nível de acesso</label>
                <span className="badge badge-sage">Terapeuta</span>
              </div>
            </div>
            <p className="settings-note">
              Para alterar o nome ou e-mail, edite o arquivo <code>.env</code> do servidor.
            </p>
          </div>
        </div>

        {/* Change password */}
        <div className="settings-card">
          <div className="settings-card__header">
            <h2><FaLock /> Alterar Senha</h2>
          </div>
          <div className="settings-card__body">
            <form onSubmit={handleChangePassword}>
              {success && <div className="alert alert-success">{success}</div>}
              {error && <div className="alert alert-error">{error}</div>}

              <div className="form-group">
                <label className="form-label">Senha atual</label>
                <input
                  type="password"
                  className="form-control"
                  required
                  value={form.currentPassword}
                  onChange={e => setForm({ ...form, currentPassword: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Nova senha</label>
                <input
                  type="password"
                  className="form-control"
                  required
                  minLength={8}
                  value={form.newPassword}
                  onChange={e => setForm({ ...form, newPassword: e.target.value })}
                  placeholder="Mínimo 8 caracteres"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Confirmar nova senha</label>
                <input
                  type="password"
                  className="form-control"
                  required
                  value={form.confirmPassword}
                  onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? <span className="loading-spinner" /> : <FaSave />}
                Alterar senha
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
