import { FaLeaf, FaHeart, FaLightbulb, FaUsers } from 'react-icons/fa'
import './About.css'

export default function About() {
  return (
    <main>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header-title">Sobre Mim</h1>
          <p className="page-header-subtitle">
            Conheça a história, a missão e a paixão que guiam cada atendimento
          </p>
        </div>
      </div>

      {/* Story */}
      <section className="section about-story">
        <div className="container">
          <div className="about-story__grid">
            <div className="about-story__image">
              <div className="about-story__image-placeholder">
                <span>🌸</span>
                <p>Foto da Terapeuta</p>
              </div>
            </div>
            <div className="about-story__text">
              <span className="about-story__tag">Minha história</span>
              <h2 className="section-title">Uma jornada guiada pelo propósito de cuidar</h2>
              <div className="divider" />
              <p>
                Meu caminho na terapia integrativa começou a partir de uma experiência pessoal profunda.
                Após anos lidando com desequilíbrios emocionais e físicos, encontrei nas terapias naturais
                uma forma de me reconectar com minha essência e recuperar minha saúde de forma integral.
              </p>
              <p>
                Essa transformação foi tão impactante que me motivou a estudar, aprender e, hoje,
                compartilhar esse conhecimento com outras pessoas que buscam o mesmo equilíbrio que
                eu encontrei.
              </p>
              <p>
                Com mais de 8 anos de experiência e formação em diversas técnicas reconhecidas,
                me dedico a oferecer um atendimento humano, ético e profundo — cuidando de cada
                pessoa com toda a atenção e carinho que merece.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Training */}
      <section className="section about-training">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Formação e Certificações</h2>
            <div className="divider centered" />
          </div>
          <div className="about-training__grid">
            {[
              { year: '2015', title: 'Formação em Reiki', level: 'Mestrado Usui/Tibetano', institution: 'Instituto Luz e Cura' },
              { year: '2016', title: 'Aromaterapia Clínica', level: 'Especialização', institution: 'Escola Brasileira de Aromaterapia' },
              { year: '2017', title: 'Reflexologia Podal e Facial', level: 'Certificação Profissional', institution: 'ABRATH' },
              { year: '2018', title: 'Terapia Floral', level: 'Bach Foundation', institution: 'Bach Centre UK' },
              { year: '2019', title: 'Mindfulness e Meditação', level: 'Instrutora Certificada', institution: 'Centro de Mindfulness SP' },
              { year: '2021', title: 'Musicoterapia Integrativa', level: 'Pós-Graduação', institution: 'Universidade Integrada' },
            ].map((item) => (
              <div key={item.year} className="training-card">
                <span className="training-card__year">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <span className="badge badge-sage" style={{ marginBottom: '6px', display: 'inline-block' }}>
                    {item.level}
                  </span>
                  <p>{item.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MVV */}
      <section className="section about-mvv">
        <div className="container">
          <div className="about-mvv__grid">
            <div className="about-mvv__item">
              <div className="about-mvv__icon" style={{ background: 'rgba(122, 158, 126, 0.12)', color: 'var(--color-sage-dark)' }}>
                <FaLeaf />
              </div>
              <h3>Missão</h3>
              <p>
                Promover o equilíbrio integral do ser humano por meio de técnicas terapêuticas
                reconhecidas, oferecendo um atendimento humanizado, ético e transformador que
                respeite a individualidade de cada pessoa.
              </p>
            </div>
            <div className="about-mvv__item">
              <div className="about-mvv__icon" style={{ background: 'rgba(155, 135, 181, 0.12)', color: 'var(--color-lilac-dark)' }}>
                <FaLightbulb />
              </div>
              <h3>Visão</h3>
              <p>
                Ser referência em terapia integrativa, reconhecida pela excelência no cuidado,
                pela transformação genuína na vida dos pacientes e pela contribuição ao avanço
                das práticas integrativas de saúde no Brasil.
              </p>
            </div>
            <div className="about-mvv__item">
              <div className="about-mvv__icon" style={{ background: 'rgba(135, 181, 201, 0.12)', color: 'var(--color-blue-dark)' }}>
                <FaHeart />
              </div>
              <h3>Valores</h3>
              <ul>
                <li><strong>Amor e empatia</strong> em cada atendimento</li>
                <li><strong>Ética e sigilo</strong> absoluto</li>
                <li><strong>Atualização constante</strong> do conhecimento</li>
                <li><strong>Respeito</strong> à individualidade</li>
                <li><strong>Transformação real</strong> e duradoura</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section about-approach">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Minha Abordagem</h2>
            <div className="divider centered" />
            <p className="section-subtitle centered">
              Cada atendimento é único, personalizado e construído com base nas necessidades
              individuais de cada paciente
            </p>
          </div>
          <div className="about-approach__grid">
            {[
              {
                icon: <FaUsers />,
                title: 'Escuta ativa e acolhedora',
                desc: 'Começo cada atendimento com uma escuta cuidadosa, criando um espaço seguro onde você se sente ouvido e compreendido sem julgamentos.'
              },
              {
                icon: <FaLeaf />,
                title: 'Avaliação integrativa',
                desc: 'Analiso os aspectos físicos, emocionais, mentais e energéticos para compreender a pessoa como um todo e traçar o melhor caminho terapêutico.'
              },
              {
                icon: <FaHeart />,
                title: 'Técnicas personalizadas',
                desc: 'Seleciono e combino técnicas específicas para suas necessidades, criando um protocolo único e eficaz para sua jornada de cura.'
              },
              {
                icon: <FaLightbulb />,
                title: 'Acompanhamento contínuo',
                desc: 'Mantenho um acompanhamento próximo entre as sessões, adaptando o plano terapêutico conforme seu progresso e novas necessidades.'
              },
            ].map((item, i) => (
              <div key={i} className="approach-card">
                <div className="approach-card__icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
