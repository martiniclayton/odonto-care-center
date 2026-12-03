import { useState, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/periodontia.css?raw";

export const Route = createFileRoute("/periodontia")({
  head: () => ({ meta: [{ title: "Periodontia em São Paulo | Tratamento de Gengiva — NC Odontologia" }] }),
  staticData: { importedDocument: { html: { "className": "\x73croll-smooth", "lang": "pt-BR" }, body: {  } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="min-h-screen bg-background">
        <header className={"sticky top-0 z-50 \x62order-b \x62order-border/\x360 \x62g-background/\x380 \x62ackdrop-blur-2xl"}>
          <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 md:px-10">
            <a className="flex items-baseline gap-2 text-ink" href="/">
              <span className="font-display text-[1.35rem] font-medium leading-none tracking-[-0.01em]">NC</span>
              <span className={"eyebrow hidden text-[0.55rem] text-lilac \x73m:\x62lock"}>Odontologia</span>
            </a>
            <nav className={"hidden items-center gap-9 \x6cg:\x66lex"}>
              <a className="text-[0.82rem] tracking-[0.01em] text-muted-foreground transition-colors duration-300 hover:text-lilac" href="/#clinica">A clínica</a>
              <a className="text-[0.82rem] tracking-[0.01em] text-muted-foreground transition-colors duration-300 hover:text-lilac" href="/#tratamentos">Serviços</a>
              <a className="text-[0.82rem] tracking-[0.01em] text-muted-foreground transition-colors duration-300 hover:text-lilac" href="/#depoimentos">Pacientes</a>
              <a className="text-[0.82rem] tracking-[0.01em] text-muted-foreground transition-colors duration-300 hover:text-lilac" href="/#contato">Localização</a>
            </nav>
            <a className={"rounded-lg \x62order \x62order-lilac/\x340 \x62g-lilac-wash px-5 py-2.5 text-[0.8rem] tracking-[0.01em] text-accent-foreground transition-all duration-400 \x68over:\x62g-lilac hover:text-primary-foreground"} href="#agendar">Agendar consulta</a>
          </div>
        </header>
        <main>
          <ImportedSectionSuaGengivaTambM />
          <ImportedSectionFiqueAtentoAosSinais />
          <ImportedSectionCuidarDaGengivaCuidar />
          <ImportedSectionOPassoAPasso />
          <section className={"\x62g-offwhite py-24 md:py-32"}>
            <div className="mx-auto max-w-[1400px] px-6 md:px-10">
              <div className={"grid gap-10 md:grid-cols-12 \x6dd:\x69tems-start"}>
                <div className="reveal md:col-span-5" style={{ transitionDelay: "0ms" }} data-visible="true">
                  <p className="eyebrow text-lilac">Importância da manutenção</p>
                  <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>O tratamento não termina na primeira sessão</h2>
                </div>
                <div className={"reveal md:col-span-6 \x6dd:\x63ol-start-7"} style={{ transitionDelay: "80ms" }} data-visible="true">
                  <div className={"\x62order \x62order-lilac/\x340 \x62g-lilac-wash p-8 md:p-10"}>
                    <p className="eyebrow text-lilac">Acompanhamento contínuo</p>
                    <p className="mt-4 text-[1.15rem] font-medium tracking-tight text-ink">A Periodontia é um tratamento contínuo.</p>
                  </div>
                  <p className="mt-8 text-sm leading-relaxed text-muted-foreground">Após a fase inicial, as consultas de manutenção são fundamentais para controlar a doença, preservar os resultados e reduzir o risco de novas perdas ósseas e dentárias. É esse acompanhamento periódico que garante a saúde da sua gengiva — e dos seus dentes — ao longo do tempo.</p>
                </div>
              </div>
            </div>
          </section>
          <ImportedSectionSaDeEConforto />
          <section className={"\x62g-offwhite py-24 md:py-32"}>
            <div className="mx-auto max-w-[1400px] px-6 md:px-10">
              <div className={"grid gap-8 md:grid-cols-12 \x6dd:\x69tems-end"}>
                <div className="reveal md:col-span-7" style={{ transitionDelay: "0ms" }} data-visible="true">
                  <p className="eyebrow text-lilac">Atendimento humanizado</p>
                  <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Cada paciente recebe um plano de tratamento individualizado.</h2>
                </div>
                <div className={"reveal md:col-span-4 \x6dd:\x63ol-start-9"} style={{ transitionDelay: "80ms" }} data-visible="true">
                  <p className="text-sm leading-relaxed text-muted-foreground">Na NC Odontologia entendemos que cada caso é único. Nosso objetivo é controlar a doença periodontal, preservar seus dentes naturais sempre que possível e acompanhar sua saúde bucal a longo prazo.</p>
                </div>
              </div>
            </div>
          </section>
          <ImportedSectionPerguntasSobreAPeriodontia />
          <ImportedSectionOQueDizemSobre />
          <section className={"relative overflow-hidden \x62g-lilac-wash py-28 md:py-36"} id="agendar">
            <div className={"pointer-events-none absolute -top-24 -left-16 size-72 \x62order \x62order-lilac-soft/\x360"} aria-hidden="true" />
            <div className={"pointer-events-none absolute -right-20 bottom-[-6rem] size-96 \x62order \x62order-lilac-soft/\x350"} aria-hidden="true" />
            <div className="relative mx-auto max-w-[1400px] px-6 text-center md:px-10">
              <div className="reveal" style={{ transitionDelay: "0ms" }} data-visible="true">
                <p className="eyebrow text-lilac">Agendamento</p>
                <h2 className={"mx-auto mt-8 max-w-[22ch] text-[2rem] font-medium leading-[1.12] tracking-tight \x6dd:\x74ext-[\x32.\x38rem]"}>Cuide hoje da saúde da sua gengiva.</h2>
                <p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">Agende uma avaliação e descubra como um tratamento periodontal pode ajudar a preservar seus dentes e sua qualidade de vida.</p>
                <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
                  <a className={"arrow-move inline-flex items-center gap-3 rounded-lg \x62g-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90"} href="https://wa.me/5511917470620" rel="noreferrer" target="_blank">Agendar avaliação pelo WhatsApp<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
                  <a className={"\x62order-b \x62order-border pb-1 text-[0.82rem] tracking-wide text-muted-foreground transition-colors duration-300 \x68over:\x62order-lilac hover:text-lilac"} href="/">Voltar ao início</a>
                </div>
              </div>
            </div>
          </section>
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

function ImportedSectionSuaGengivaTambM() {
  return (
    <section className={"\x62order-b \x62order-border \x62g-offwhite"}>
      <div className={"mx-auto grid max-w-[1400px] gap-14 px-6 pt-20 pb-24 md:grid-cols-12 \x6dd:\x69tems-center md:px-10 md:pt-24 md:pb-28"}>
        <div className="md:col-span-6">
          <p className="eyebrow text-lilac">Periodontia · NC Odontologia</p>
          <h1 className={"mt-7 max-w-[22ch] text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink \x73m:\x74ext-[\x32.\x34rem] \x6dd:\x74ext-[\x32.\x39rem]"}>Sua gengiva também precisa de cuidados.</h1>
          <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">Sangramento, inchaço, mau hálito e retração gengival podem ser sinais de doenças periodontais. Quanto antes o tratamento for iniciado, maiores são as chances de preservar seus dentes e sua saúde bucal.</p>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <a className={"arrow-move inline-flex items-center gap-3 rounded-lg \x62g-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90"} href="#agendar">Agendar avaliação<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            <a className={"\x62order-b \x62order-border pb-1 text-[0.82rem] tracking-wide text-muted-foreground transition-colors duration-300 \x68over:\x62order-lilac hover:text-lilac"} href="#sinais">Entenda os sinais da doença periodontal</a>
          </div>
          <div className={"mt-10 grid max-w-md grid-cols-2 \x62order-t \x62order-border pt-8"}>
            <div>
              <p className="font-display text-[1.8rem] font-medium leading-none text-ink">18+</p>
              <p className="eyebrow mt-3 text-muted-foreground">Anos de experiência</p>
            </div>
            <div className={"\x62order-l \x62order-border pl-8"}>
              <p className="font-display text-[1.8rem] font-medium leading-none text-ink">20 mil+</p>
              <p className="eyebrow mt-3 text-muted-foreground">Pacientes atendidos</p>
            </div>
          </div>
        </div>
        <div className="md:col-span-6">
          <div className="relative overflow-hidden">
            <img className="aspect-[4/5] w-full object-cover" src="/site-assets/d5b3307bcb51c67e.jpg" alt="Clínica NC Odontologia clara e acolhedora" width="1920" height="1280" />
            <div className={"absolute inset-0 \x62g-lilac/\x35"} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionFiqueAtentoAosSinais() {
  return (
    <section className="bg-background py-24 md:py-32" id="sinais">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className={"grid gap-8 md:grid-cols-12 \x6dd:\x69tems-end"}>
          <div className="reveal md:col-span-6" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Quais sinais merecem atenção?</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Fique atento aos sinais da doença periodontal</h2>
          </div>
          <div className={"reveal md:col-span-5 \x6dd:\x63ol-start-8"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="text-sm leading-relaxed text-muted-foreground">Muitas doenças periodontais evoluem de forma silenciosa, sem dor no início. Reconhecer esses sinais cedo é o primeiro passo para preservar seus dentes.</p>
          </div>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">01</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Gengiva sangrando</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Sangramento ao escovar os dentes ou usar fio dental — mesmo que pareça leve, é um sinal de alerta.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">02</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Mau hálito persistente</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Quando o odor não melhora mesmo com boa higiene, pode indicar inflamação gengival.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">03</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Gengiva inchada</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Vermelhidão e inchaço são sinais comuns de inflamação nas fases iniciais.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">04</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Retração gengival</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Quando a gengiva parece "diminuir", expondo mais a raiz do dente.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">05</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Mobilidade dos dentes</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Dentes que parecem menos firmes podem indicar perda de suporte ósseo.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">06</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Sensibilidade gengival</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Desconforto ao mastigar ou ao contato com temperaturas pode ser um sinal inicial.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionCuidarDaGengivaCuidar() {
  return (
    <section className={"\x62g-offwhite py-24 md:py-32"}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="reveal md:col-span-5" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Por que tratar a gengiva?</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Cuidar da gengiva é cuidar da base do seu sorriso</h2>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">A saúde da gengiva sustenta a saúde dos dentes. Tratar a tempo evita complicações maiores no futuro.</p>
          </div>
          <div className={"reveal md:col-span-6 \x6dd:\x63ol-start-7"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <ul className={"\x62order-t \x62order-border"}>
              <li className={"flex items-center gap-4 \x62order-b \x62order-border py-5 text-[0.95rem] text-ink"}><svg className="size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Preservação dos dentes</li>
              <li className={"flex items-center gap-4 \x62order-b \x62order-border py-5 text-[0.95rem] text-ink"}><svg className="size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Controle da inflamação</li>
              <li className={"flex items-center gap-4 \x62order-b \x62order-border py-5 text-[0.95rem] text-ink"}><svg className="size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Redução do sangramento</li>
              <li className={"flex items-center gap-4 \x62order-b \x62order-border py-5 text-[0.95rem] text-ink"}><svg className="size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Melhora da saúde bucal</li>
              <li className={"flex items-center gap-4 \x62order-b \x62order-border py-5 text-[0.95rem] text-ink"}><svg className="size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Mais conforto ao mastigar</li>
              <li className={"flex items-center gap-4 \x62order-b \x62order-border py-5 text-[0.95rem] text-ink"}><svg className="size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Prevenção da perda dentária</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionOPassoAPasso() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Como funciona</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>O passo a passo do seu tratamento</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Um processo cuidadoso, do diagnóstico ao acompanhamento contínuo.</p>
        </div>
        <ol className={"mt-16 \x62order-t \x62order-border"}>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>01</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-3">Avaliação clínica</p>
            <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">Conversa detalhada sobre seus sintomas e exame completo da saúde gengival.</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>02</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-3">Diagnóstico periodontal</p>
            <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">Identificação do estágio da doença e das áreas que precisam de atenção.</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>03</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-3">Limpeza e raspagem periodontal</p>
            <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">Remoção cuidadosa da placa e do tártaro abaixo da linha da gengiva.</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "210ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>04</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-3">Controle da inflamação</p>
            <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">Orientações e cuidados para reduzir o inchaço e o sangramento.</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "280ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>05</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-3">Reavaliação clínica</p>
            <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">Acompanhamento da resposta ao tratamento e ajustes se necessário.</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "350ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>06</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-3">Manutenção periodontal periódica</p>
            <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">Consultas regulares para preservar os resultados a longo prazo.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionSaDeEConforto() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className={"grid gap-10 md:grid-cols-12 \x6dd:\x69tems-center"}>
          <div className="reveal md:col-span-6" style={{ transitionDelay: "0ms" }} data-visible="true">
            <div className="grid grid-cols-2 gap-px bg-border">
              <div className="relative bg-background">
                <img className={"h-72 w-full object-cover md:h-96 \x67rayscale"} src="/site-assets/e68e443c30b70526.jpg" alt="Antes — raspagem periodontal" width="1200" height="900" loading="lazy" />
                <span className={"eyebrow absolute top-4 left-4 rounded-lg \x62g-background/\x380 px-3 py-1 text-ink \x62ackdrop-blur"}>Antes</span>
              </div>
              <div className="relative bg-background">
                <img className="h-72 w-full object-cover md:h-96" src="/site-assets/e68e443c30b70526.jpg" alt="Depois — raspagem periodontal" width="1200" height="900" loading="lazy" />
                <span className={"eyebrow absolute top-4 left-4 rounded-lg \x62g-background/\x380 px-3 py-1 text-ink \x62ackdrop-blur"}>Depois</span>
              </div>
            </div>
            <p className="eyebrow mt-4 text-muted-foreground">Antes / Depois — Raspagem periodontal</p>
          </div>
          <div className={"reveal md:col-span-5 \x6dd:\x63ol-start-8"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Resultados</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Saúde e conforto recuperados</h2>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Controlar a doença periodontal significa preservar saúde, conforto e qualidade de vida.</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Muitos pacientes chegam à NC Odontologia com gengivas que sangram, incomodam ou retraem, sem saber que a saúde da gengiva é a base de um sorriso firme e duradouro. Com um tratamento periodontal bem conduzido — e todo o cuidado da equipe — devolvemos saúde, conforto e segurança.</p>
            <p className={"mt-4 \x62order-l \x62order-lilac pl-5 text-sm leading-relaxed text-ink"}>Essa é a transformação que buscamos para cada paciente: não a perfeição, mas a tranquilidade de cuidar do sorriso desde a base — a gengiva.</p>
            <a className={"arrow-move inline-flex items-center gap-3 rounded-lg \x62g-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90 mt-10"} href="#agendar">Quero cuidar do meu sorriso<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionPerguntasSobreAPeriodontia() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="reveal md:col-span-4" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Dúvidas frequentes</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Perguntas sobre a Periodontia</h2>
          </div>
          <div className={"reveal md:col-span-7 \x6dd:\x63ol-start-6"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <div className={"\x62order-t \x62order-border"}>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_d2aq_">Gengiva sangrando é normal?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_2d2aq_" hidden role="region" aria-labelledby="radix-_R_d2aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_l2aq_">O tratamento periodontal dói?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_2l2aq_" hidden role="region" aria-labelledby="radix-_R_l2aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_t2aq_">A doença periodontal pode causar perda dos dentes?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_2t2aq_" hidden role="region" aria-labelledby="radix-_R_t2aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_152aq_">A doença periodontal tem cura?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_352aq_" hidden role="region" aria-labelledby="radix-_R_152aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_1d2aq_">Por que a manutenção periódica é tão importante?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_3d2aq_" hidden role="region" aria-labelledby="radix-_R_1d2aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_1l2aq_">De quanto em quanto tempo devo retornar?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_3l2aq_" hidden role="region" aria-labelledby="radix-_R_1l2aq_" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionOQueDizemSobre() {
  return (
    <section className={"\x62g-offwhite py-24 md:py-32"}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Pacientes felizes</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>O que dizem sobre nós</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">A confiança de quem escolheu a NC Odontologia para cuidar do sorriso.</p>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          <div className="reveal bg-background p-8 md:p-10" style={{ transitionDelay: "0ms" }} data-visible="true">
            <div className="flex gap-1 text-lilac">
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-ink">“Atendimento excelente, equipe muito atenciosa. Me explicaram cada etapa do tratamento com calma.”</p>
            <p className="eyebrow mt-8 text-muted-foreground">Gabriel Kineipp</p>
          </div>
          <div className="reveal bg-background p-8 md:p-10" style={{ transitionDelay: "70ms" }} data-visible="true">
            <div className="flex gap-1 text-lilac">
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-ink">“Me senti acolhida em todas as consultas. Hoje cuido da minha gengiva com muito mais tranquilidade.”</p>
            <p className="eyebrow mt-8 text-muted-foreground">Gabriela Carlech</p>
          </div>
          <div className="reveal bg-background p-8 md:p-10" style={{ transitionDelay: "140ms" }} data-visible="true">
            <div className="flex gap-1 text-lilac">
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-ink">“Profissionais cuidadosos e muito competentes. O sangramento da gengiva acabou depois do tratamento.”</p>
            <p className="eyebrow mt-8 text-muted-foreground">Hugo Durães</p>
          </div>
          <div className="reveal bg-background p-8 md:p-10" style={{ transitionDelay: "210ms" }} data-visible="true">
            <div className="flex gap-1 text-lilac">
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <svg className={"size-3.5 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-ink">“Equipe atenciosa, explica tudo com calma. Recomendo a todos que querem cuidar do sorriso.”</p>
            <p className="eyebrow mt-8 text-muted-foreground">Vanessa Sousa</p>
          </div>
        </div>
      </div>
    </section>
  );
}
