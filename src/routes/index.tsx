import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";
import { TreatmentPanels } from "@/components/treatment-panels";

export const Route = createFileRoute("/")({
  head: () => {
    const title = "NC Odontologia | Clínica odontológica em Cidade Dutra, SP";
    const description = "Clínica odontológica na Cidade Dutra, São Paulo, com atendimento humanizado, tecnologia e tratamentos personalizados.";
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  staticData: { importedDocument: { html: { "className": "\x73croll-smooth", "lang": "pt-BR" }, body: {  } } },
  component: Index,
});

function Index() {
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="min-h-screen bg-background">
        <ImportedHeader />
        <main>
          <ImportedSectionSeuSorrisoMereceUm />
          <ImportedSectionConceitoAtendimento />
          <TreatmentPanels whatsappUrl={WHATSAPP_URL} />
          <ImportedSectionNossosTratamentos />
          <ImportedSectionOCuidadoComeA />
          <ImportedSectionOQueNosTorna />
          <ImportedSectionProfissionaisDedicadosAoSeu />
          <ImportedSectionOQueDizemSobre />
          <section className={"relative overflow-hidden \x62g-lilac-wash py-28 md:py-36"}>
            <div className={"pointer-events-none absolute -top-24 -left-16 size-72 \x62order \x62order-lilac-soft/\x360"} aria-hidden="true" />
            <div className={"pointer-events-none absolute -right-20 bottom-[-6rem] size-96 \x62order \x62order-lilac-soft/\x350"} aria-hidden="true" />
            <div className={"pointer-events-none absolute top-1/2 left-1/2 hidden h-px w-[70%] \x2dtranslate-x-1/\x32 \x62g-lilac-soft/\x360 \x6dd:\x62lock"} aria-hidden="true" />
            <div className="relative mx-auto max-w-[1400px] px-6 text-center md:px-10">
              <div className="reveal" style={{ transitionDelay: "0ms" }} data-visible="true">
                <p className="eyebrow text-lilac">Agendamento</p>
                <h2 className={"mx-auto mt-8 max-w-[24ch] text-[2rem] font-medium leading-[1.12] tracking-tight \x6dd:\x74ext-[\x32.\x39rem]"}>Vamos conversar sobre o seu sorriso?</h2>
                <p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">Nossa equipe está pronta para entender sua necessidade e indicar o tratamento mais adequado para você.</p>
                <a className={"arrow-move mt-12 inline-flex items-center gap-3 rounded-lg \x62g-ink px-8 py-3.5 text-[0.85rem] tracking-[0.01em] text-primary-foreground transition-colors duration-400 \x68over:\x62g-primary"} href="#contato">Agendar minha avaliação<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
                <p className="eyebrow mt-8 text-muted-foreground">Ou ligue para (11) 9 1747-0620 — Seg–Sex: 09h–18h · Sáb: 09h–13h</p>
              </div>
            </div>
          </section>
          <ImportedSectionNossaLocalizaO />
        </main>
        <footer className={"\x62g-offwhite pt-24 pb-10"}>
          <div className="mx-auto max-w-[1400px] px-6 md:px-10">
            <div className="grid gap-14 md:grid-cols-12">
              <div className="md:col-span-5">
                <span className="font-display text-[1.5rem] font-medium tracking-tight text-ink">NC Odontologia</span>
                <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">Naturalidade e confiança na odontologia. CRO-SP 10155.</p>
              </div>
              <div className={"md:col-span-3 \x6dd:\x63ol-start-7"}>
                <p className="eyebrow text-lilac">Navegação</p>
                <ul className={"mt-6 \x73pace-y-3"}>
                  <li>
                    <a className="text-sm text-muted-foreground transition-colors duration-300 hover:text-lilac" href="#clinica">A clínica</a>
                  </li>
                  <li>
                    <a className="text-sm text-muted-foreground transition-colors duration-300 hover:text-lilac" href="#tratamentos">Serviços</a>
                  </li>
                  <li>
                    <a className="text-sm text-muted-foreground transition-colors duration-300 hover:text-lilac" href="#depoimentos">Pacientes</a>
                  </li>
                  <li>
                    <a className="text-sm text-muted-foreground transition-colors duration-300 hover:text-lilac" href="#contato">Localização</a>
                  </li>
                </ul>
              </div>
              <div className="md:col-span-3">
                <p className="eyebrow text-lilac">Contato</p>
                <ul className={"mt-6 \x73pace-y-3 text-sm text-muted-foreground"}>
                  <li>(11) 9 1747-0620</li>
                  <li>ncodontologia99@gmail.com</li>
                  <li>Rua Rubem Souto de Araújo, 40 — Cidade Dutra, São Paulo - SP</li>
                  <li>CEP 04835-080 · Próximo ao Terminal Grajaú</li>
                </ul>
                <ul className={"mt-6 \x73pace-y-1 text-sm text-muted-foreground"}>
                  <li>Segunda a sexta: 09:00 às 18:00</li>
                  <li>Sábado: 09:00 às 13:00</li>
                </ul>
              </div>
            </div>
            <div className={"mt-20 \x62order-t \x62order-border pt-8"}>
              <p className="eyebrow text-muted-foreground">© 2008–2026 NC Odontologia. Todos os direitos reservados.</p>
            </div>
          </div>
        </footer>
      </div>
      <section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
    </>
  );
}

function ImportedHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      requestAnimationFrame(() => openButtonRef.current?.focus());
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    requestAnimationFrame(() => openButtonRef.current?.focus());
  };

  return (
    <header className={"fixed \x69nset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 bg-transparent"} data-import-menu-open={menuOpen ? "true" : "false"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"border-b\",\"border-border/50\",\"bg-background/70\",\"shadow-[0_1px_20px_rgb(0_0_0/0.04)]\",\"backdrop-blur-2xl\"],\"removed\":[\"bg-transparent\"],\"threshold\":648},\"mobile\":{\"added\":[\"border-b\",\"border-border/50\",\"bg-background/70\",\"shadow-[0_1px_20px_rgb(0_0_0/0.04)]\",\"backdrop-blur-2xl\"],\"removed\":[\"bg-transparent\"],\"threshold\":633}}"}>
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 md:px-10">
        <a className="flex items-baseline gap-2 transition-colors duration-500 text-background" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-ink\"],\"removed\":[\"text-background\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-ink\"],\"removed\":[\"text-background\"],\"threshold\":633}}"} href="#inicio">
          <span className="font-display text-[1.35rem] font-medium leading-none tracking-[-0.01em]">NC</span>
          <span className={"eyebrow hidden text-[0.55rem] \x73m:\x62lock \x74ext-background/\x370"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-lilac\"],\"removed\":[\"text-background/70\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-lilac\"],\"removed\":[\"text-background/70\"],\"threshold\":633}}"}>Odontologia</span>
        </a>
        <nav className={"hidden items-center gap-9 \x6cg:\x66lex"}>
          <a className={"relative text-[0.82rem] tracking-[0.01em] transition-colors duration-300 \x74ext-background/\x380 hover:text-background"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-muted-foreground\",\"hover:text-lilac\"],\"removed\":[\"text-background/80\",\"hover:text-background\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-muted-foreground\",\"hover:text-lilac\"],\"removed\":[\"text-background/80\",\"hover:text-background\"],\"threshold\":633}}"} href="#clinica">A clínica</a>
          <a className={"relative text-[0.82rem] tracking-[0.01em] transition-colors duration-300 \x74ext-background/\x380 hover:text-background"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-muted-foreground\",\"hover:text-lilac\"],\"removed\":[\"text-background/80\",\"hover:text-background\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-muted-foreground\",\"hover:text-lilac\"],\"removed\":[\"text-background/80\",\"hover:text-background\"],\"threshold\":633}}"} href="#tratamentos">Serviços</a>
          <a className={"relative text-[0.82rem] tracking-[0.01em] transition-colors duration-300 \x74ext-background/\x380 hover:text-background"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-muted-foreground\",\"hover:text-lilac\"],\"removed\":[\"text-background/80\",\"hover:text-background\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-muted-foreground\",\"hover:text-lilac\"],\"removed\":[\"text-background/80\",\"hover:text-background\"],\"threshold\":633}}"} href="#depoimentos">Pacientes</a>
          <a className={"relative text-[0.82rem] tracking-[0.01em] transition-colors duration-300 \x74ext-background/\x380 hover:text-background"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-muted-foreground\",\"hover:text-lilac\"],\"removed\":[\"text-background/80\",\"hover:text-background\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-muted-foreground\",\"hover:text-lilac\"],\"removed\":[\"text-background/80\",\"hover:text-background\"],\"threshold\":633}}"} href="#contato">Localização</a>
          <a className={"rounded-lg \x62order px-5 py-2.5 text-[0.8rem] tracking-[0.01em] transition-all duration-400 glass-light text-background"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"border-lilac/40\",\"bg-lilac-wash\",\"text-accent-foreground\",\"hover:bg-lilac\",\"hover:text-primary-foreground\"],\"removed\":[\"glass-light\",\"text-background\"],\"threshold\":648},\"mobile\":{\"added\":[\"border-lilac/40\",\"bg-lilac-wash\",\"text-accent-foreground\",\"hover:bg-lilac\",\"hover:text-primary-foreground\"],\"removed\":[\"glass-light\",\"text-background\"],\"threshold\":633}}"} href="#contato">Agendar consulta</a>
        </nav>
        <button ref={openButtonRef} className={"\x6cg:\x68idden transition-colors duration-500 text-background"} aria-label="Abrir menu" aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(true)} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-ink\"],\"removed\":[\"text-background\"],\"threshold\":648},\"mobile\":{\"added\":[\"text-ink\"],\"removed\":[\"text-background\"],\"threshold\":633}}"}>
          <svg className="size-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 5h16" />
            <path d="M4 12h16" />
            <path d="M4 19h16" />
          </svg>
        </button>
      </div>
      <div id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Menu de navegação" aria-hidden={!menuOpen} inert={!menuOpen} className={`fixed inset-0 z-50 \x62g-background/\x395 \x62ackdrop-blur-xl transition-opacity duration-400 \x6cg:\x68idden ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <div className="flex h-20 items-center justify-between px-6">
          <span className="font-display text-[1.35rem] font-medium tracking-tight text-ink">NC Odontologia</span>
          <button ref={closeButtonRef} className="text-ink" aria-label="Fechar menu" onClick={closeMenu}>
            <svg className="size-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <nav className="flex flex-col px-6 pt-6">
          <a onClick={closeMenu} className={"\x62order-b \x62order-border py-5 font-display text-xl font-medium tracking-tight text-ink"} href="#clinica">A clínica</a>
          <a onClick={closeMenu} className={"\x62order-b \x62order-border py-5 font-display text-xl font-medium tracking-tight text-ink"} href="#tratamentos">Serviços</a>
          <a onClick={closeMenu} className={"\x62order-b \x62order-border py-5 font-display text-xl font-medium tracking-tight text-ink"} href="#depoimentos">Pacientes</a>
          <a onClick={closeMenu} className={"\x62order-b \x62order-border py-5 font-display text-xl font-medium tracking-tight text-ink"} href="#contato">Localização</a>
          <a onClick={closeMenu} className={"mt-8 rounded-lg \x62order \x62order-lilac/\x340 \x62g-lilac-wash px-6 py-4 text-center text-[0.85rem] text-accent-foreground"} href="#contato">Agendar consulta</a>
        </nav>
      </div>
    </header>
  );
}

