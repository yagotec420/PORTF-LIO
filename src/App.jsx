import { useEffect, useRef, useState } from 'react'
import './App.css'

const NAV_ITEMS = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'stack', label: 'Stack' },
  { id: 'jornada', label: 'Jornada' },
  { id: 'contato', label: 'Contato' },
]

const SECTION_IDS = ['inicio', ...NAV_ITEMS.map((item) => item.id)]

const STACK = [
  { title: 'Linguagens', items: 'Python · JavaScript · SQL' },
  { title: 'Dados', items: 'PostgreSQL · PostGIS' },
  { title: 'Backend', items: 'Node.js · REST API' },
  { title: 'Ferramentas', items: 'Git · Docker · VS Code' },
]

const TECH = ['Node.js', 'TypeScript', 'PostgreSQL', 'PostGIS', 'Docker']

const JOURNEY = [
  'Começando a explorar programação e dados.',
  'Aprendendo através de projetos reais.',
  'Construindo o Migration Flow Observatory.',
  'Descobrindo o que vem depois.',
]

function SectionHead({ label, title }) {
  return (
    <header className="section-head">
      <p className="section-label">{label}</p>
      <h2>{title}</h2>
    </header>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const contactRef = useRef(null)
  const turbulenceRef = useRef(null)

  // Destaca no menu a seção que está na tela
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean,
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // Fecha o menu mobile com Esc
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Anima suavemente as ondas quando a seção de contato aparece na tela
  useEffect(() => {
    let animationId
    let isVisible = false
    let phase = 0

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
      },
      { threshold: 0.1 },
    )

    if (contactRef.current) {
      observer.observe(contactRef.current)
    }

    const animateWaves = () => {
      if (isVisible && turbulenceRef.current) {
        phase += 0.015
        const freqX = 0.012 + Math.sin(phase) * 0.003
        const freqY = 0.06 + Math.cos(phase) * 0.01
        turbulenceRef.current.setAttribute('baseFrequency', `${freqX} ${freqY}`)
      }
      animationId = requestAnimationFrame(animateWaves)
    }

    animateWaves()

    return () => {
      observer.disconnect()
      cancelAnimationFrame(animationId)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>

      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#inicio" className="logo" onClick={closeMenu}>
            YAGO GUILHERME
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            id="menu-principal"
            className={`nav-links${menuOpen ? ' is-open' : ''}`}
            aria-label="Navegação principal"
          >
            {NAV_ITEMS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

            <main id="conteudo">
        {/* INÍCIO */}
        <section
          id="inicio"
          className="hero"
          style={{
            position: 'relative',
            overflow: 'hidden',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* IMAGEM DE FUNDO DO AMANHECER */}
          <img
            src="/inicio.jpg"
            alt="Amanhecer na praia com píer e mar"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center center',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          />

          {/* CONTEÚDO ALINHADO À ESQUERDA PARA DEIXAR O PERSONAGEM LIVRE */}
          <div
            className="container hero-content"
            style={{
              position: 'relative',
              zIndex: 1,
              textAlign: 'left',
              margin: '0 auto',
            }}
          >
            <div
              style={{
                maxWidth: '580px',
                padding: '28px 32px',
                borderRadius: '20px',
                backgroundColor: 'rgba(255, 252, 245, 0.55)',
                backdropFilter: 'blur(6px)',
              }}
            >
              <p className="eyebrow">DATA • TECNOLOGIA • RESOLUÇÃO</p>

              <h1>
                Transformando
                <br />
                perguntas em projetos.
              </h1>

              <p className="hero-description">
                Explorando dados, tecnologia e ideias através de projetos reais.
              </p>

              <div
                className="hero-buttons"
                style={{ justifyContent: 'flex-start' }}
              >
                <a href="#projetos" className="btn btn-primary">
                  Ver projetos ↓
                </a>
                <a href="#sobre" className="btn btn-outline">
                  Sobre mim
                </a>
              </div>
            </div>
          </div>
        </section>


               {/* SOBRE */}
        <section
          id="sobre"
          className="section section-sand"
          style={{
            position: 'relative',
            overflow: 'hidden',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* IMAGEM DE FUNDO */}
          <img
            src="/sobre.png"
            alt="Ilustração estudando e analisando dados"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center center',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          />

          {/* SEU CONTEÚDO ORIGINAL ALINHADO À ESQUERDA */}
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div
              style={{
                maxWidth: '520px',
                padding: '28px',
                borderRadius: '16px',
                backgroundColor: 'rgba(255, 252, 245, 0.72)',
                backdropFilter: 'blur(6px)',
              }}
            >
              <SectionHead
                label="01 / SOBRE"
                title="Curiosidade antes do código."
              />

              <p className="section-text">
                Minha jornada em tecnologia começou pela curiosidade de entender
                como as coisas funcionam. Hoje estou construindo minha base em
                programação e dados, transformando aquilo que aprendo em
                projetos e experimentando diferentes formas de resolver
                problemas.
              </p>
            </div>
          </div>
        </section>

        {/* PROJETOS */}
        <section
          id="projetos"
          className="section section-dark"
          style={{
            position: 'relative',
            overflow: 'hidden',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* IMAGEM DE FUNDO */}
          <img
            src="/projetos.png"
            alt="Ilustração programando à noite na praia"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center center',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          />

          {/* CONTEÚDO ALINHADO À ESQUERDA PARA NÃO COBRIR O PERSONAGEM */}
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ maxWidth: '560px' }}>
              <SectionHead
                label="02 / PROJETOS"
                title="O que estou construindo."
              />

              <article
                className="project-card"
                style={{
                  backgroundColor: 'rgba(13, 33, 55, 0.82)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                }}
              >
                <span className="project-number">01</span>

                <h3>Migration Flow Observatory</h3>

                <p className="project-question">
                  Para onde vão as pessoas que precisam deixar suas casas para
                  escapar de uma guerra?
                </p>

                <p className="project-text">
                  Uma aplicação interativa para visualizar e explorar fluxos
                  migratórios, rotas e indicadores através de mapas geoespaciais
                  e análise de dados.
                </p>

                <ul className="tech-list" aria-label="Tecnologias usadas">
                  {TECH.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <a
                  href="https://github.com/yagotec420/Migration-Flow-Observatory"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-accent"
                >
                  Explorar projeto ↗
                </a>
              </article>
            </div>
          </div>
        </section>


        {/* STACK */}
        <section
          id="stack"
          className="section section-pale"
          style={{
            position: 'relative',
            overflow: 'hidden',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* IMAGEM DE FUNDO */}
          <img
            src="/stack.webp"
            alt="Píer ao pôr do sol no mar"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center center',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          />

          {/* CONTEÚDO POR CIMA DA IMAGEM */}
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ color: '#f8fafc' }}>
              <SectionHead
                label="03 / STACK"
                title="Ferramentas que estou explorando."
              />
            </div>

            <div className="stack-grid">
              {STACK.map(({ title, items }) => (
                <div
                  className="stack-card"
                  key={title}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.88)',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  <h3>{title}</h3>
                  <p>{items}</p>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* JORNADA */}
        <section
          id="jornada"
          className="section section-sand"
          style={{
            position: 'relative',
            overflow: 'hidden',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* IMAGEM DE FUNDO */}
          <img
            src="/jornada.jpg"
            alt="Barco navegando em direção ao sol nascendo no horizonte"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center center',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          />

          {/* CONTEÚDO ALINHADO À ESQUERDA PARA DEIXAR O BARCO E O SOL VISÍVEIS */}
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div
              style={{
                maxWidth: '480px',
                padding: '28px 32px',
                borderRadius: '16px',
                backgroundColor: 'rgba(255, 252, 245, 0.72)',
                backdropFilter: 'blur(6px)',
              }}
            >
              <SectionHead
                label="04 / JORNADA"
                title="Um projeto de cada vez."
              />

              <ol className="journey">
                {JOURNEY.map((step, index) => (
                  <li key={step}>
                    {index === 0 && <span className="journey-year">2026</span>}
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>


        {/* CONTATO */}
        <section
          ref={contactRef}
          id="contato"
          className="section section-contact"
          style={{
            position: 'relative',
            overflow: 'hidden',
            minHeight: '720px',
            height: '88vh',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* FILTRO INVISÍVEL PARA ONDULAÇÃO DA ÁGUA */}
          <svg style={{ position: 'absolute', width: 0, height: 0 }}>
            <defs>
              <filter id="efeito-ondas">
                <feTurbulence
                  ref={turbulenceRef}
                  type="fractalNoise"
                  baseFrequency="0.008 0.08"
                  numOctaves="2"
                  seed="2"
                />
                <feDisplacementMap in="SourceGraphic" scale="5" />
              </filter>
            </defs>
          </svg>

          {/* CAMADA 1: IMAGEM BASE (enquadrando cabeça e céu sem cortar) */}
          <img
            src="/contato.png"
            alt="Ilustração na praia"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 25%',
              zIndex: 0,
              pointerEvents: 'none',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 18%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 18%)',
            }}
          />

          {/* CAMADA 2: FAIXA DO MAR COM MOVIMENTO DE ONDAS */}
          <img
            src="/praia.png"
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 25%',
              zIndex: 0,
              pointerEvents: 'none',
              filter: 'url(#efeito-ondas)',
              clipPath:
                'polygon(0% 51%, 52% 51%, 52% 58%, 43% 65%, 43% 73%, 0% 73%)',
            }}
          />

          {/* CONTEÚDO ALINHADO À ESQUERDA PARA NÃO BATER NO PERSONAGEM */}
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div
              style={{
                maxWidth: '520px',
                padding: '28px',
                borderRadius: '16px',
                backgroundColor: 'rgba(255, 255, 255, 0.55)',
                backdropFilter: 'blur(6px)',
              }}
            >
              <SectionHead
                label="05 / CONTATO"
                title="Vamos fazer alguma coisa?"
              />

              <p className="section-text">
                Sempre aberto a aprender, colaborar e construir coisas
                interessantes.
              </p>

              <div className="contact-links">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  LinkedIn ↗
                </a>

                <a
                  href="mailto:yagoguilherme0420@gmail.com"
                  className="btn btn-primary"
                >
                  E-mail ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>Algumas ideias começam quando paramos para observar.</p>
          <span>☀️ Made with curiosity.</span>
        </div>
      </footer>
    </>
  )
}

export default App