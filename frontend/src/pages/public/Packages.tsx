import { Link } from 'react-router-dom'
import { FaWhatsapp, FaCheck } from 'react-icons/fa'
import './Packages.css'

const packages = [
  {
    name: 'Pacote Semente',
    subtitle: 'Para quem está começando',
    sessions: 4,
    duration: '60 min',
    price: 350,
    color: 'sage',
    gradient: 'linear-gradient(135deg, #7a9e7e, #5a7d5e)',
    benefits: [
      'Avaliação inicial completa',
      'Anamnese terapêutica detalhada',
      '4 sessões de 60 minutos',
      'Reiki ou Aromaterapia (à escolha)',
      'Plano terapêutico personalizado',
      'Materiais de apoio por e-mail',
    ],
    description: 'Ideal para quem está dando os primeiros passos na terapia integrativa. Um pacote acolhedor para você se familiarizar com as técnicas e começar sua jornada de bem-estar.',
  },
  {
    name: 'Pacote Florescer',
    subtitle: 'Transformação profunda',
    sessions: 8,
    duration: '60 min',
    price: 680,
    color: 'lilac',
    gradient: 'linear-gradient(135deg, #9b87b5, #7a6592)',
    featured: true,
    benefits: [
      'Avaliação completa e acompanhamento',
      '8 sessões de 60 minutos',
      'Combinação de múltiplas técnicas',
      'Protocolo terapêutico exclusivo',
      'Suporte por WhatsApp entre sessões',
      'Material de apoio exclusivo',
      '1 sessão de emergência inclusa',
    ],
    description: 'O pacote mais procurado! Para quem busca uma transformação real e duradoura. Combinamos diferentes técnicas para alcançar um equilíbrio profundo em todas as dimensões do seu ser.',
  },
  {
    name: 'Pacote Renascer',
    subtitle: 'Programa completo de cura',
    sessions: 16,
    duration: '60-90 min',
    price: 1200,
    color: 'blue',
    gradient: 'linear-gradient(135deg, #87b5c9, #5a8fa8)',
    benefits: [
      'Programa completo de 3 meses',
      '16 sessões de 60-90 minutos',
      'Acesso a todas as técnicas',
      'Protocolo totalmente personalizado',
      'Acompanhamento semanal',
      'Consultas de emergência gratuitas',
      'Relatório mensal de progresso',
      'Grupo de meditação (online)',
    ],
    description: 'O programa mais completo para quem deseja uma transformação profunda e permanente. Um acompanhamento intensivo de 3 meses com acesso a todas as nossas técnicas e suporte contínuo.',
  },
]

export default function Packages() {
  const whatsappBase = 'https://wa.me/5500000000000?text=Olá! Tenho interesse no'

  return (
    <main>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header-title">Pacotes Terapêuticos</h1>
          <p className="page-header-subtitle">
            Invista no seu bem-estar com um pacote desenhado especialmente para sua jornada de cura
          </p>
        </div>
      </div>

      <section className="section packages-section">
        <div className="container">
          <div className="packages-grid">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`package-card${pkg.featured ? ' package-card--featured' : ''}`}
              >
                {pkg.featured && <div className="package-card__badge">⭐ Mais Popular</div>}
                <div className="package-card__header" style={{ background: pkg.gradient }}>
                  <span className="package-card__subtitle">{pkg.subtitle}</span>
                  <h2>{pkg.name}</h2>
                  <div className="package-card__price">
                    <span className="package-card__currency">R$</span>
                    <strong>{pkg.price.toLocaleString('pt-BR')}</strong>
                  </div>
                  <div className="package-card__meta">
                    <span>{pkg.sessions} sessões</span>
                    <span>•</span>
                    <span>{pkg.duration} cada</span>
                  </div>
                </div>

                <div className="package-card__body">
                  <p className="package-card__desc">{pkg.description}</p>

                  <h4>O que está incluído:</h4>
                  <ul className="package-card__benefits">
                    {pkg.benefits.map((benefit, i) => (
                      <li key={i}>
                        <FaCheck className="package-card__check" />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <div className="package-card__actions">
                    <a
                      href={`${whatsappBase} ${pkg.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp"
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      <FaWhatsapp /> Agendar via WhatsApp
                    </a>
                    <Link
                      to="/contato"
                      className="btn btn-secondary"
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      Quero saber mais
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="packages-note">
            <p>
              💡 <strong>Sessões avulsas</strong> também disponíveis. Entre em contato para consultar valores por técnica.
            </p>
            <p>
              🎁 Pacotes podem ser presenteados! Disponibilizamos vale-presente personalizado.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
