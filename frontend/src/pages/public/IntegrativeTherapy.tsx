import { FaLeaf, FaHeart, FaBolt, FaBrain, FaCheckCircle } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import './IntegrativeTherapy.css'

export default function IntegrativeTherapy() {
  return (
    <main>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header-title">O que é Terapia Integrativa?</h1>
          <p className="page-header-subtitle">
            Compreenda esta poderosa abordagem de saúde que une ciência, natureza e espiritualidade
          </p>
        </div>
      </div>

      {/* Definition */}
      <section className="section it-definition">
        <div className="container">
          <div className="it-definition__grid">
            <div>
              <h2 className="section-title">Uma visão completa do ser humano</h2>
              <div className="divider" />
              <p>
                A <strong>Terapia Integrativa</strong> é uma abordagem holística da saúde que reconhece
                a inseparabilidade do corpo, da mente e do espírito. Em vez de tratar sintomas isolados,
                ela busca compreender e equilibrar o ser humano em sua totalidade.
              </p>
              <p style={{ marginTop: '16px' }}>
                Reconhecida pela <strong>Organização Mundial da Saúde (OMS)</strong> como Prática
                Integrativa e Complementar em Saúde (PICS), a terapia integrativa combina saberes
                tradicionais milenares com pesquisas científicas contemporâneas.
              </p>
              <p style={{ marginTop: '16px' }}>
                Diferente da medicina convencional, que frequentemente foca no alívio de sintomas,
                a terapia integrativa busca identificar e tratar as <strong>causas raízes</strong> dos
                desequilíbrios — sejam elas físicas, emocionais, energéticas ou espirituais.
              </p>
            </div>
            <div className="it-definition__visual">
              <div className="it-circle-diagram">
                <div className="it-circle-center">
                  <FaLeaf />
                  <span>Ser Integral</span>
                </div>
                <div className="it-circle-item it-circle-item--1">
                  <FaHeart />
                  <span>Corpo</span>
                </div>
                <div className="it-circle-item it-circle-item--2">
                  <FaBrain />
                  <span>Mente</span>
                </div>
                <div className="it-circle-item it-circle-item--3">
                  <FaBolt />
                  <span>Energia</span>
                </div>
                <div className="it-circle-item it-circle-item--4">
                  <FaLeaf />
                  <span>Espírito</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section it-benefits">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Benefícios Comprovados</h2>
            <div className="divider centered" />
          </div>
          <div className="it-benefits__grid">
            <div className="it-benefit-category">
              <div className="it-benefit-category__header" style={{ background: 'rgba(122, 158, 126, 0.1)', color: 'var(--color-sage-dark)' }}>
                <FaHeart />
                <h3>Físicos</h3>
              </div>
              <ul>
                {['Alívio de dores crônicas', 'Fortalecimento do sistema imunológico', 'Melhora da qualidade do sono', 'Regulação do sistema nervoso', 'Redução de inflamações', 'Melhora da circulação'].map(b => (
                  <li key={b}><FaCheckCircle /> {b}</li>
                ))}
              </ul>
            </div>

            <div className="it-benefit-category">
              <div className="it-benefit-category__header" style={{ background: 'rgba(155, 135, 181, 0.1)', color: 'var(--color-lilac-dark)' }}>
                <FaBrain />
                <h3>Emocionais e Mentais</h3>
              </div>
              <ul>
                {['Redução da ansiedade e estresse', 'Tratamento da depressão leve/moderada', 'Melhora da autoestima', 'Superação de traumas', 'Desenvolvimento emocional', 'Clareza mental e foco'].map(b => (
                  <li key={b}><FaCheckCircle /> {b}</li>
                ))}
              </ul>
            </div>

            <div className="it-benefit-category">
              <div className="it-benefit-category__header" style={{ background: 'rgba(135, 181, 201, 0.1)', color: 'var(--color-blue-dark)' }}>
                <FaBolt />
                <h3>Energéticos e Espirituais</h3>
              </div>
              <ul>
                {['Equilíbrio dos centros energéticos', 'Expansão da consciência', 'Conexão com propósito de vida', 'Desenvolvimento da intuição', 'Paz interior e serenidade', 'Autoconhecimento profundo'].map(b => (
                  <li key={b}><FaCheckCircle /> {b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* For whom */}
      <section className="section it-whom">
        <div className="container">
          <div className="it-whom__grid">
            <div>
              <h2 className="section-title">Para quem é indicada?</h2>
              <div className="divider" />
              <p>
                A Terapia Integrativa é indicada para <strong>qualquer pessoa</strong> que busca saúde,
                equilíbrio e bem-estar, independentemente de idade, condição física ou crença. Ela pode
                ser utilizada de forma preventiva ou como complemento a tratamentos convencionais.
              </p>
              <div className="it-whom__tags">
                {[
                  'Estresse e ansiedade', 'Depressão e tristeza', 'Insônia', 'Dores crônicas',
                  'Problemas emocionais', 'Burnout', 'Relacionamentos difíceis', 'Luto',
                  'Autoconhecimento', 'Crescimento pessoal', 'Prevenção de doenças', 'Bem-estar geral'
                ].map(tag => (
                  <span key={tag} className="badge badge-sage" style={{ fontSize: '0.85rem', padding: '6px 14px' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h2 className="section-title">Como funciona o atendimento?</h2>
              <div className="divider" />
              <div className="it-steps">
                {[
                  { step: '01', title: 'Consulta Inicial', desc: 'Uma conversa acolhedora para conhecer sua história, necessidades e objetivos terapêuticos.' },
                  { step: '02', title: 'Avaliação Integrativa', desc: 'Análise dos aspectos físicos, emocionais, energéticos e espirituais para um diagnóstico completo.' },
                  { step: '03', title: 'Plano Terapêutico', desc: 'Criação de um protocolo personalizado com as técnicas mais adequadas para o seu caso.' },
                  { step: '04', title: 'Sessões e Acompanhamento', desc: 'Realização das sessões com ajustes contínuos baseados no seu progresso e feedbacks.' },
                ].map(item => (
                  <div key={item.step} className="it-step">
                    <span className="it-step__number">{item.step}</span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="it-cta">
        <div className="container text-center">
          <h2>Pronto(a) para começar?</h2>
          <p>Dê o primeiro passo em direção ao equilíbrio e bem-estar que você merece.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contato" className="btn btn-primary btn-lg">Agendar sessão inicial</Link>
            <Link to="/tecnicas" className="btn btn-secondary btn-lg">Ver todas as técnicas</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
