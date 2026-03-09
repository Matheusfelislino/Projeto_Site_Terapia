import { useState } from 'react'
import { FaChevronDown, FaChevronUp, FaWhatsapp } from 'react-icons/fa'
import './Techniques.css'

const techniques = [
  {
    emoji: '🌿',
    name: 'Reiki',
    category: 'Energética',
    shortDesc: 'Canalização de energia vital para equilíbrio e cura',
    description: 'O Reiki é uma técnica terapêutica japonesa baseada no princípio de que o terapeuta pode canalizar energia para o paciente por meio do toque, ativando os processos naturais de cura do organismo e restaurando o bem-estar físico e emocional.',
    benefits: ['Reduz o estresse e a ansiedade', 'Promove relaxamento profundo', 'Melhora o sono', 'Fortalece o sistema imunológico', 'Alivia dores físicas', 'Equilibra os chakras'],
    forWhom: 'Indicado para pessoas que sofrem com estresse, ansiedade, insônia, dores crônicas, desequilíbrios emocionais e para quem busca autoconhecimento e desenvolvimento espiritual.',
    duration: '60-90 minutos',
    price: 120,
  },
  {
    emoji: '🌸',
    name: 'Aromaterapia Clínica',
    category: 'Natural',
    shortDesc: 'Uso terapêutico de óleos essenciais naturais',
    description: 'A Aromaterapia Clínica utiliza óleos essenciais puros extraídos de plantas medicinais para promover a saúde física, emocional e mental. Os aromas atuam diretamente no sistema límbico, influenciando emoções, memórias e hormônios.',
    benefits: ['Reduz ansiedade e depressão', 'Melhora o humor e disposição', 'Alivia dores de cabeça', 'Equilibra hormônios', 'Melhora a qualidade do sono', 'Fortalece a imunidade'],
    forWhom: 'Recomendado para quem sofre com desequilíbrios emocionais, estresse, problemas hormonais, dores físicas ou busca um cuidado preventivo natural.',
    duration: '50-70 minutos',
    price: 100,
  },
  {
    emoji: '✋',
    name: 'Reflexologia Podal e Facial',
    category: 'Corporal',
    shortDesc: 'Estimulação de pontos reflexos para cura natural',
    description: 'A Reflexologia é uma terapia que trabalha com a estimulação de pontos específicos nos pés e face que correspondem a órgãos, glândulas e sistemas do corpo. Por meio de pressões precisas, ativa os mecanismos naturais de cura e equilíbrio.',
    benefits: ['Melhora a circulação sanguínea', 'Alivia tensões e dores', 'Equilibra os sistemas do organismo', 'Reduz inchaços', 'Melhora o funcionamento intestinal', 'Promove relaxamento profundo'],
    forWhom: 'Indicado para quem tem problemas circulatórios, tensão muscular, problemas digestivos, enxaqueca, sinusite, ou busca uma sensação geral de bem-estar.',
    duration: '60 minutos',
    price: 110,
  },
  {
    emoji: '🌙',
    name: 'Terapia Floral',
    category: 'Vibracional',
    shortDesc: 'Essências florais para harmonização emocional',
    description: 'A Terapia Floral de Bach utiliza essências preparadas a partir de flores silvestres que atuam nas emoções negativas, transformando-as em estados positivos. É uma terapia completamente natural, sem contraindicações e sem efeitos colaterais.',
    benefits: ['Equilibra estados emocionais', 'Reduz medos e fobias', 'Melhora relacionamentos', 'Aumenta autoestima e confiança', 'Trata traumas emocionais', 'Complementa outros tratamentos'],
    forWhom: 'Para qualquer pessoa que enfrenta desafios emocionais como medo, insegurança, tristeza, irritabilidade, dificuldade de adaptação ou traumas.',
    duration: '50-60 minutos',
    price: 90,
  },
  {
    emoji: '🧘',
    name: 'Meditação Guiada e Mindfulness',
    category: 'Mental',
    shortDesc: 'Atenção plena para paz interior e clareza mental',
    description: 'As práticas de Meditação Guiada e Mindfulness (atenção plena) são técnicas científicas de treinamento mental que ajudam a reduzir o estresse, aumentar o foco e cultivar um estado de bem-estar duradouro. Reconhecidas pela OMS como terapia complementar eficaz.',
    benefits: ['Reduz estresse e ansiedade', 'Melhora o foco e concentração', 'Regula as emoções', 'Melhora a qualidade do sono', 'Aumenta a consciência corporal', 'Desenvolve resiliência emocional'],
    forWhom: 'Ideal para quem sofre com estresse, ansiedade, pensamentos acelerados, dificuldade de concentração, insônia ou busca desenvolvimento pessoal.',
    duration: '45-60 minutos',
    price: 95,
  },
  {
    emoji: '🎶',
    name: 'Musicoterapia Integrativa',
    category: 'Vibracional',
    shortDesc: 'Sons e vibrações como ferramenta de cura',
    description: 'A Musicoterapia Integrativa utiliza sons, músicas e vibrações como instrumentos terapêuticos. Por meio de frequências específicas, trabalha o sistema nervoso, as emoções e a energia vital, promovendo cura, relaxamento e transformação interior.',
    benefits: ['Reduz dor e inflamação', 'Melhora humor e motivação', 'Facilita expressão emocional', 'Estimula memória e cognição', 'Promove relaxamento profundo', 'Harmoniza o sistema nervoso'],
    forWhom: 'Recomendado para pessoas com dor crônica, depressão, problemas cognitivos, dificuldade de expressão emocional ou que simplesmente buscam relaxamento e renovação.',
    duration: '55-75 minutos',
    price: 105,
  },
  {
    emoji: '🌊',
    name: 'Terapia de Regressão',
    category: 'Transpessoal',
    shortDesc: 'Acesso à memória celular para cura de traumas',
    description: 'A Terapia de Regressão é uma abordagem transpessoal que acessa estados alterados de consciência para identificar e curar traumas, padrões repetitivos e bloqueios que têm origem em experiências passadas, promovendo liberação e transformação profunda.',
    benefits: ['Cura traumas profundos', 'Resolve padrões repetitivos', 'Libera medos inexplicáveis', 'Promove autoconhecimento profundo', 'Resolve conflitos internos', 'Expande a consciência'],
    forWhom: 'Indicado para quem tem traumas, medos inexplicáveis, padrões repetitivos, dificuldade de se libertar do passado ou busca autoconhecimento profundo.',
    duration: '90-120 minutos',
    price: 200,
  },
  {
    emoji: '🔮',
    name: 'Constelação Familiar Terapêutica',
    category: 'Sistêmica',
    shortDesc: 'Resolução de padrões familiares e sistêmicos',
    description: 'A Constelação Familiar é uma abordagem terapêutica sistêmica que revela padrões inconscientes herdados do sistema familiar. Por meio de representações, é possível identificar e resolver conflitos, traumas e lealdades invisíveis que afetam sua vida.',
    benefits: ['Resolve conflitos familiares', 'Libera padrões herdados', 'Melhora relacionamentos', 'Traz clareza sobre a vida', 'Cura feridas geracionais', 'Promove paz interior'],
    forWhom: 'Para quem repete padrões em relacionamentos, carrega fardos familiares, tem conflitos com pais ou filhos, ou busca entender e transformar padrões sistêmicos em sua vida.',
    duration: '90-120 minutos',
    price: 220,
  },
]

