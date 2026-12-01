"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Brain,
  Check,
  CircleUserRound,
  Compass,
  ExternalLink,
  HeartHandshake,
  Mail,
  Menu,
  MessageCircle,
  MoveUpRight,
  Quote,
  Sparkles,
  X,
} from "lucide-react";

const whatsappUrl =
  "https://wa.me/5548991854577?text=Ol%C3%A1%2C%20Polyana%21%20Encontrei%20seu%20site%20e%20gostaria%20de%20obter%20mais%20informa%C3%A7%C3%B5es%20sobre%20o%20atendimento%20psicol%C3%B3gico.";
const emailUrl = "mailto:psi.polyanafernandes@gmail.com";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Abordagem", href: "#abordagem" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
];

const approachItems = [
  {
    number: "01",
    title: "Pensamentos",
    description:
      "Compreender interpretações, crenças e padrões de pensamento que influenciam o dia a dia.",
    icon: Brain,
  },
  {
    number: "02",
    title: "Emoções",
    description:
      "Reconhecer e compreender as próprias emoções com mais presença e gentileza.",
    icon: HeartHandshake,
  },
  {
    number: "03",
    title: "Comportamentos",
    description:
      "Desenvolver formas mais conscientes e funcionais de lidar com diferentes situações.",
    icon: Compass,
  },
];

const experiences = [
  {
    label: "Experiência clínica",
    title: "Três meses de experiência clínica",
    description:
      "Atuação clínica em desenvolvimento, com escuta cuidadosa e orientação pela Terapia Cognitivo-Comportamental.",
    accent: "teal",
  },
  {
    label: "Clínica-escola",
    title: "Prática com a abordagem TCC",
    description:
      "Vivências em psicoterapia individual e em grupo no contexto das atividades práticas acadêmicas.",
    accent: "lavender",
  },
  {
    label: "Empresa júnior",
    title: "Experiência em ambiente organizacional",
    description:
      "Estágio realizado durante a formação acadêmica, ampliando a compreensão sobre contextos de trabalho.",
    accent: "green",
  },
  {
    label: "CAPS II",
    title: "Vivência em atenção psicossocial",
    description:
      "Estágio em um serviço de atenção psicossocial, como parte da trajetória prática e formativa.",
    accent: "navy",
  },
];

function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <Image
      src={
        dark
          ? "/images/ID_visual_Polyana_-20.png"
          : "/images/ID_visual_Polyana_-11.png"
      }
      alt="Polyana Fernandes — Psicóloga"
      width={1080}
      height={1080}
      className="brand-image"
      sizes="(max-width: 700px) 145px, (max-width: 980px) 205px, 320px"
      priority={dark}
    />
  );
}

function SectionEyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className={`section-eyebrow ${light ? "section-eyebrow-light" : ""}`}>
      <span className="eyebrow-line" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#inicio"
            className="header-brand"
            aria-label="Voltar ao início"
            onClick={closeMenu}
          >
            <Brand />
          </a>

          <nav
            id="main-navigation"
            className={`desktop-nav ${menuOpen ? "mobile-nav-open" : ""}`}
            aria-label="Navegação principal"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a
              className="header-contact"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              <MessageCircle size={16} strokeWidth={1.8} />
              <span>Fale comigo</span>
            </a>
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <section className="hero-section" id="inicio">
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="hero-grid container">
          <div className="hero-copy">
            <SectionEyebrow>Psicologia com presença</SectionEyebrow>
            <h1>
              Um espaço de acolhimento, escuta e <em>cuidado</em> com você.
            </h1>
            <p className="hero-lead">
              Sou Polyana Fernandes, psicóloga com abordagem em Terapia
              Cognitivo-Comportamental. Meu trabalho é pautado na escuta
              acolhedora e na construção de caminhos para compreender
              pensamentos, emoções e comportamentos.
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                Entre em contato
                <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="#sobre">
                Conheça meu trabalho
                <ArrowDownRight size={17} />
              </a>
            </div>
            <div className="hero-signature">
              <span className="signature-mark" aria-hidden="true">
                PF
              </span>
              <div>
                <strong>Polyana Fernandes da Silva Oliveira</strong>
                <span>
                  Psicóloga <i aria-hidden="true">·</i> CRP-12/31572
                </span>
              </div>
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Identidade visual Polyana Fernandes"
          >
            <div className="visual-backdrop" />
            <div className="visual-ring visual-ring-large" />
            <div className="visual-ring visual-ring-small" />
            <div className="visual-note">
              <Sparkles size={15} />
              <span>um passo de cada vez</span>
            </div>
            <div className="visual-logo-wrap">
              <Brand dark />
            </div>
            <span className="visual-caption">escuta · presença · cuidado</span>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <span /> role para conhecer
        </div>
      </section>

      <section className="intro-strip" aria-label="Princípios do trabalho">
        <div className="container intro-strip-inner">
          <p>Um lugar para olhar para si com mais calma.</p>
          <div className="strip-details">
            <span>Escuta individualizada</span>
            <span className="strip-dot" aria-hidden="true" />
            <span>Abordagem TCC</span>
            <span className="strip-dot" aria-hidden="true" />
            <span>Construção colaborativa</span>
          </div>
        </div>
      </section>

      <section className="about-section section-padding" id="sobre">
        <div className="container about-grid">
          <div className="about-visual">
            <div className="about-frame">
              <div className="about-monogram">PF</div>
              <div className="about-curve about-curve-one" />
              <div className="about-curve about-curve-two" />
            </div>
            <div className="about-stamp">
              <CircleUserRound size={17} />
              <span>
                presença
                <br />e escuta
              </span>
            </div>
          </div>
          <div className="about-copy">
            <SectionEyebrow>Sobre a profissional</SectionEyebrow>
            <h2>
              Prazer, sou <em>Polyana.</em>
            </h2>
            <div className="about-text">
              <p>
                Sou Polyana Fernandes da Silva Oliveira, psicóloga registrada no
                Conselho Regional de Psicologia sob o número CRP-12/31572.
              </p>
              <p>
                Minha atuação é orientada pela Terapia Cognitivo-Comportamental
                (TCC), abordagem que busca compreender a relação entre
                pensamentos, emoções e comportamentos.
              </p>
              <p>
                Minha trajetória inclui experiência clínica e atividades
                práticas desenvolvidas durante a formação acadêmica, com
                vivências em clínica-escola, psicoterapia individual e em grupo,
                empresa júnior e estágio no CAPS II.
              </p>
            </div>
            <div className="credential-row">
              <div>
                <strong>CRP-12/31572</strong>
                <span>Registro profissional</span>
              </div>
              <div>
                <strong>TCC</strong>
                <span>Abordagem psicológica</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="approach-section section-padding" id="abordagem">
        <div className="container">
          <div className="section-heading approach-heading">
            <div>
              <SectionEyebrow>Abordagem psicológica</SectionEyebrow>
              <h2>
                Entender para <em>transformar.</em>
              </h2>
            </div>
            <p>
              A Terapia Cognitivo-Comportamental trabalha a relação entre
              pensamentos, emoções e comportamentos. O processo é construído de
              forma colaborativa, considerando a história e as necessidades de
              cada pessoa.
            </p>
          </div>
          <div className="approach-intro">
            <Quote size={22} />
            <span>
              Um processo feito de pequenos entendimentos, no seu ritmo.
            </span>
          </div>
          <div className="approach-grid">
            {approachItems.map((item) => {
              const Icon = item.icon;
              return (
                <article className="approach-card" key={item.number}>
                  <div className="card-topline">
                    <span>{item.number}</span>
                    <Icon size={25} strokeWidth={1.4} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="card-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="experience-section section-padding" id="experiencia">
        <div className="container">
          <div className="section-heading experience-heading">
            <div>
              <SectionEyebrow>Trajetória formativa</SectionEyebrow>
              <h2>
                Minha trajetória e <em>experiências.</em>
              </h2>
            </div>
            <p>
              Vivências clínicas e acadêmicas que fazem parte da construção do
              meu olhar profissional, com responsabilidade e respeito a cada
              contexto.
            </p>
          </div>
          <div className="experience-list">
            {experiences.map((experience, index) => (
              <article
                className={`experience-item experience-${experience.accent}`}
                key={experience.label}
              >
                <div className="experience-index">
                  <span>0{index + 1}</span>
                  <div />
                </div>
                <div className="experience-label">{experience.label}</div>
                <div className="experience-content">
                  <h3>{experience.title}</h3>
                  <p>{experience.description}</p>
                </div>
                <Check
                  className="experience-check"
                  size={17}
                  strokeWidth={1.8}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-cta" id="contato">
        <div className="cta-outline cta-outline-one" aria-hidden="true" />
        <div className="cta-outline cta-outline-two" aria-hidden="true" />
        <div className="container cta-inner">
          <div className="cta-copy">
            <SectionEyebrow light>Primeiro contato</SectionEyebrow>
            <h2>Vamos conversar?</h2>
            <p>
              Se você deseja conhecer melhor meu trabalho ou esclarecer dúvidas
              sobre o acompanhamento psicológico, entre em contato.
            </p>
          </div>
          <a
            className="button button-light"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            Conversar pelo WhatsApp
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <section className="contact-section section-padding">
        <div className="container contact-grid">
          <div className="contact-heading">
            <SectionEyebrow>Canais de contato</SectionEyebrow>
            <h2>
              Estou por aqui para <em>te ouvir.</em>
            </h2>
            <p>
              Escolha o canal que for mais confortável para você. A primeira
              conversa pode ser um espaço para tirar dúvidas e conhecer melhor o
              acompanhamento.
            </p>
          </div>
          <div className="contact-links">
            <a
              className="contact-link"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-icon">
                <MessageCircle size={21} strokeWidth={1.5} />
              </span>
              <span className="contact-link-copy">
                <small>WhatsApp</small>
                <strong>(48) 99185-4577</strong>
              </span>
              <ExternalLink size={17} />
            </a>
            <a className="contact-link" href={emailUrl}>
              <span className="contact-icon">
                <Mail size={21} strokeWidth={1.5} />
              </span>
              <span className="contact-link-copy">
                <small>E-mail</small>
                <strong>psi.polyanafernandes@gmail.com</strong>
              </span>
              <ExternalLink size={17} />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-top">
          <div className="footer-brand-wrap">
            <div className="footer-brand">
              <Brand dark />
            </div>
            <p>
              Polyana Fernandes da Silva Oliveira
              <br />
              Psicóloga <span>·</span> CRP-12/31572
            </p>
          </div>
          <div className="footer-nav-wrap">
            <span className="footer-label">Navegação</span>
            <nav aria-label="Navegação do rodapé">
              {navigation.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="footer-contact-wrap">
            <span className="footer-label">Contato</span>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              (48) 99185-4577 <MoveUpRight size={13} />
            </a>
            <a href={emailUrl}>
              psi.polyanafernandes@gmail.com <MoveUpRight size={13} />
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>
            Este site tem caráter informativo e não substitui o acompanhamento
            psicológico.
          </p>
          <span>© {new Date().getFullYear()} Polyana Fernandes</span>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Conversar pelo WhatsApp"
      >
        <MessageCircle size={23} strokeWidth={1.8} />
        <span>Fale comigo</span>
      </a>
    </main>
  );
}
