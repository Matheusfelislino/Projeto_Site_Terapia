import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaSearch, FaFolder, FaFileUpload, FaTrash, FaDownload, FaFile } from 'react-icons/fa'
import api from '../../services/api'
import './Files.css'

interface Patient { id: string; name: string }
interface FileRecord { id: string; patientId: string; originalName: string; mimeType: string; size: number; uploadedAt: string }

export default function Files() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [files, setFiles] = useState<FileRecord[]>([])
  const [selectedPatient, setSelectedPatient] = useState<string>('')
  const [search, setSearch] = useState('')
  const [uploading, setUploading] = useState(false)

  useEffect(() => { loadPatients() }, [])
  useEffect(() => { if (selectedPatient) loadFiles() }, [selectedPatient])

  const loadPatients = async () => {
    const res = await api.get('/patients')
    setPatients(res.data)
    if (res.data.length > 0) {
      setSelectedPatient(res.data[0].id)
    }
  }

  const loadFiles = async () => {
    const res = await api.get(`/files/${selectedPatient}`)
    setFiles(res.data)
  }

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !selectedPatient) return
    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)
    try {
      await api.post(`/files/${selectedPatient}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      await loadFiles()
    } catch (err: any) {
      alert(err.response?.data?.error || 'Erro ao enviar arquivo')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleDelete = async (fileId: string) => {
    if (!confirm('Excluir este arquivo?')) return
    await api.delete(`/files/${selectedPatient}/${fileId}`)
    await loadFiles()
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  }

  const filteredFiles = files.filter(f =>
    f.originalName.toLowerCase().includes(search.toLowerCase())
  )

  const selectedPatientData = patients.find(p => p.id === selectedPatient)

  return (
    <div className="files-page">
      <div className="files-header">
        <h1>Gerenciamento de Arquivos</h1>
      </div>

      {patients.length === 0 ? (
        <div className="files-empty">
          <FaFolder />
          <h3>Nenhum paciente cadastrado</h3>
          <p>Cadastre um paciente primeiro para gerenciar seus arquivos.</p>
          <Link to="/admin/pacientes" className="btn btn-primary">Ir para Pacientes</Link>
        </div>
      ) : (
        <div className="files-layout">
          {/* Patient list */}
          <div className="files-sidebar">
            <h2>Pacientes</h2>
            <div className="files-patient-list">
              {patients.map(p => (
                <button
                  key={p.id}
                  className={`files-patient${selectedPatient === p.id ? ' files-patient--active' : ''}`}
                  onClick={() => setSelectedPatient(p.id)}
                >
                  <div className="files-patient__avatar">{p.name.charAt(0)}</div>
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Files area */}
          <div className="files-main">
            <div className="files-main__header">
              <div>
                <h2>
                  <FaFolder style={{ color: 'var(--color-sage)', marginRight: '8px' }} />
                  {selectedPatientData?.name || 'Paciente'}
                </h2>
                <span>{files.length} arquivo(s)</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative' }}>
                  <FaSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Buscar arquivo..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    style={{ paddingLeft: '36px', width: '200px' }}
                  />
                </div>
                <label className="btn btn-primary" style={{ cursor: 'pointer' }}>
                  <FaFileUpload /> {uploading ? 'Enviando...' : 'Enviar arquivo'}
                  <input type="file" hidden onChange={handleUpload} disabled={uploading}
                    accept=".pdf,.jpg,.jpeg,.png,.gif,.webp,.doc,.docx,.txt" />
                </label>
              </div>
            </div>

            {filteredFiles.length === 0 ? (
              <div className="files-empty files-empty--inline">
                <FaFolder />
                <p>Nenhum arquivo encontrado.</p>
              </div>
            ) : (
              <div className="files-grid">
                {filteredFiles.map(f => (
                  <div key={f.id} className="file-card">
                    <div className="file-card__icon">
                      {f.mimeType.startsWith('image/') ? '🖼️' :
                       f.mimeType === 'application/pdf' ? '📄' : '📎'}
                    </div>
                    <div className="file-card__info">
                      <strong title={f.originalName}>{f.originalName}</strong>
                      <span>{formatSize(f.size)}</span>
                      <span>{new Date(f.uploadedAt).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div className="file-card__actions">
                      <a
                        href={`/api/files/${selectedPatient}/download/${f.id}`}
                        className="btn btn-secondary btn-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Baixar"
                      >
                        <FaDownload />
                      </a>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(f.id)} title="Excluir">
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
