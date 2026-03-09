import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FaArrowLeft, FaSave, FaCalendarAlt, FaFileUpload, FaTrash, FaDownload, FaFile } from 'react-icons/fa'
import api from '../../services/api'
import './PatientDetail.css'

interface Patient {
  id: string; name: string; phone: string; email: string; birthDate: string
  address: string; observations: string; clinicalNotes: string; techniques: string[]
  createdAt: string; updatedAt: string
}

interface Appointment {
  id: string; date: string; time: string; therapyType: string; observations: string; status: string
}

interface FileRecord {
  id: string; originalName: string; mimeType: string; size: number; uploadedAt: string
}

export default function PatientDetail() {
  const { id } = useParams<{ id: string }>()
  const [patient, setPatient] = useState<Patient | null>(null)
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [files, setFiles] = useState<FileRecord[]>([])
  const [activeTab, setActiveTab] = useState<'info' | 'history' | 'notes' | 'files'>('info')
  const [form, setForm] = useState<Partial<Patient>>({})
  const [saving, setSaving] = useState(false)
  const [savedMsg, setSavedMsg] = useState('')
  const [uploading, setUploading] = useState(false)

  useEffect(() => { loadAll() }, [id])

  const loadAll = async () => {
    try {
      const [pRes, aRes, fRes] = await Promise.all([
        api.get(`/patients/${id}`),
        api.get(`/appointments?patientId=${id}`),
        api.get(`/files/${id}`)
      ])
      setPatient(pRes.data)
      setForm(pRes.data)
      setAppointments(aRes.data)
      setFiles(fRes.data)
    } catch (e) { console.error(e) }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await api.put(`/patients/${id}`, form)
      setSavedMsg('Salvo com sucesso!')
      setTimeout(() => setSavedMsg(''), 3000)
      await loadAll()
    } catch (e) { console.error(e) } finally { setSaving(false) }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)
    try {
      await api.post(`/files/${id}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      await loadAll()
    } catch (err: any) {
      alert(err.response?.data?.error || 'Erro ao enviar arquivo')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleDeleteFile = async (fileId: string) => {
    if (!confirm('Excluir este arquivo?')) return
    try {
      await api.delete(`/files/${id}/${fileId}`)
      await loadAll()
    } catch (e) { console.error(e) }
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  }

  if (!patient) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px' }}>
      <div style={{ width: '40px', height: '40px', border: '3px solid rgba(122,158,126,0.2)', borderTopColor: 'var(--color-sage)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
    </div>
  )

  return (
    <div className="pd-page">
      <div className="pd-header">
        <Link to="/admin/pacientes" className="btn btn-secondary btn-sm">
          <FaArrowLeft /> Voltar
        </Link>
        <div className="pd-header__info">
          <div className="pd-avatar">{patient.name.charAt(0)}</div>
          <div>
            <h1>{patient.name}</h1>
            <p>Cadastrado em {new Date(patient.createdAt).toLocaleDateString('pt-BR')}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="pd-tabs">
        {(['info', 'history', 'notes', 'files'] as const).map(tab => (
          <button
            key={tab}
            className={`pd-tab${activeTab === tab ? ' pd-tab--active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'info' && '👤 Dados Pessoais'}
            {tab === 'history' && `📅 Histórico (${appointments.length})`}
            {tab === 'notes' && '📝 Anotações Clínicas'}
            {tab === 'files' && `📂 Arquivos (${files.length})`}
          </button>
        ))}
      </div>

      <div className="pd-content">
        {/* INFO TAB */}
        {activeTab === 'info' && (
          <div className="pd-form">
            <div className="pd-form__grid">
              <div className="form-group">
                <label className="form-label">Nome completo</label>
                <input type="text" className="form-control" value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Data de Nascimento</label>
                <input type="date" className="form-control" value={form.birthDate || ''} onChange={e => setForm({ ...form, birthDate: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Telefone</label>
                <input type="tel" className="form-control" value={form.phone || ''} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">E-mail</label>
                <input type="email" className="form-control" value={form.email || ''} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="form-group pd-form__full">
                <label className="form-label">Endereço</label>
                <input type="text" className="form-control" value={form.address || ''} onChange={e => setForm({ ...form, address: e.target.value })} />
              </div>
              <div className="form-group pd-form__full">
                <label className="form-label">Queixa Principal / Observações</label>
                <textarea className="form-control" rows={4} value={form.observations || ''} onChange={e => setForm({ ...form, observations: e.target.value })} />
              </div>
            </div>
            <div className="pd-form__actions">
              {savedMsg && <span className="badge badge-success">{savedMsg}</span>}
              <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                {saving ? <span className="loading-spinner" /> : <FaSave />}
                Salvar alterações
              </button>
            </div>
          </div>
        )}

        {/* HISTORY TAB */}
        {activeTab === 'history' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
              <Link to="/admin/calendario" className="btn btn-primary btn-sm">
                <FaCalendarAlt /> Agendar Nova Sessão
              </Link>
            </div>
            {appointments.length === 0 ? (
              <div className="pd-empty">
                <span>📅</span>
                <p>Nenhum atendimento registrado ainda.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Data</th>
                      <th>Horário</th>
                      <th>Terapia</th>
                      <th>Status</th>
                      <th>Observações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map(apt => (
                      <tr key={apt.id}>
                        <td>{new Date(apt.date + 'T12:00:00').toLocaleDateString('pt-BR')}</td>
                        <td>{apt.time}</td>
                        <td>{apt.therapyType || '—'}</td>
                        <td><span className={`badge ${apt.status === 'concluido' ? 'badge-success' : apt.status === 'cancelado' ? 'badge-lilac' : 'badge-sage'}`}>{apt.status}</span></td>
                        <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{apt.observations || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* NOTES TAB */}
        {activeTab === 'notes' && (
          <div className="pd-notes">
            <div className="form-group">
              <label className="form-label">Técnicas Utilizadas (separadas por vírgula)</label>
              <input
                type="text"
                className="form-control"
                value={(form.techniques || []).join(', ')}
                onChange={e => setForm({ ...form, techniques: e.target.value.split(',').map(t => t.trim()).filter(Boolean) })}
                placeholder="Reiki, Aromaterapia, Reflexologia..."
              />
            </div>
            <div className="form-group">
              <label className="form-label">Anotações Clínicas Privadas</label>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginBottom: '8px' }}>
                🔒 Estas anotações são visíveis apenas para a terapeuta.
              </p>
              <textarea
                className="form-control"
                rows={14}
                value={form.clinicalNotes || ''}
                onChange={e => setForm({ ...form, clinicalNotes: e.target.value })}
                placeholder="Anotações clínicas, evolução, observações terapêuticas..."
              />
            </div>
            <div className="pd-form__actions">
              {savedMsg && <span className="badge badge-success">{savedMsg}</span>}
              <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                {saving ? <span className="loading-spinner" /> : <FaSave />}
                Salvar anotações
              </button>
            </div>
          </div>
        )}

        {/* FILES TAB */}
        {activeTab === 'files' && (
          <div className="pd-files">
            <div className="pd-files__upload">
              <label className="pd-files__upload-label">
                <FaFileUpload />
                <span>{uploading ? 'Enviando...' : 'Clique para enviar arquivo'}</span>
                <small>PDF, imagens, documentos (máx. 10MB)</small>
                <input type="file" hidden onChange={handleFileUpload} disabled={uploading}
                  accept=".pdf,.jpg,.jpeg,.png,.gif,.webp,.doc,.docx,.txt" />
              </label>
            </div>

            {files.length === 0 ? (
              <div className="pd-empty">
                <span>📂</span>
                <p>Nenhum arquivo enviado ainda.</p>
              </div>
            ) : (
              <div className="pd-files__list">
                {files.map(f => (
                  <div key={f.id} className="file-item">
                    <FaFile className="file-item__icon" />
                    <div className="file-item__info">
                      <strong>{f.originalName}</strong>
                      <span>{formatSize(f.size)} · {new Date(f.uploadedAt).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div className="file-item__actions">
                      <a
                        href={`/api/files/${id}/download/${f.id}`}
                        className="btn btn-secondary btn-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaDownload />
                      </a>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDeleteFile(f.id)}>
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
