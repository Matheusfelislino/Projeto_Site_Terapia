import { useState, useEffect } from 'react'
import { Calendar, momentLocalizer, View } from 'react-big-calendar'
import moment from 'moment'
import 'moment/locale/pt-br'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import { FaPlus, FaTimes, FaTrash, FaEdit } from 'react-icons/fa'
import api from '../../services/api'
import './CalendarPage.css'

moment.locale('pt-br')
const localizer = momentLocalizer(moment)

interface Patient { id: string; name: string }
interface Appointment {
  id: string
  patientId: string
  patientName: string
  date: string
  time: string
  therapyType: string
  duration: number
  observations: string
  status: string
}

interface CalendarEvent {
  id: string
  title: string
  start: Date
  end: Date
  resource: Appointment
}

const therapyTypes = [
  'Reiki', 'Aromaterapia', 'Reflexologia', 'Terapia Floral',
  'Meditação Guiada', 'Musicoterapia', 'Terapia de Regressão',
  'Constelação Familiar', 'Sessão Integrativa', 'Outra'
]

const emptyForm = {
  patientId: '',
  date: '',
  time: '',
  therapyType: '',
  duration: 60,
  observations: '',
  status: 'agendado'
}

export default function CalendarPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [patients, setPatients] = useState<Patient[]>([])
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [view, setView] = useState<View>('month')
  const [date, setDate] = useState(new Date())
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [aptRes, patRes] = await Promise.all([
        api.get('/appointments'),
        api.get('/patients')
      ])
      setAppointments(aptRes.data)
      setPatients(patRes.data)
      setEvents(buildEvents(aptRes.data))
    } catch (e) {
      console.error(e)
    }
  }

  const buildEvents = (apts: Appointment[]): CalendarEvent[] => {
    return apts.map(apt => {
      const [h, m] = apt.time.split(':').map(Number)
      const start = new Date(`${apt.date}T00:00:00`)
      start.setHours(h, m, 0, 0)
      const end = new Date(start.getTime() + (apt.duration || 60) * 60000)
      return {
        id: apt.id,
        title: `${apt.time} - ${apt.patientName}`,
        start,
        end,
        resource: apt
      }
    })
  }

  const openNew = (slotInfo?: { start: Date }) => {
    setEditingId(null)
    const d = slotInfo?.start || new Date()
    setForm({
      ...emptyForm,
      date: d.toISOString().split('T')[0],
      time: '09:00'
    })
    setError('')
    setShowModal(true)
  }

  const openEdit = (event: CalendarEvent) => {
    const apt = event.resource
    setEditingId(apt.id)
    setForm({
      patientId: apt.patientId,
      date: apt.date,
      time: apt.time,
      therapyType: apt.therapyType || '',
      duration: apt.duration || 60,
      observations: apt.observations || '',
      status: apt.status || 'agendado'
    })
    setError('')
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!form.patientId || !form.date || !form.time) {
      setError('Paciente, data e horário são obrigatórios.')
      return
    }
    setLoading(true)
    setError('')
    try {
      if (editingId) {
        await api.put(`/appointments/${editingId}`, form)
      } else {
        await api.post('/appointments', form)
      }
      await loadData()
      setShowModal(false)
    } catch (e: any) {
      setError(e.response?.data?.error || 'Erro ao salvar atendimento')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!editingId) return
    if (!confirm('Tem certeza que deseja excluir este atendimento?')) return
    setLoading(true)
    try {
      await api.delete(`/appointments/${editingId}`)
      await loadData()
      setShowModal(false)
    } catch (e: any) {
      setError(e.response?.data?.error || 'Erro ao excluir')
    } finally {
      setLoading(false)
    }
  }

  const messages = {
    allDay: 'Todo o dia', previous: 'Anterior', next: 'Próximo',
    today: 'Hoje', month: 'Mês', week: 'Semana', day: 'Dia',
    agenda: 'Agenda', date: 'Data', time: 'Hora', event: 'Evento',
    noEventsInRange: 'Nenhum atendimento neste período.',
    showMore: (total: number) => `+${total} mais`
  }

  return (
    <div className="cal-page">
      <div className="cal-header">
        <h1>Calendário de Atendimentos</h1>
        <button className="btn btn-primary" onClick={() => openNew()}>
          <FaPlus /> Novo Atendimento
        </button>
      </div>

      <div className="cal-wrapper">
        <Calendar
          localizer={localizer}
          culture="pt-BR"
          events={events}
          view={view}
          date={date}
          onView={v => setView(v)}
          onNavigate={d => setDate(d)}
          onSelectSlot={openNew}
          onSelectEvent={openEdit}
          selectable
          messages={messages}
          style={{ height: 620 }}
          popup
          eventPropGetter={(event) => ({
            style: {
              background: event.resource.status === 'concluido'
                ? 'var(--color-sage-dark)'
                : event.resource.status === 'cancelado'
                  ? 'var(--color-error)'
                  : 'var(--color-sage)',
              border: 'none',
              borderRadius: '4px'
            }
          })}
        />
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                {editingId ? 'Editar Atendimento' : 'Novo Atendimento'}
              </h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <FaTimes />
              </button>
            </div>
            <div className="modal-body">
              {error && <div className="alert alert-error">{error}</div>}

              <div className="form-group">
                <label className="form-label">Paciente *</label>
                <select
                  className="form-control"
                  value={form.patientId}
                  onChange={e => setForm({ ...form, patientId: e.target.value })}
                >
                  <option value="">Selecione o paciente</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div className="cal-form-row">
                <div className="form-group">
                  <label className="form-label">Data *</label>
                  <input
                    type="date"
                    className="form-control"
                    value={form.date}
                    onChange={e => setForm({ ...form, date: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Horário *</label>
                  <input
                    type="time"
                    className="form-control"
                    value={form.time}
                    onChange={e => setForm({ ...form, time: e.target.value })}
                  />
                </div>
              </div>

              <div className="cal-form-row">
                <div className="form-group">
                  <label className="form-label">Tipo de Terapia</label>
                  <select
                    className="form-control"
                    value={form.therapyType}
                    onChange={e => setForm({ ...form, therapyType: e.target.value })}
                  >
                    <option value="">Selecione...</option>
                    {therapyTypes.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Duração (min)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={form.duration}
                    onChange={e => setForm({ ...form, duration: Number(e.target.value) })}
                    min={15}
                    step={15}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-control"
                  value={form.status}
                  onChange={e => setForm({ ...form, status: e.target.value })}
                >
                  <option value="agendado">Agendado</option>
                  <option value="confirmado">Confirmado</option>
                  <option value="concluido">Concluído</option>
                  <option value="cancelado">Cancelado</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Observações internas</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={form.observations}
                  onChange={e => setForm({ ...form, observations: e.target.value })}
                  placeholder="Observações sobre a sessão..."
                />
              </div>

              <div className="cal-modal-actions">
                {editingId && (
                  <button className="btn btn-danger btn-sm" onClick={handleDelete} disabled={loading}>
                    <FaTrash /> Excluir
                  </button>
                )}
                <div style={{ display: 'flex', gap: '10px', marginLeft: 'auto' }}>
                  <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancelar
                  </button>
                  <button className="btn btn-primary" onClick={handleSave} disabled={loading}>
                    {loading ? <span className="loading-spinner" /> : <FaEdit />}
                    {editingId ? 'Salvar' : 'Agendar'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
