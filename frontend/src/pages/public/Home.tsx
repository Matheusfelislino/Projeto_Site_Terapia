import { Link } from 'react-router-dom'
import { FaLeaf, FaHeart, FaStar, FaArrowRight, FaWhatsapp, FaCalendarAlt } from 'react-icons/fa'
import './Home.css'

const techniques = [
  { icon: '🌿', name: 'Reiki', desc: 'Harmonização da energia vital para equilíbrio físico e emocional' },
  { icon: '🧘', name: 'Meditação Guiada', desc: 'Técnicas de relaxamento e atenção plena para reduzir o estresse' },
  { icon: '🌸', name: 'Aromaterapia', desc: 'Uso terapêutico de óleos essenciais para bem-estar integral' },
  { icon: '✋', name: 'Reflexologia', desc: 'Estimulação de pontos específicos para promover a cura natural' },
  { icon: '🌙', name: 'Terapia Floral', desc: 'Essências florais para harmonização das emoções' },
  { icon: '🎶', name: 'Musicoterapia', desc: 'Sons e vibrações como ferramenta terapêutica e transformadora' },
]

const testimonials = [
  {
    name: 'Ana Paula S.',
    text: 'A terapia integrativa transformou minha vida. Me sinto muito mais equilibrada e tranquila para enfrentar os desafios do dia a dia.',
    stars: 5
  },
  {
    name: 'Roberto M.',
    text: 'Após anos lidando com ansiedade, encontrei aqui um espaço acolhedor e técnicas que realmente me ajudaram a encontrar paz interior.',
    stars: 5
  },
  {
    name: 'Carla F.',
    text: 'Profissionalismo e cuidado em cada detalhe. Recomendo a todos que buscam uma vida mais saudável e equilibrada.',
    stars: 5
  },
]