export default function Techniques() {
  const [expanded, setExpanded] = useState<string | null>(null)

  const toggle = (name: string) => {
    setExpanded(expanded === name ? null : name)
  }

  const whatsappBase = 'https://wa.me/5500000000000?text=Olá! Tenho interesse na técnica:'

  return (
    <main>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header-title">Técnicas Integrativas</h1>
          <p className="page-header-subtitle">
            Conheça todas as técnicas disponíveis e descubra qual é a mais indicada para você
          </p>
        </div>
      </div>

      <section className="section techniques-section">
        <div className="container">
          <div className="techniques-list">
            {techniques.map((tech) => (
              <div
                key={tech.name}
                className={`technique-item${expanded === tech.name ? ' technique-item--open' : ''}`}
              >
                <button
                  className="technique-item__header"
                  onClick={() => toggle(tech.name)}
                  aria-expanded={expanded === tech.name}
                >
                  <span className="technique-item__emoji">{tech.emoji}</span>
                  <div className="technique-item__info">
                    <h3>{tech.name}</h3>
                    <p>{tech.shortDesc}</p>
                  </div>
                  <div className="technique-item__meta">
                    <span className="badge badge-sage">{tech.category}</span>
                    <span className="technique-item__price">R$ {tech.price}</span>
                    <span className="technique-item__price-label">/sessão</span>
                  </div>
                  <span className="technique-item__chevron">
                    {expanded === tech.name ? <FaChevronUp /> : <FaChevronDown />}
                  </span>
                </button>

                {expanded === tech.name && (
                  <div className="technique-item__body">
                    <div className="technique-detail__grid">
                      <div>
                        <h4>Sobre a Técnica</h4>
                        <p>{tech.description}</p>

                        <h4 style={{ marginTop: '20px' }}>Para quem é indicada?</h4>
                        <p>{tech.forWhom}</p>
                      </div>
                      <div>
                        <h4>Benefícios</h4>
                        <ul className="technique-benefits">
                          {tech.benefits.map((b, i) => (
                            <li key={i}>✓ {b}</li>
                          ))}
                        </ul>

                        <div className="technique-detail__info">
                          <div>
                            <strong>Duração</strong>
                            <span>{tech.duration}</span>
                          </div>
                          <div>
                            <strong>Valor por sessão</strong>
                            <span>R$ {tech.price},00</span>
                          </div>
                        </div>

                        <a
                          href={`${whatsappBase} ${tech.name}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-whatsapp"
                          style={{ marginTop: '20px', width: '100%', justifyContent: 'center' }}
                        >
                          <FaWhatsapp /> Agendar {tech.name}
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
