import { Link } from 'react-router-dom'
import { FaLeaf, FaInstagram, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import './Footer.css'

export default function Footer() {
  const whatsappNumber = '5500000000000'
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Olá! Gostaria de agendar uma sessão.`

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="footer__logo">
            <FaLeaf />
            <span>Terapia Integrativa</span>
          </div>
          <p className="footer__tagline">
            Cuidando do seu equilíbrio físico, emocional e energético com amor e dedicação.
          </p>
          <div className="footer__social">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
            <a href="mailto:contato@terapiaintegrativa.com.br" aria-label="E-mail">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="footer__links">
          <h4>Links Rápidos</h4>
          <ul>
            <li><Link to="/">Início</Link></li>
            <li><Link to="/sobre">Sobre a Terapeuta</Link></li>
            <li><Link to="/terapia-integrativa">O que é Terapia Integrativa</Link></li>
            <li><Link to="/tecnicas">Técnicas Integrativas</Link></li>
            <li><Link to="/pacotes">Pacotes Terapêuticos</Link></li>
            <li><Link to="/contato">Contato</Link></li>
          </ul>
        </div>

        <div className="footer__contact">
          <h4>Contato</h4>
          <ul>
            <li>
              <FaMapMarkerAlt />
              <span>Atendimento presencial e online</span>
            </li>
            <li>
              <FaClock />
              <span>Seg–Sex: 8h às 18h | Sáb: 8h às 12h</span>
            </li>
            <li>
              <FaWhatsapp />
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                (00) 00000-0000
              </a>
            </li>
            <li>
              <FaEnvelope />
              <a href="mailto:contato@terapiaintegrativa.com.br">
                contato@terapiaintegrativa.com.br
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>
            © {new Date().getFullYear()} Terapia Integrativa. Todos os direitos reservados.
          </p>
          <p>
            <Link to="/admin/login">Área da Terapeuta</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