export default function Home() {
  const whatsappUrl = `https://wa.me/5500000000000?text=Olá! Gostaria de agendar uma sessão.`

  return (
    <main className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg-circle hero__bg-circle--1" />
        <div className="hero__bg-circle hero__bg-circle--2" />
        <div className="container hero__content">
          <div className="hero__text">
            <span className="hero__tag">
              <FaLeaf /> Terapia Integrativa
            </span>
            <h1 className="hero__title">
              Cuide do seu<br />
              <em>equilíbrio interior</em><br />
              com amor e ciência
            </h1>
            <p className="hero__desc">
              Um espaço seguro e acolhedor para restaurar o equilíbrio entre corpo, mente e espírito.
              Técnicas integrativas para uma vida mais plena e saudável.
            </p>
            <div className="hero__actions">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                <FaWhatsapp /> Agende sua Sessão
              </a>
              <Link to="/sobre" className="btn btn-secondary btn-lg">
                Conheça o Trabalho
              </Link>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__image-wrapper">
              <div className="hero__ornament" />
              <div className="hero__image-placeholder">
                <span className="hero__emoji">🌿</span>
                <p>Terapia com<br />propósito</p>
              </div>
            </div>
            <div className="hero__stats">
              <div className="hero__stat">
                <strong>500+</strong>
                <span>Sessões realizadas</span>
              </div>
              <div className="hero__stat">
                <strong>8+</strong>
                <span>Anos de experiência</span>
              </div>
              <div className="hero__stat">
                <strong>100%</strong>
                <span>Dedicação e cuidado</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRESENTATION */}
      <section className="section home-about">
        <div className="container">
          <div className="home-about__grid">
            <div>
              <h2 className="section-title">Bem-vindo(a) ao seu espaço de cura</h2>
              <div className="divider" />
              <p className="home-about__text">
                Sou terapeuta integrativa há mais de 8 anos, apaixonada por acompanhar cada pessoa em sua jornada
                de autoconhecimento e cura. Acredito que o ser humano possui uma capacidade incrível de se restaurar
                quando recebe o suporte certo.
              </p>
              <p className="home-about__text">
                Utilizando técnicas reconhecidas pela OMS e integradas à medicina convencional, ofereço um
                atendimento humanizado, individualizado e profundo — cuidando de você de forma integral.
              </p>
              <Link to="/sobre" className="btn btn-secondary" style={{ marginTop: '24px' }}>
                Saiba mais sobre mim <FaArrowRight />
              </Link>
            </div>
            <div className="home-about__values">
              <div className="home-about__value">
                <FaHeart className="home-about__value-icon" style={{ color: 'var(--color-lilac)' }} />
                <h3>Cuidado Humanizado</h3>
                <p>Cada pessoa é única. Ofereço um atendimento personalizado que respeita sua história e necessidades.</p>
              </div>
              <div className="home-about__value">
                <FaLeaf className="home-about__value-icon" style={{ color: 'var(--color-sage)' }} />
                <h3>Abordagem Integrativa</h3>
                <p>Corpo, mente e espírito em harmonia. Trabalhamos todos os aspectos do seu ser.</p>
              </div>
              <div className="home-about__value">
                <FaStar className="home-about__value-icon" style={{ color: 'var(--color-blue)' }} />
                <h3>Resultados Duradouros</h3>
                <p>Técnicas comprovadas para promover transformações reais e permanentes em sua vida.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNIQUES PREVIEW */}
      <section className="section home-techniques">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Técnicas Terapêuticas</h2>
            <div className="divider centered" />
            <p className="section-subtitle centered">
              Uma seleção de técnicas integrativas cuidadosamente escolhidas para seu bem-estar e equilíbrio
            </p>
          </div>
          <div className="home-techniques__grid">
            {techniques.map((t) => (
              <div key={t.name} className="home-technique-card">
                <span className="home-technique-card__emoji">{t.icon}</span>
                <h3>{t.name}</h3>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '40px' }}>
            <Link to="/tecnicas" className="btn btn-secondary">
              Ver todas as técnicas <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* PACKAGES PREVIEW */}
      <section className="section home-packages">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Pacotes Terapêuticos</h2>
            <div className="divider centered" />
            <p className="section-subtitle centered">
              Invista no seu bem-estar com nossos pacotes especialmente desenhados para sua jornada de cura
            </p>
          </div>
          <div className="home-packages__grid">
            <div className="home-package-card">
              <div className="home-package-card__header" style={{ background: 'linear-gradient(135deg, var(--color-sage), var(--color-sage-dark))' }}>
                <span className="home-package-card__tag">Iniciante</span>
                <h3>Pacote Semente</h3>
                <div className="home-package-card__price">
                  <span>R$</span>
                  <strong>350</strong>
                </div>
                <span className="home-package-card__sessions">4 sessões</span>
              </div>
              <div className="home-package-card__body">
                <ul>
                  <li>✓ Avaliação inicial completa</li>
                  <li>✓ 4 sessões de 60 minutos</li>
                  <li>✓ Reiki ou Aromaterapia</li>
                  <li>✓ Plano personalizado</li>
                </ul>
                <Link to="/pacotes" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Quero saber mais
                </Link>
              </div>
            </div>

            <div className="home-package-card home-package-card--featured">
              <div className="home-package-card__badge">Mais Popular</div>
              <div className="home-package-card__header" style={{ background: 'linear-gradient(135deg, var(--color-lilac), var(--color-lilac-dark))' }}>
                <span className="home-package-card__tag">Transformação</span>
                <h3>Pacote Florescer</h3>
                <div className="home-package-card__price">
                  <span>R$</span>
                  <strong>680</strong>
                </div>
                <span className="home-package-card__sessions">8 sessões</span>
              </div>
              <div className="home-package-card__body">
                <ul>
                  <li>✓ Avaliação completa e acompanhamento</li>
                  <li>✓ 8 sessões de 60 minutos</li>
                  <li>✓ Combinação de técnicas</li>
                  <li>✓ Suporte entre sessões</li>
                  <li>✓ Material de apoio exclusivo</li>
                </ul>
                <Link to="/pacotes" className="btn btn-lilac" style={{ width: '100%', justifyContent: 'center' }}>
                  Quero saber mais
                </Link>
              </div>
            </div>

            <div className="home-package-card">
              <div className="home-package-card__header" style={{ background: 'linear-gradient(135deg, var(--color-blue), var(--color-blue-dark))' }}>
                <span className="home-package-card__tag">Completo</span>
                <h3>Pacote Renascer</h3>
                <div className="home-package-card__price">
                  <span>R$</span>
                  <strong>1.200</strong>
                </div>
                <span className="home-package-card__sessions">16 sessões</span>
              </div>
              <div className="home-package-card__body">
                <ul>
                  <li>✓ Programa completo de transformação</li>
                  <li>✓ 16 sessões de 60-90 minutos</li>
                  <li>✓ Todas as técnicas disponíveis</li>
                  <li>✓ Acompanhamento mensal</li>
                  <li>✓ Consultas de emergência gratuitas</li>
                </ul>
                <Link to="/pacotes" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Quero saber mais
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section home-testimonials">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Histórias que inspiram</h2>
            <div className="divider centered" />
            <p className="section-subtitle centered">
              Veja o que nossos pacientes dizem sobre a experiência transformadora
            </p>
          </div>
          <div className="home-testimonials__grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-card__stars">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <FaStar key={j} style={{ color: '#ffc107', fontSize: '0.9rem' }} />
                  ))}
                </div>
                <p className="testimonial-card__text">"{t.text}"</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">
                    {t.name.charAt(0)}
                  </div>
                  <span>{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <div className="container">
          <div className="home-cta__content">
            <FaCalendarAlt className="home-cta__icon" />
            <h2>Pronto(a) para começar sua jornada de cura?</h2>
            <p>
              Entre em contato agora mesmo. A primeira conversa é gratuita e sem compromisso.
            </p>
            <div className="home-cta__actions">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">
                <FaWhatsapp /> Falar no WhatsApp
              </a>
              <Link to="/contato" className="btn btn-secondary btn-lg">
                Outras formas de contato
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
