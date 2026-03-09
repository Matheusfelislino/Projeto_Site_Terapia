import { useState } from 'react'
import { FaWhatsapp, FaInstagram, FaEnvelope, FaMapMarkerAlt, FaClock, FaPhone } from 'react-icons/fa'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    // Simulate form submission - in production, connect to backend
    setTimeout(() => {
      setSending(false)
      setSent(true)
      setForm({ name: '', email: '', phone: '', message: '' })
    }, 1500)
  }

  const whatsappUrl = `https://wa.me/5500000000000?text=Olá! Vim pelo site e gostaria de mais informações.`

  return (
    <main>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header-title">Entre em Contato</h1>
          <p className="page-header-subtitle">
            Estou aqui para te ouvir e te ajudar a dar o primeiro passo em direção ao bem-estar
          </p>
        </div>
      </div>

      <section className="section contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info">
              <h2>Vamos conversar?</h2>
              <p>
                Entre em contato pelo canal de sua preferência. Respondo com muito carinho
                o mais rápido possível. A primeira conversa é gratuita e sem compromisso.
              </p>

              <div className="contact-channels">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="contact-channel contact-channel--whatsapp">
                  <FaWhatsapp />
                  <div>
                    <strong>WhatsApp</strong>
                    <span>(00) 00000-0000</span>
                  </div>
                </a>

                <a href="mailto:contato@terapiaintegrativa.com.br" className="contact-channel contact-channel--email">
                  <FaEnvelope />
                  <div>
                    <strong>E-mail</strong>
                    <span>contato@terapiaintegrativa.com.br</span>
                  </div>
                </a>

                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="contact-channel contact-channel--instagram">
                  <FaInstagram />
                  <div>
                    <strong>Instagram</strong>
                    <span>@terapiaintegrativa</span>
                  </div>
                </a>
              </div>

              <div className="contact-details">
                <div className="contact-detail">
                  <FaMapMarkerAlt />
                  <div>
                    <strong>Local de Atendimento</strong>
                    <span>Atendimento presencial e online</span>
                    <span>Rua das Flores, 123 - Sua Cidade/UF</span>
                  </div>
                </div>
                <div className="contact-detail">
                  <FaClock />
                  <div>
                    <strong>Horários de Atendimento</strong>
                    <span>Segunda a Sexta: 8h às 18h</span>
                    <span>Sábado: 8h às 12h</span>
                  </div>
                </div>
                <div className="contact-detail">
                  <FaPhone />
                  <div>
                    <strong>Telefone / WhatsApp</strong>
                    <span>(00) 00000-0000</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2>Envie uma mensagem</h2>

              {sent ? (
                <div className="contact-success">
                  <span className="contact-success__icon">🌿</span>
                  <h3>Mensagem enviada com sucesso!</h3>
                  <p>
                    Obrigada pelo contato! Retornarei o mais breve possível.
                    Enquanto isso, você também pode me chamar pelo WhatsApp.
                  </p>
                  <button className="btn btn-primary" onClick={() => setSent(false)}>
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label className="form-label">Nome completo *</label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="Seu nome"
                    />
                  </div>
                  <div className="contact-form__row">
                    <div className="form-group">
                      <label className="form-label">E-mail *</label>
                      <input
                        type="email"
                        className="form-control"
                        required
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder="seu@email.com"
                      />
                    </div>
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
                  </div>
                  <div className="form-group">
                    <label className="form-label">Mensagem *</label>
                    <textarea
                      className="form-control"
                      required
                      rows={5}
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="Conte um pouco sobre o que você está buscando..."
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={sending}>
                    {sending ? (
                      <>
                        <span className="loading-spinner" />
                        Enviando...
                      </>
                    ) : 'Enviar mensagem'}
                  </button>
                  <p className="contact-form__privacy">
                    🔒 Seus dados são tratados com total sigilo e não serão compartilhados.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp floating */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        aria-label="Falar pelo WhatsApp"
      >
        <FaWhatsapp />
        <span>WhatsApp</span>
      </a>
    </main>
  )
}
