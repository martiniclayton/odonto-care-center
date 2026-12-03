import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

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
          <ImportedSectionOCuidadoComeA />
          <ImportedSectionOQueNosTorna />
          <ImportedSectionProfissionaisDedicadosAoSeu />
          <ImportedSectionNossosTratamentos />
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

function ImportedSectionSeuSorrisoMereceUm() {
  return (
    <section className={"relative min-h-[100svh] overflow-hidden \x62g-offwhite"} id="inicio">
      <img className="absolute inset-0 h-full w-full object-cover" src="/site-assets/1a24d60c1d0aa632.jpg" alt="Sorriso natural com dentes brancos em fundo claro" width="1280" height="720" />
      <video className="absolute inset-0 h-full w-full object-cover" src="/site-assets/b7f9c798dd8731c3.mp4" poster="/site-assets/1a24d60c1d0aa632.jpg" autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
      <div className={"absolute inset-0 \x62g-ink/\x315"} />
      <div className={"absolute inset-0 \x62g-gradient-to-t \x66rom-ink/\x370 \x76ia-ink/\x310 \x74o-ink/\x315"} />
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-6 pb-24 md:px-10 md:pb-32">
        <div className="max-w-2xl">
          <div className={"hidden flex-wrap items-center gap-x-4 gap-y-2 \x73m:\x66lex"}>
            <span className="flex items-center gap-4">
              <span className={"eyebrow \x74ext-background/\x370"}>18+ anos de experiência</span>
            </span>
            <span className="flex items-center gap-4">
              <span className={"h-3 w-px \x62g-background/\x330"} aria-hidden="true" />
              <span className={"eyebrow \x74ext-background/\x370"}>20k+ pacientes atendidos</span>
            </span>
            <span className="flex items-center gap-4">
              <span className={"h-3 w-px \x62g-background/\x330"} aria-hidden="true" />
              <span className={"eyebrow \x74ext-background/\x370"}>Naturalidade &amp; confiança na odontologia</span>
            </span>
          </div>
          <h1 className={"mt-7 max-w-[24ch] text-[2.1rem] font-medium leading-[1.15] tracking-[-0.03em] text-background \x73m:\x74ext-[\x32.\x36rem] \x6dd:\x74ext-[\x33.\x32rem]"}>Seu sorriso merece um cuidado que respeita quem você é.</h1>
          <p className={"mt-7 max-w-lg text-[0.95rem] leading-relaxed \x74ext-background/\x375"}>
            <span className={"\x73m:\x68idden"}>Atendimento humanizado, tecnologia de ponta e resultados naturais para o seu sorriso.</span>
            <span className={"hidden \x73m:\x69nline"}>Unimos experiência, tecnologia e um atendimento verdadeiramente humanizado para oferecer tratamentos personalizados com segurança, conforto e resultados naturais.</span>
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-8">
            <a className="arrow-move glass-light inline-flex items-center gap-3 rounded-lg px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-colors duration-400" href="#contato">Agendar avaliação<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            <a className={"\x62order-b \x62order-background/\x330 pb-1 text-[0.82rem] tracking-wide \x74ext-background/\x385 transition-colors duration-300 \x68over:\x62order-background"} href="#tratamentos">Conhecer serviços</a>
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
            <h2 className={"mt-6 text-[1.8rem] font-medium leading-[1.18] tracking-tight \x6dd:\x74ext-[\x32.\x34rem]"}>O cuidado começa muito antes do tratamento.</h2>
            <div className={"mt-8 \x73pace-y-5 text-sm leading-relaxed text-muted-foreground"}>
              <p>Na NC Odontologia, acreditamos que um bom tratamento começa ouvindo. Cada paciente chega até nós com uma história, expectativas e necessidades diferentes. Por isso, dedicamos tempo para entender você, esclarecer suas dúvidas e construir um plano de tratamento personalizado.</p>
              <p>Há mais de 18 anos, unimos experiência, tecnologia e um atendimento verdadeiramente humanizado para oferecer tratamentos seguros, naturais e realizados com excelência em cada detalhe.</p>
              <p>Nosso compromisso é que você se sinta acolhido, seguro e confiante desde a primeira consulta até a conclusão do seu tratamento.</p>
            </div>
          </div>
          <div className="reveal" style={{ transitionDelay: "120ms" }} data-visible="true">
            <ul className={"mt-12 grid gap-px \x62order-t \x62order-border"}>
              <li className={"flex items-start gap-3 \x62order-b \x62order-border py-5"}>
                <svg className="mt-0.5 size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span className="text-sm text-muted-foreground">Planejamento personalizado para cada paciente.</span>
              </li>
              <li className={"flex items-start gap-3 \x62order-b \x62order-border py-5"}>
                <svg className="mt-0.5 size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span className="text-sm text-muted-foreground">Equipe especializada e em constante atualização.</span>
              </li>
              <li className={"flex items-start gap-3 \x62order-b \x62order-border py-5"}>
                <svg className="mt-0.5 size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span className="text-sm text-muted-foreground">Tecnologia que proporciona mais conforto e precisão.</span>
              </li>
              <li className={"flex items-start gap-3 \x62order-b \x62order-border py-5"}>
                <svg className="mt-0.5 size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span className="text-sm text-muted-foreground">Atendimento acolhedor, transparente e focado em você.</span>
              </li>
            </ul>
            <div className="mt-12 flex flex-wrap items-center gap-6">
              <span className={"eyebrow rounded-lg \x62g-lilac-wash px-4 py-2.5 text-accent-foreground"}>18 anos de confiança</span>
              <a className={"arrow-move inline-flex items-center gap-3 \x62order-b \x62order-lilac/\x360 pb-2 text-[0.78rem] tracking-wide text-ink"} href="#contato">Agendar minha avaliação<svg className="arrow size-4 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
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
            <p className="eyebrow text-lilac">Por que nos escolher</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x36rem]"}>O que nos torna especiais</h2>
          </div>
          <div className={"reveal md:col-span-5 \x6dd:\x63ol-start-8 md:pt-16"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="text-sm leading-relaxed text-muted-foreground">Mais do que tratar sorrisos, cuidamos de pessoas.</p>
          </div>
        </div>
        <div className={"mt-20 grid \x62order-t \x62order-border md:mt-28 md:grid-cols-3"}>
          <div className={"reveal group relative \x62order-b \x62order-border px-0 py-12 transition-colors duration-500 \x6dd:\x62order-b-0 \x6dd:\x62order-r md:px-10 md:py-14 \x6dd:\x66irst:\x70l-0 \x6dd:\x6cast:\x62order-r-0"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <div className={"absolute top-12 right-0 h-px w-0 \x62g-lilac transition-all duration-700 \x67roup-hover:\x77-10 md:right-10"} />
            <span className={"font-display text-[1.7rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac"}>01</span>
            <h3 className="mt-10 text-xl font-medium tracking-tight">18 anos de excelência</h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">Uma trajetória construída com dedicação, confiança e milhares de sorrisos transformados.</p>
          </div>
          <div className={"reveal group relative \x62order-b \x62order-border px-0 py-12 transition-colors duration-500 \x6dd:\x62order-b-0 \x6dd:\x62order-r md:px-10 md:py-14 \x6dd:\x66irst:\x70l-0 \x6dd:\x6cast:\x62order-r-0"} style={{ transitionDelay: "110ms" }} data-visible="true">
            <div className={"absolute top-12 right-0 h-px w-0 \x62g-lilac transition-all duration-700 \x67roup-hover:\x77-10 md:right-10"} />
            <span className={"font-display text-[1.7rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac"}>02</span>
            <h3 className="mt-10 text-xl font-medium tracking-tight">Naturalidade em cada tratamento</h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">Cada tratamento é planejado para valorizar seu sorriso e respeitar suas características, com resultados naturais e duradouros.</p>
          </div>
          <div className={"reveal group relative \x62order-b \x62order-border px-0 py-12 transition-colors duration-500 \x6dd:\x62order-b-0 \x6dd:\x62order-r md:px-10 md:py-14 \x6dd:\x66irst:\x70l-0 \x6dd:\x6cast:\x62order-r-0"} style={{ transitionDelay: "220ms" }} data-visible="true">
            <div className={"absolute top-12 right-0 h-px w-0 \x62g-lilac transition-all duration-700 \x67roup-hover:\x77-10 md:right-10"} />
            <span className={"font-display text-[1.7rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac"}>03</span>
            <h3 className="mt-10 text-xl font-medium tracking-tight">Atendimento humanizado</h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">Você será acolhido com atenção, transparência e um plano de tratamento pensado para as suas necessidades.</p>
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

function ImportedSectionNossosTratamentos() {
  return (
    <section className={"\x62g-offwhite py-28 md:py-36 pb-0 md:pb-0"} id="tratamentos">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className={"grid gap-8 md:grid-cols-12 \x6dd:\x69tems-end"}>
          <div className="reveal md:col-span-7" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Especialidades</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x36rem]"}>Nossos Tratamentos</h2>
          </div>
          <div className={"reveal md:col-span-4 \x6dd:\x63ol-start-9"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="text-sm leading-relaxed text-muted-foreground">Do preventivo ao estético — cuidado completo para o seu sorriso.</p>
          </div>
        </div>
        <div className="mt-20 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          <div className={"reveal group relative bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <div className="flex items-start justify-between">
              <span className="eyebrow text-muted-foreground">01</span>
              <svg className={"size-4 text-lilac opacity-0 transition-all duration-400 \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x2dtranslate-y-0.\x35 \x67roup-hover:\x6fpacity-100"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </div>
            <h3 className="mt-16 text-[1.2rem] font-medium leading-snug tracking-tight">Harmonização Facial</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Procedimentos cuidadosamente planejados para realçar sua beleza natural, preservando suas características com segurança e resultados harmônicos.</p>
            <a className={"eyebrow mt-8 inline-block \x62order-b \x62order-lilac/\x350 pb-1 text-ink transition-colors duration-300 hover:text-lilac"} href="/harmonizacao-facial">Saiba mais</a>
          </div>
          <div className={"reveal group relative bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <div className="flex items-start justify-between">
              <span className="eyebrow text-muted-foreground">02</span>
              <svg className={"size-4 text-lilac opacity-0 transition-all duration-400 \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x2dtranslate-y-0.\x35 \x67roup-hover:\x6fpacity-100"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </div>
            <h3 className="mt-16 text-[1.2rem] font-medium leading-snug tracking-tight">Ortodontia</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Conquiste o alinhamento ideal com tratamentos ortodônticos personalizados, discretos e eficazes para o seu perfil.</p>
            <a className={"eyebrow mt-8 inline-block \x62order-b \x62order-lilac/\x350 pb-1 text-ink transition-colors duration-300 hover:text-lilac"} href="/ortodontia">Saiba mais</a>
          </div>
          <div className={"reveal group relative bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "160ms" }} data-visible="true">
            <div className="flex items-start justify-between">
              <span className="eyebrow text-muted-foreground">03</span>
              <svg className={"size-4 text-lilac opacity-0 transition-all duration-400 \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x2dtranslate-y-0.\x35 \x67roup-hover:\x6fpacity-100"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </div>
            <h3 className="mt-16 text-[1.2rem] font-medium leading-snug tracking-tight">Dentística</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Transforme seu sorriso com tratamentos estéticos minimamente invasivos, planejados para resultados naturais e harmoniosos que valorizam quem você é.</p>
            <a className={"eyebrow mt-8 inline-block \x62order-b \x62order-lilac/\x350 pb-1 text-ink transition-colors duration-300 hover:text-lilac"} href="/dentistica">Saiba mais</a>
          </div>
          <div className="reveal relative overflow-hidden bg-background sm:col-span-2 lg:col-span-3" style={{ transitionDelay: "240ms" }} data-visible="true">
            <img className="h-56 w-full object-cover md:h-64" src="/site-assets/e68e443c30b70526.jpg" alt="Detalhe arquitetônico claro com linha em lilás" width="1200" height="900" loading="lazy" />
            <div className={"absolute inset-0 \x62g-lilac/\x38"} />
            <p className="absolute bottom-6 left-6 max-w-[22ch] font-display text-lg font-medium tracking-tight text-ink md:left-10">Tecnologia e precisão em cada etapa do seu tratamento</p>
          </div>
          <div className={"reveal group relative bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <div className="flex items-start justify-between">
              <span className="eyebrow text-muted-foreground">04</span>
              <svg className={"size-4 text-lilac opacity-0 transition-all duration-400 \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x2dtranslate-y-0.\x35 \x67roup-hover:\x6fpacity-100"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </div>
            <h3 className="mt-16 text-[1.2rem] font-medium leading-snug tracking-tight">Periodontia</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">A saúde do seu sorriso começa nas gengivas. Cuidamos das estruturas de suporte dos seus dentes para mantê-los saudáveis e estáveis.</p>
            <a className={"eyebrow mt-8 inline-block \x62order-b \x62order-lilac/\x350 pb-1 text-ink transition-colors duration-300 hover:text-lilac"} href="/periodontia">Saiba mais</a>
          </div>
          <div className={"reveal group relative bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <div className="flex items-start justify-between">
              <span className="eyebrow text-muted-foreground">05</span>
              <svg className={"size-4 text-lilac opacity-0 transition-all duration-400 \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x2dtranslate-y-0.\x35 \x67roup-hover:\x6fpacity-100"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </div>
            <h3 className="mt-16 text-[1.2rem] font-medium leading-snug tracking-tight">Implante Dental</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Recupere a segurança de morder, falar e sorrir com implantes de alta precisão — função e estética como as de um dente natural.</p>
            <a className={"eyebrow mt-8 inline-block \x62order-b \x62order-lilac/\x350 pb-1 text-ink transition-colors duration-300 hover:text-lilac"} href="#contato">Saiba mais</a>
          </div>
          <div className={"reveal group relative bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "160ms" }} data-visible="true">
            <div className="flex items-start justify-between">
              <span className="eyebrow text-muted-foreground">06</span>
              <svg className={"size-4 text-lilac opacity-0 transition-all duration-400 \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x2dtranslate-y-0.\x35 \x67roup-hover:\x6fpacity-100"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </div>
            <h3 className="mt-16 text-[1.2rem] font-medium leading-snug tracking-tight">Prótese Dental</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Devolver a função e a beleza do seu sorriso é possível com soluções protéticas planejadas para as suas necessidades.</p>
            <a className={"eyebrow mt-8 inline-block \x62order-b \x62order-lilac/\x350 pb-1 text-ink transition-colors duration-300 hover:text-lilac"} href="#contato">Saiba mais</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionOQueDizemSobre() {
  return (
    <section className="bg-background py-28 md:py-36" id="depoimentos">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Depoimentos de pacientes</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x36rem]"}>O que dizem sobre nós</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">A satisfação dos nossos pacientes é a nossa maior conquista.</p>
        </div>
        <div className="mt-20 grid gap-6 md:grid-cols-12">
          <div className="reveal md:col-span-7" style={{ transitionDelay: "0ms" }} data-visible="true">
            <figure className={"glass-panel h-full \x62order \x62order-border p-10 \x73hadow-soft md:p-14"}>
              <div className="flex gap-1" aria-label="5 de 5">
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
                <div className="flex gap-1" aria-label="5 de 5">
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
                  <span className="text-sm text-ink">Gediel Souza Pereira</span>
                </figcaption>
              </figure>
            </div>
            <div className="reveal" style={{ transitionDelay: "200ms" }} data-visible="true">
              <figure className={"h-full \x62order \x62order-border \x62g-offwhite p-8 transition-colors duration-500 hover:bg-background md:p-10"}>
                <div className="flex gap-1" aria-label="5 de 5">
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
                  <span className="text-sm text-ink">Ricardo Oliveira</span>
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
