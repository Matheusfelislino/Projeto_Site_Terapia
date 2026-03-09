import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaPlus, FaSearch, FaUser, FaTimes, FaEdit } from 'react-icons/fa'
import api from '../../services/api'
import './Patients.css'

interface Patient {
  id: string
  name: string
  phone: string
  email: string
  birthDate: string
  observations: string
  createdAt: string
}

const emptyForm = {
  name: '', phone: '', email: '', birthDate: '', address: '', observations: ''
}

export default function Patients() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const location = useLocation()

  useEffect(() => {
    loadPatients()
    if (new URLSearchParams(location.search).get('new') === '1') {
      openNew()
    }
  }, [])

  const loadPatients = async () => {
    try {
      const res = await api.get('/patients')
      setPatients(res.data)
    } catch (e) { console.error(e) }
  }

  const openNew = () => {
    setEditingId(null)
    setForm(emptyForm)
    setError('')
    setShowModal(true)
  }

  const openEdit = (patient: Patient) => {
    setEditingId(patient.id)
    setForm({
      name: patient.name,
      phone: patient.phone || '',
      email: patient.email || '',
      birthDate: patient.birthDate || '',
      address: '',
      observations: patient.observations || ''
    })
    setError('')
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!form.name.trim()) {
      setError('O nome do paciente é obrigatório.')
      return
    }
    setLoading(true)
    setError('')
    try {
      if (editingId) {
        await api.put(`/patients/${editingId}`, form)
      } else {
        await api.post('/patients', form)
      }
      await loadPatients()
      setShowModal(false)
    } catch (e: any) {
      setError(e.response?.data?.error || 'Erro ao salvar paciente')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este paciente? Todos os dados associados serão removidos.')) return
    try {
      await api.delete(`/patients/${id}`)
      await loadPatients()
    } catch (e: any) {
      alert(e.response?.data?.error || 'Erro ao excluir')
    }
  }

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.phone?.includes(search) ||
    p.email?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="patients-page">
      <div className="patients-header">
        <h1>Gestão de Pacientes</h1>
        <button className="btn btn-primary" onClick={openNew}>
          <FaPlus /> Novo Paciente
        </button>
      </div>

      {/* Search */}
      <div className="patients-search">
        <FaSearch className="patients-search__icon" />
        <input
          type="text"
          className="form-control patients-search__input"
          placeholder="Buscar por nome, telefone ou e-mail..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* List */}
      {patients.length === 0 ? (
        <div className="patients-empty">
          <span>👤</span>
          <h3>Nenhum paciente cadastrado</h3>
          <p>Comece cadastrando o primeiro paciente.</p>
          <button className="btn btn-primary" onClick={openNew}>
            <FaPlus /> Cadastrar Paciente
          </button>
        </div>
      ) : (
        <div className="patients-grid">
          {filtered.map(patient => (
            <div key={patient.id} className="patient-card">
              <div className="patient-card__avatar">
                {patient.name.charAt(0).toUpperCase()}
              </div>
              <div className="patient-card__info">
                <h3>{patient.name}</h3>
                {patient.phone && <span>📞 {patient.phone}</span>}
                {patient.email && <span>✉️ {patient.email}</span>}
                <span className="patient-card__date">
                  Cadastrado em {new Date(patient.createdAt).toLocaleDateString('pt-BR')}
                </span>
              </div>
              <div className="patient-card__actions">
                <Link to={`/admin/pacientes/${patient.id}`} className="btn btn-secondary btn-sm">
                  <FaUser /> Ver pasta
                </Link>
                <button className="btn btn-sm" style={{ background: 'var(--color-beige)', border: '1px solid var(--color-border)' }} onClick={() => openEdit(patient)}>
                  <FaEdit />
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(patient.id)}>
                  <FaTimes />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {filtered.length === 0 && patients.length > 0 && (
        <div className="patients-empty" style={{ paddingTop: '40px' }}>
          <span>🔍</span>
          <p>Nenhum paciente encontrado para "{search}".</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                {editingId ? 'Editar Paciente' : 'Novo Paciente'}
              </h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <FaTimes />
              </button>
            </div>
            <div className="modal-body">
              {error && <div className="alert alert-error">{error}</div>}

              <div className="form-group">
                <label className="form-label">Nome completo *</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Nome do paciente"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Telefone</label>
                  <input
                    type="tel"
                    className="form-control"
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="(00) 00000-0000"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Data de Nascimento</label>
                  <input
                    type="date"
                    className="form-control"
                    value={form.birthDate}
                    onChange={e => setForm({ ...form, birthDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">E-mail</label>
                <input
                  type="email"
                  className="form-control"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="email@exemplo.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Endereço</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.address}
                  onChange={e => setForm({ ...form, address: e.target.value })}
                  placeholder="Endereço completo"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Observações iniciais</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={form.observations}
                  onChange={e => setForm({ ...form, observations: e.target.value })}
                  placeholder="Queixa principal, histórico relevante..."
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button className="btn btn-primary" onClick={handleSave} disabled={loading}>
                  {loading ? <span className="loading-spinner" /> : null}
                  {editingId ? 'Salvar' : 'Cadastrar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