const WHATSAPP_URL =
  "https://wa.me/5585999002521?text=" +
  encodeURIComponent(
    "Olá! Vim pelo site e quero agendar uma avaliação na Clínica Cynthia Chayn. Pode me passar os horários disponíveis?",
  );

function ImportedSectionSeuSorrisoMereceUm() {
  return (
    <section className={"relative min-h-[100svh] overflow-hidden bg-offwhite"} id="inicio">
      <img className="absolute inset-0 h-full w-full object-cover" src="/media/clinica-cynthia-chayn-hero.jpg" alt="Mulher tocando suavemente a própria mandíbula em fundo bege" width="1280" height="720" />
      <video className="absolute inset-0 h-full w-full object-cover" src="/media/clinica-cynthia-chayn-hero.mp4" poster="/media/clinica-cynthia-chayn-hero.jpg" autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
      <div className={"absolute inset-0 bg-ink/35 sm:bg-ink/25"} />
      <div className={"absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/35 sm:from-ink/80 sm:via-ink/30 sm:to-ink/20"} />
      <div className={"absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/30 to-transparent sm:from-ink/60 sm:via-ink/20 sm:to-transparent"} />
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-6 pb-6 sm:pb-24 md:px-10 md:pb-32">
        <div className="max-w-2xl [text-shadow:0_1px_18px_rgba(0,0,0,0.45)]">
          <p className={"eyebrow text-[0.625rem] text-background/80 sm:text-[0.6875rem]"}>Estética facial · Fortaleza</p>
          <h1 className={"mt-7 max-w-[24ch] text-[1.5rem] font-medium leading-[1.12] tracking-[-0.03em] text-background sm:leading-[1.15] sm:text-[2.6rem] md:text-[3.2rem]"}>Rejuvenescimento e saúde da pele, com avaliação individualizada</h1>
          <p className={"mt-7 max-w-lg text-[0.875rem] leading-relaxed text-background/80 sm:text-[0.95rem]"}>
            Estética facial em Fortaleza com foco em melasma, flacidez e qualidade da pele.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-8">
            <a className="arrow-move glass-light inline-flex items-center gap-3 rounded-lg px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-colors duration-400" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Agendar avaliação pelo WhatsApp<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            <a className={"border-b border-background/30 pb-1 text-[0.82rem] tracking-wide text-background/85 transition-colors duration-300 hover:border-background"} href="#tratamentos">Conhecer tratamentos</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionConceitoAtendimento() {
  const topics = [
    {
      number: "01",
      title: "Contorno e sustentação",
      text: "Mudanças estruturais ao longo do tempo podem suavizar a definição natural do rosto e exigir um olhar estratégico.",
    },
    {
      number: "02",
      title: "Proporção e harmonia",
      text: "Cada traço tem um papel no equilíbrio facial; respeitar a anatomia evita excessos e mantém a identidade.",
    },
    {
      number: "03",
      title: "Textura e luminosidade",
      text: "A qualidade da pele influencia diretamente o aspecto de descanso, frescor e vitalidade no dia a dia.",
    },
  ];

  return (
    <section className="bg-background py-28 md:py-20" id="conceito">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 md:grid-cols-12 md:gap-20 md:px-10">
        <div className="reveal md:col-span-6" style={{ transitionDelay: "0ms" }} data-visible="true">
          <div className="relative overflow-hidden rounded-3xl">
            <img className="aspect-[4/3] w-full object-cover transition-transform duration-[1600ms] ease-out hover:scale-[1.02]" src="/media/conceito-atendimento-antes-depois.jpg" alt="Antes e depois de procedimento estético facial em uma mulher, com iluminação suave e acabamento editorial" width="1472" height="1104" loading="lazy" />
            <div className="pointer-events-none absolute inset-0 rounded-3xl border border-background/40" />
          </div>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <div className="reveal" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Conceito de atendimento</p>
            <h2 className="mt-6 text-[1.8rem] font-medium leading-[1.18] tracking-tight md:text-[2.4rem]">O envelhecimento facial não acontece de uma vez só.</h2>
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">Com o passar dos anos, a pele e as estruturas do rosto mudam em ritmos diferentes. Por isso, o foco não é apenas disfarçar um ponto isolado, e sim entender o conjunto para entregar um resultado natural e equilibrado.</p>
          </div>
          <div className="reveal" style={{ transitionDelay: "120ms" }} data-visible="true">
            <ul className="mt-12 grid gap-px border-t border-border">
              {topics.map((topic) => (
                <li key={topic.number} className="flex items-start gap-5 border-b border-border py-5">
                  <span className="eyebrow mt-1 shrink-0 text-lilac">{topic.number}</span>
                  <div>
                    <p className="text-[0.95rem] font-medium text-ink">{topic.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{topic.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a className="arrow-move mt-12 inline-flex items-center gap-3 rounded-lg bg-ink px-8 py-3.5 text-[0.85rem] tracking-[0.01em] text-primary-foreground transition-colors duration-400 hover:bg-primary" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Agendar minha avaliação<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionOCuidadoComeA() {
  return (
    <section className={"\x62g-offwhite py-28 pb-0 md:pb-0 md:py-36"} id="clinica">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 md:grid-cols-12 md:gap-20 md:px-10">
        <div className="reveal md:col-span-6" style={{ transitionDelay: "0ms" }} data-visible="true">
          <div className="relative overflow-hidden">
            <img className={"aspect-[4/5] w-full object-cover transition-transform duration-[1600ms] ease-out \x68over:\x73cale-[\x31.\x302]"} src="/site-assets/57630354b1363c2a.jpg" alt="Dentista conversando com paciente em consultório claro e minimalista" width="1280" height="1600" loading="lazy" />
            <div className={"pointer-events-none absolute inset-0 \x62order \x62order-background/\x340"} />
          </div>
        </div>
        <div className={"md:col-span-5 \x6dd:\x63ol-start-8 md:pt-10"}>
          <div className="reveal" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Sobre a clínica</p>
            <h2 className={"mt-6 text-[1.8rem] font-medium leading-[1.18] tracking-tight \x6dd:\x74ext-[\x32.\x34rem]"}>Cuidado com técnica, escuta e sem pressa.</h2>
            <div className={"mt-8 \x73pace-y-5 text-sm leading-relaxed text-muted-foreground"}>
              <p>Acreditamos que um bom atendimento começa ouvindo com atenção. Cada pessoa chega com uma história, expectativas e objetivos próprios — por isso, cada plano é pensado de forma individualizada.</p>
              <p>Em um ambiente acolhedor e organizado, unimos técnica atualizada, cuidado em cada detalhe e transparência para que você se sinta segura desde a primeira conversa.</p>
            </div>
          </div>
          <div className="reveal" style={{ transitionDelay: "120ms" }} data-visible="true">
            <ul className={"mt-12 grid gap-px \x62order-t \x62order-border"}>
              <li className={"flex items-start gap-3 \x62order-b \x62order-border py-5"}>
                <svg className="mt-0.5 size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span className="text-sm text-muted-foreground">Avaliação individualizada antes de indicar qualquer protocolo</span>
              </li>
              <li className={"flex items-start gap-3 \x62order-b \x62order-border py-5"}>
                <svg className="mt-0.5 size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span className="text-sm text-muted-foreground">Atendimento com hora marcada, sem espera longa</span>
              </li>
              <li className={"flex items-start gap-3 \x62order-b \x62order-border py-5"}>
                <svg className="mt-0.5 size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span className="text-sm text-muted-foreground">Orientações claras de cuidado e acompanhamento</span>
              </li>
              <li className={"flex items-start gap-3 \x62order-b \x62order-border py-5"}>
                <svg className="mt-0.5 size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span className="text-sm text-muted-foreground">Localização prática e fácil acesso</span>
              </li>
            </ul>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <a className="arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-8 py-3.5 text-[0.85rem] tracking-[0.01em] text-primary-foreground transition-colors duration-400 hover:bg-primary" href="#contato">Agendar avaliação<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
              <a className="inline-flex items-center rounded-lg border border-border px-6 py-3 text-[0.82rem] tracking-wide text-ink transition-colors duration-300 hover:border-lilac hover:text-lilac" href="#tratamentos">Conhecer tratamentos</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionOQueNosTorna() {
  return (
    <section className="bg-background py-28 pb-0 md:pb-0 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="reveal md:col-span-6" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">COMO FUNCIONA</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x36rem]"}>Em três passos</h2>
          </div>
          <div className={"reveal md:col-span-5 \x6dd:\x63ol-start-8 md:pt-16"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="text-sm leading-relaxed text-muted-foreground">Do primeiro contato ao pós-atendimento, tudo pensado para ser simples — inclusive pelo celular.</p>
          </div>
        </div>
        <div className={"mt-20 grid \x62order-t \x62order-border md:mt-28 md:grid-cols-3"}>
          <div className={"reveal group relative \x62order-b \x62order-border px-0 py-12 transition-colors duration-500 \x6dd:\x62order-b-0 \x6dd:\x62order-r md:px-10 md:py-14 \x6dd:\x66irst:\x70l-0 \x6dd:\x6cast:\x62order-r-0"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <div className={"absolute top-12 right-0 h-px w-0 \x62g-lilac transition-all duration-700 \x67roup-hover:\x77-10 md:right-10"} />
            <span className={"font-display text-[1.7rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac"}>01</span>
            <h3 className="mt-10 text-xl font-medium tracking-tight">Conversa e avaliação</h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">Você chama no WhatsApp, conta o que procura e agendamos uma avaliação para entender sua pele e seus objetivos.</p>
          </div>
          <div className={"reveal group relative \x62order-b \x62order-border px-0 py-12 transition-colors duration-500 \x6dd:\x62order-b-0 \x6dd:\x62order-r md:px-10 md:py-14 \x6dd:\x66irst:\x70l-0 \x6dd:\x6cast:\x62order-r-0"} style={{ transitionDelay: "110ms" }} data-visible="true">
            <div className={"absolute top-12 right-0 h-px w-0 \x62g-lilac transition-all duration-700 \x67roup-hover:\x77-10 md:right-10"} />
            <span className={"font-display text-[1.7rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac"}>02</span>
            <h3 className="mt-10 text-xl font-medium tracking-tight">Plano sob medida</h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">Montamos um protocolo personalizado, com frequência e cuidados indicados para o seu momento — sem pacotes forçados.</p>
          </div>
          <div className={"reveal group relative \x62order-b \x62order-border px-0 py-12 transition-colors duration-500 \x6dd:\x62order-b-0 \x6dd:\x62order-r md:px-10 md:py-14 \x6dd:\x66irst:\x70l-0 \x6dd:\x6cast:\x62order-r-0"} style={{ transitionDelay: "220ms" }} data-visible="true">
            <div className={"absolute top-12 right-0 h-px w-0 \x62g-lilac transition-all duration-700 \x67roup-hover:\x77-10 md:right-10"} />
            <span className={"font-display text-[1.7rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac"}>03</span>
            <h3 className="mt-10 text-xl font-medium tracking-tight">Sessão e acompanhamento</h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">Você faz o tratamento com hora marcada e recebe orientações para manter o resultado em casa.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionProfissionaisDedicadosAoSeu() {
  return (
    <section className="bg-background py-28 md:py-36 pb-0 md:pb-0" id="profissionais">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Profissionais</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x36rem]"}>Profissionais dedicados ao seu sorriso</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Uma equipe que une técnica de excelência a um cuidado genuinamente humano.</p>
        </div>
        <div className="mt-20 grid gap-px bg-border md:grid-cols-2">
          <div className={"reveal group bg-background p-6 transition-colors duration-500 \x68over:\x62g-offwhite md:p-8"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <div className="overflow-hidden">
              <img className={"aspect-[4/5] w-full object-cover \x67rayscale-[\x315%] transition-all duration-[1200ms] ease-out \x67roup-hover:\x67rayscale-0 \x67roup-hover:\x73cale-[\x31.\x302]"} src="/site-assets/3d33d1ef4eb8f7d6.jpg" alt="Retrato de Dr. Ygor" width="900" height="1100" loading="lazy" />
            </div>
            <p className="mt-8 eyebrow text-lilac">Cirurgião-dentista</p>
            <h3 className="mt-3 text-xl font-medium tracking-tight">Dr. Ygor</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Atendimento técnico e humanizado, com planejamento individual para cada paciente.</p>
            <a className="arrow-move mt-8 inline-flex items-center gap-2 text-[0.78rem] tracking-wide text-ink" href="#contato">Agendar consulta<svg className="arrow size-3.5 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
          </div>
          <div className={"reveal group bg-background p-6 transition-colors duration-500 \x68over:\x62g-offwhite md:p-8"} style={{ transitionDelay: "110ms" }} data-visible="true">
            <div className="overflow-hidden">
              <img className={"aspect-[4/5] w-full object-cover \x67rayscale-[\x315%] transition-all duration-[1200ms] ease-out \x67roup-hover:\x67rayscale-0 \x67roup-hover:\x73cale-[\x31.\x302]"} src="/site-assets/1afdcb6b277b7f97.jpg" alt="Retrato de Dra. Mayara" width="900" height="1100" loading="lazy" />
            </div>
            <p className="mt-8 eyebrow text-lilac">Cirurgiã-dentista</p>
            <h3 className="mt-3 text-xl font-medium tracking-tight">Dra. Mayara</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Cuidado atento em cada etapa, priorizando conforto, segurança e resultados naturais.</p>
            <a className="arrow-move mt-8 inline-flex items-center gap-2 text-[0.78rem] tracking-wide text-ink" href="#contato">Agendar consulta<svg className="arrow size-3.5 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
          </div>
        </div>
      </div>
    </section>
  );
}

type TreatmentCategory = "Facial" | "Corporal" | "Bem-estar";
type TreatmentFilter = "Todos" | TreatmentCategory;
type Treatment = {
  title: string;
  image: string;
  href: string;
  description: string;
  categories: TreatmentCategory[];
};

const treatmentFilters: TreatmentFilter[] = ["Todos", "Facial", "Corporal", "Bem-estar"];

function ImportedSectionNossosTratamentos() {
  const [activeCategory, setActiveCategory] = useState<TreatmentFilter>("Todos");
  const filteredTreatments = activeCategory === "Todos"
    ? treatments
    : treatments.filter((treatment) => treatment.categories.includes(activeCategory));

  return (
    <section className={"\x62g-offwhite py-28 md:py-36 pb-0 md:pb-0"} id="tratamentos">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className={"grid gap-8 md:grid-cols-12 \x6dd:\x69tems-end"}>
          <div className="reveal md:col-span-7" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Especialidades</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x36rem]"}>Tratamentos para rosto e corpo</h2>
          </div>
          <div className={"reveal md:col-span-4 \x6dd:\x63ol-start-9"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="text-sm leading-relaxed text-muted-foreground">Protocolos personalizados após avaliação. Filtre por área e toque em um serviço para iniciar o agendamento já com a mensagem pronta.</p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3" role="group" aria-label="Filtrar tratamentos por área">
          {treatmentFilters.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={"rounded-full border px-5 py-2.5 text-[0.8rem] tracking-[0.01em] transition-colors duration-300 " + (isActive ? "border-ink bg-ink text-background" : "border-border bg-transparent text-muted-foreground hover:border-lilac hover:text-lilac")}
              >
                {category}
              </button>
            );
          })}
        </div>
        <TreatmentsCarousel items={filteredTreatments} />
      </div>
    </section>
  );
}

const TREATMENT_WHATSAPP_URL = "https://wa.me/5585999002521?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Cl%C3%ADnica%20Cynthia%20Chayn.%20Pode%20me%20passar%20os%20hor%C3%A1rios%20dispon%C3%ADveis%3F";

const treatments: Treatment[] = [
  { title: "Harmonização Facial", image: "harmonizacao-facial", href: "/harmonizacao-facial", description: "Procedimentos cuidadosamente planejados para realçar sua beleza natural, preservando suas características com segurança e resultados harmônicos.", categories: ["Facial"] },
  { title: "Luz Intensa Pulsada", image: "luz-intensa-pulsada", href: TREATMENT_WHATSAPP_URL, description: "Com essa tecnologia, podemos tratar rugas finas, rosácea, melanoses solares (manchas de sol), efélides (sardas) e olheiras, com melhora da textura da pele e redução de poros e manchas.", categories: ["Facial"] },
  { title: "Fios de PDO", image: "fios-pdo", href: TREATMENT_WHATSAPP_URL, description: "Fios absorvíveis que estimulam o colágeno e auxiliam na sustentação e firmeza em áreas como rosto, pescoço, papada e corpo.", categories: ["Facial", "Corporal"] },
  { title: "Ultrassom Microfocado", image: "ultrassom-microfocado", href: TREATMENT_WHATSAPP_URL, description: "Indicado para melhorar o contorno facial e corporal e tratar a flacidez, com efeito de firmeza na pele e nas linhas de expressão.", categories: ["Facial", "Corporal"] },
  { title: "Skinbooster", image: "skinbooster", href: TREATMENT_WHATSAPP_URL, description: "Hidratação profunda com ácido hialurônico sem efeito de volume, trazendo viço, elasticidade e suavização de linhas finas.", categories: ["Facial"] },
  { title: "Bioestimuladores de colágeno", image: "bioestimuladores", href: TREATMENT_WHATSAPP_URL, description: "Injetáveis que estimulam a produção natural de colágeno para melhorar firmeza, tônus, qualidade e viço da pele.", categories: ["Facial", "Corporal"] },
  { title: "Preenchimento", image: "preenchimento", href: TREATMENT_WHATSAPP_URL, description: "Ácido hialurônico para sustentação, reposição de volumes e realce de pontos de luz com naturalidade.", categories: ["Facial"] },
  { title: "Tratamentos Capilares (Laser LLLT, Intradermoterapia e MMP)", image: "tratamentos-capilares", href: TREATMENT_WHATSAPP_URL, description: "Protocolos voltados para queda de cabelo, alopecias, fortalecimento dos fios e recuperação capilar.", categories: ["Bem-estar"] },
];

function TreatmentsCarousel({ items }: { items: Treatment[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(1);

  const perView = () => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return 1;
    return Math.max(1, Math.round(track.clientWidth / (card.offsetWidth + 1)));
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollLeft = 0;
    setActive(0);
    const update = () => {
      const card = track.firstElementChild as HTMLElement | null;
      const count = Math.max(1, items.length - perView() + 1);
      setPages(count);
      if (!card) {
        setActive(0);
        return;
      }
      const step = card.offsetWidth + 1;
      setActive(Math.min(count - 1, Math.round(track.scrollLeft / step)));
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const target = Math.max(0, Math.min(pages - 1, index));
    track.scrollTo({ left: target * (card.offsetWidth + 1), behavior: "smooth" });
  };

  const arrow = "treatments-arrow absolute top-1/2 z-10 size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-ink shadow-soft backdrop-blur-sm transition-all duration-300 hover:border-lilac hover:text-lilac";

  return (
    <div className="relative mt-20" role="region" aria-roledescription="carrossel" aria-label="Tratamentos">
      <style>{`.treatments-arrow{display:none}.treatments-arrow:disabled{opacity:0;pointer-events:none}@media (min-width:768px){.treatments-arrow{display:flex}}`}</style>
      <button type="button" className={arrow + " -left-5"} onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Tratamento anterior">
        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </button>
      <button type="button" className={arrow + " -right-5"} onClick={() => goTo(active + 1)} disabled={active >= pages - 1} aria-label="Próximo tratamento">
        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </button>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-px overflow-x-auto bg-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((t, i) => {
          const external = t.href.startsWith("http");
          return (
            <article key={t.title} className="group flex w-[85%] shrink-0 snap-start flex-col bg-background transition-colors duration-500 hover:bg-lilac-wash sm:w-[calc((100%-1px)/2)] lg:w-[calc((100%-2px)/3)]" aria-label={`${i + 1} de ${items.length}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" src={`/media/tratamentos/${t.image}.jpg`} alt={t.title} width="960" height="720" loading="lazy" />
              </div>
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <span className="eyebrow text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-[1.2rem] font-medium leading-snug tracking-tight">{t.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{t.description}</p>
                <a className="eyebrow mt-8 self-start border-b border-lilac/50 pb-1 text-ink transition-colors duration-300 hover:text-lilac" href={t.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>Saiba mais</a>
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-8 flex justify-center gap-2">
        {Array.from({ length: pages }, (_, i) => (
          <button key={i} type="button" onClick={() => goTo(i)} aria-label={`Ir para o slide ${i + 1}`} aria-current={i === active ? "true" : undefined} className={"h-1.5 rounded-full transition-all duration-300 " + (i === active ? "w-8 bg-lilac" : "w-1.5 bg-border hover:bg-lilac/50")} />
        ))}
      </div>
    </div>
  );
}

function ImportedSectionOQueDizemSobre() {
  return (
    <section className="bg-background py-28 md:py-36" id="depoimentos">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">DEPOIMENTOS DE PACIENTES</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x36rem]"}>O que dizem sobre nós</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Relatos de quem já passou pelo atendimento e acompanhou cada etapa com tranquilidade.</p>
        </div>
        <div className="mt-20 grid gap-6 md:grid-cols-12">
          <div className="reveal md:col-span-7" style={{ transitionDelay: "0ms" }} data-visible="true">
            <figure className={"glass-panel h-full \x62order \x62order-border p-10 \x73hadow-soft md:p-14"}>
              <div className="flex gap-1" role="img" aria-label="Avaliação: 5 de 5 estrelas">
                <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <blockquote className={"mt-8 font-display text-[1.3rem] font-normal leading-[1.45] tracking-tight text-ink \x6dd:\x74ext-[\x31.\x36rem]"}>“Atendimento impecável do Dr. Ygor e de toda a equipe. Profissionalismo, honestidade e um cuidado humanizado que faz toda a diferença. Recomendo de olhos fechados.”</blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className={"flex size-11 items-center justify-center rounded-full \x62g-lilac-wash text-[0.7rem] tracking-[0.12em] text-accent-foreground"}>GK</span>
                <span>
                  <span className="block text-sm text-ink">Gabriel Kineipp</span>
                  <span className="eyebrow text-muted-foreground">Paciente</span>
                </span>
              </figcaption>
            </figure>
          </div>
          <div className="grid gap-6 md:col-span-5">
            <div className="reveal" style={{ transitionDelay: "100ms" }} data-visible="true">
              <figure className={"h-full \x62order \x62order-border \x62g-offwhite p-8 transition-colors duration-500 hover:bg-background md:p-10"}>
                <div className="flex gap-1" role="img" aria-label="Avaliação: 5 de 5 estrelas">
                  <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                </div>
                <blockquote className="mt-6 text-sm leading-relaxed text-muted-foreground">“Atendimento excelente do início ao fim. A Dra. Mayara explicou cada etapa com muita clareza e paciência.”</blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className={"flex size-9 items-center justify-center rounded-full \x62g-lilac-wash text-[0.65rem] tracking-[0.1em] text-accent-foreground"}>GS</span>
                  <span>
                    <span className="block text-sm text-ink">Gediel Souza Pereira</span>
                    <span className="eyebrow text-muted-foreground">Paciente</span>
                  </span>
                </figcaption>
              </figure>
            </div>
            <div className="reveal" style={{ transitionDelay: "200ms" }} data-visible="true">
              <figure className={"h-full \x62order \x62order-border \x62g-offwhite p-8 transition-colors duration-500 hover:bg-background md:p-10"}>
                <div className="flex gap-1" role="img" aria-label="Avaliação: 5 de 5 estrelas">
                  <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg className={"size-3.5 \x66ill-lilac text-lilac"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                </div>
                <blockquote className="mt-6 text-sm leading-relaxed text-muted-foreground">“Profissionalismo e cuidado em cada detalhe. Saí da clínica seguro e muito satisfeito com o resultado.”</blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className={"flex size-9 items-center justify-center rounded-full \x62g-lilac-wash text-[0.65rem] tracking-[0.1em] text-accent-foreground"}>RO</span>
                  <span>
                    <span className="block text-sm text-ink">Ricardo Oliveira</span>
                    <span className="eyebrow text-muted-foreground">Paciente</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionNossaLocalizaO() {
  return (
    <section className="bg-background py-28 md:py-36" id="contato">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Localização</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x36rem]"}>Nossa Localização</h2>
        </div>
        <div className="mt-20 grid gap-16 md:grid-cols-12 md:gap-20">
          <div className="reveal md:col-span-5" style={{ transitionDelay: "0ms" }} data-visible="true">
            <dl className={"\x62order-t \x62order-border"}>
              <div className={"\x62order-b \x62order-border py-6"}>
                <dt className="eyebrow text-muted-foreground">Endereço</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">Rua Rubem Souto de Araújo, 40 — Cidade Dutra, São Paulo - SP · CEP 04835-080</dd>
              </div>
              <div className={"\x62order-b \x62order-border py-6"}>
                <dt className="eyebrow text-muted-foreground">Referência</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">Próximo ao Terminal Grajaú</dd>
              </div>
              <div className={"\x62order-b \x62order-border py-6"}>
                <dt className="eyebrow text-muted-foreground">Telefone / WhatsApp</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">(11) 9 1747-0620</dd>
              </div>
              <div className={"\x62order-b \x62order-border py-6"}>
                <dt className="eyebrow text-muted-foreground">E-mail</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">ncodontologia99@gmail.com</dd>
              </div>
              <div className={"\x62order-b \x62order-border py-6"}>
                <dt className="eyebrow text-muted-foreground">Horários</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">Segunda a sexta: 09:00 às 18:00 · Sábado: 09:00 às 13:00</dd>
              </div>
            </dl>
            <div className={"relative mt-10 \x62order \x62order-border \x62g-offwhite"}>
              <div className="flex aspect-[16/10] items-center justify-center">
                <div className="text-center">
                  <svg className="mx-auto size-5 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <p className="mt-4 font-display text-lg font-medium tracking-tight text-ink">Cidade Dutra — São Paulo</p>
                  <p className="eyebrow mt-2 text-muted-foreground">Próximo ao Terminal Grajaú</p>
                </div>
              </div>
              <div className={"pointer-events-none absolute inset-6 \x62order \x62order-lilac-soft/\x350"} aria-hidden="true" />
            </div>
            <a className={"arrow-move mt-8 inline-flex items-center gap-3 \x62order-b \x62order-lilac/\x360 pb-2 text-[0.78rem] tracking-wide text-ink"} href="https://maps.google.com/?q=Rua+Rubem+Souto+de+Araújo,+40+-+Cidade+Dutra,+São+Paulo" rel="noopener noreferrer" target="_blank">Como chegar<svg className="arrow size-4 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
          </div>
          <div className={"reveal md:col-span-6 \x6dd:\x63ol-start-7"} style={{ transitionDelay: "100ms" }} data-visible="true">
            <form className={"\x73pace-y-8"}>
              <div>
                <label className="eyebrow text-muted-foreground" htmlFor="nome">Nome</label>
                <input className={"mt-3 w-full \x62order-b \x62order-input bg-transparent px-1 py-4 text-[0.95rem] text-ink \x6futline-none transition-colors duration-300 \x66ocus:\x62order-lilac"} id="nome" type="text" required name="nome" />
              </div>
              <div>
                <label className="eyebrow text-muted-foreground" htmlFor="email">E-mail</label>
                <input className={"mt-3 w-full \x62order-b \x62order-input bg-transparent px-1 py-4 text-[0.95rem] text-ink \x6futline-none transition-colors duration-300 \x66ocus:\x62order-lilac"} id="email" type="email" required name="email" />
              </div>
              <div>
                <label className="eyebrow text-muted-foreground" htmlFor="telefone">Telefone</label>
                <input className={"mt-3 w-full \x62order-b \x62order-input bg-transparent px-1 py-4 text-[0.95rem] text-ink \x6futline-none transition-colors duration-300 \x66ocus:\x62order-lilac"} id="telefone" type="tel" required name="telefone" />
              </div>
              <div>
                <label className="eyebrow text-muted-foreground" htmlFor="mensagem">Como podemos ajudar?</label>
                <textarea className={"mt-3 w-full resize-none \x62order-b \x62order-input bg-transparent px-1 py-4 text-[0.95rem] text-ink \x6futline-none transition-colors duration-300 \x66ocus:\x62order-lilac"} id="mensagem" name="mensagem" rows={4} />
              </div>
              <button className={"arrow-move inline-flex w-full items-center justify-center gap-3 rounded-lg \x62order \x62order-lilac/\x340 \x62g-lilac-wash px-8 py-3.5 text-[0.85rem] tracking-[0.01em] text-accent-foreground transition-colors duration-400 \x68over:\x62g-lilac hover:text-primary-foreground sm:w-auto"} type="submit">Agendar minha avaliação<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}


function useImportedLayout() {
  useEffect(() => {
    const scrollingAreas = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"));
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-header]"))
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(node.dataset["siteImportScrollHeader"] || "{}");
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const { node, states, original, originalFill, transform, priority } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true") continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if ([states.desktop, states.mobile].some((entry) => entry && Object.hasOwn(entry, "fill"))) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform) node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [...(value.added || []), ...(value.removed || [])]) {
            if (typeof token !== "string" || !token || /\s/.test(token)) continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (reset || !state || !Number.isFinite(state.threshold) || scrollTop() < state.threshold) continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor) until = anchor.getBoundingClientRect().top + scrollTop() + innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (typeof state.fill === "string" && state.fill.length <= 256 && !/url\(/i.test(state.fill))
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    const loopingVideos = Array.from(
      document.querySelectorAll<HTMLVideoElement>("video[loop]:not([autoplay]):not([controls])"),
    )
      .filter((video) => video.muted && !video.closest("[data-site-import-carousel-store]"))
      .slice(0, 32);
    const videoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      }
    });
    loopingVideos.forEach((video) => videoObserver.observe(video));
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      videoObserver.disconnect();
      loopingVideos.forEach((video) => video.pause());
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}
