import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaUsers, FaCalendarAlt, FaCalendarCheck, FaArrowRight, FaClock } from 'react-icons/fa'
import api from '../../services/api'
import './Dashboard.css'

interface Stats {
  totalPatients: number
  appointmentsToday: number
  appointmentsThisWeek: number
  nextAppointment: { patientName: string; time: string; therapyType: string } | null
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalPatients: 0,
    appointmentsToday: 0,
    appointmentsThisWeek: 0,
    nextAppointment: null
  })
  const [todayAppointments, setTodayAppointments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const today = new Date().toISOString().split('T')[0]
  const endOfWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  useEffect(() => {
    const load = async () => {
      try {
        const [patientsRes, appointmentsRes] = await Promise.all([
          api.get('/patients'),
          api.get(`/appointments?startDate=${today}&endDate=${endOfWeek}`)
        ])

        const patients = patientsRes.data
        const appointments = appointmentsRes.data
        const todayApts = appointments.filter((a: any) => a.date === today)
        const now = new Date()
        const nowTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

        const nextApt = todayApts.find((a: any) => a.time >= nowTime) ||
          appointments.find((a: any) => a.date > today)

        setStats({
          totalPatients: patients.length,
          appointmentsToday: todayApts.length,
          appointmentsThisWeek: appointments.length,
          nextAppointment: nextApt ? {
            patientName: nextApt.patientName,
            time: nextApt.time,
            therapyType: nextApt.therapyType || 'Terapia'
          } : null
        })
        setTodayAppointments(todayApts)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const formatDate = () => {
    return new Date().toLocaleDateString('pt-BR', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner" style={{ borderTopColor: 'var(--color-sage)', border: '3px solid rgba(122,158,126,0.2)' }} />
        <p>Carregando painel...</p>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Bom dia! 🌿</h1>
          <p className="dashboard-date">{formatDate()}</p>
        </div>
        <Link to="/admin/calendario" className="btn btn-primary">
          <FaCalendarAlt /> Novo Atendimento
        </Link>
      </div>

      {/* Stats */}
      <div className="dashboard-stats">
        <div className="stat-card stat-card--sage">
          <div className="stat-card__icon"><FaUsers /></div>
          <div>
            <strong>{stats.totalPatients}</strong>
            <span>Pacientes cadastrados</span>
          </div>
        </div>
        <div className="stat-card stat-card--lilac">
          <div className="stat-card__icon"><FaCalendarCheck /></div>
          <div>
            <strong>{stats.appointmentsToday}</strong>
            <span>Atendimentos hoje</span>
          </div>
        </div>
        <div className="stat-card stat-card--blue">
          <div className="stat-card__icon"><FaCalendarAlt /></div>
          <div>
            <strong>{stats.appointmentsThisWeek}</strong>
            <span>Esta semana</span>
          </div>
        </div>
        {stats.nextAppointment ? (
          <div className="stat-card stat-card--next">
            <div className="stat-card__icon"><FaClock /></div>
            <div>
              <strong>{stats.nextAppointment.time}</strong>
              <span>{stats.nextAppointment.patientName}</span>
              <small>{stats.nextAppointment.therapyType}</small>
            </div>
          </div>
        ) : (
          <div className="stat-card stat-card--next">
            <div className="stat-card__icon"><FaClock /></div>
            <div>
              <strong>—</strong>
              <span>Nenhum próximo atendimento</span>
            </div>
          </div>
        )}
      </div>

      <div className="dashboard-body">
        {/* Today's appointments */}
        <div className="dashboard-card">
          <div className="dashboard-card__header">
            <h2>Atendimentos de Hoje</h2>
            <Link to="/admin/calendario" className="btn btn-secondary btn-sm">
              Ver calendário <FaArrowRight />
            </Link>
          </div>

          {todayAppointments.length === 0 ? (
            <div className="dashboard-empty">
              <span>📅</span>
              <p>Nenhum atendimento agendado para hoje.</p>
              <Link to="/admin/calendario" className="btn btn-primary btn-sm">
                Agendar atendimento
              </Link>
            </div>
          ) : (
            <div className="today-appointments">
              {todayAppointments.map((apt) => (
                <div key={apt.id} className="today-appointment">
                  <div className="today-appointment__time">
                    <strong>{apt.time}</strong>
                    <span>{apt.duration || 60}min</span>
                  </div>
                  <div className="today-appointment__info">
                    <strong>{apt.patientName}</strong>
                    <span>{apt.therapyType || 'Terapia Integrativa'}</span>
                  </div>
                  <span className={`badge ${apt.status === 'concluido' ? 'badge-success' : 'badge-sage'}`}>
                    {apt.status || 'agendado'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div className="dashboard-card">
          <div className="dashboard-card__header">
            <h2>Ações Rápidas</h2>
          </div>
          <div className="quick-actions">
            <Link to="/admin/pacientes" className="quick-action">
              <FaUsers />
              <span>Gerenciar Pacientes</span>
            </Link>
            <Link to="/admin/calendario" className="quick-action">
              <FaCalendarAlt />
              <span>Abrir Calendário</span>
            </Link>
            <Link to="/admin/arquivos" className="quick-action">
              <FaArrowRight />
              <span>Gerenciar Arquivos</span>
            </Link>
            <Link to="/admin/pacientes?new=1" className="quick-action quick-action--primary">
              <FaUsers />
              <span>Novo Paciente</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
