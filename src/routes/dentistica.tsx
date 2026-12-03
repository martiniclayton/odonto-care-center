import { useState, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/dentistica.css?raw";

export const Route = createFileRoute("/dentistica")({
  head: () => ({ meta: [{ title: "Dentística em São Paulo | Clareamento e Facetas — NC Odontologia" }] }),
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
          <ImportedSectionSeuSorrisoMereceRefletir />
          <ImportedSectionExistemDetalhesNoSeu />
          <ImportedSectionMuitoAlMDa />
          <ImportedSectionOsPrincipaisTratamentosDa />
          <ImportedSectionComoFuncionaOTratamento />
          <ImportedSectionResultadosQueRespeitamA />
          <ImportedSectionUmCuidadoAcolhedorEm />
          <ImportedSectionDVidasFrequentesSobre />
          <ImportedSectionOQueDizemSobre />
          <section className={"relative overflow-hidden \x62g-lilac-wash py-28 md:py-36"} id="agendar">
            <div className={"pointer-events-none absolute -top-24 -left-16 size-72 \x62order \x62order-lilac-soft/\x360"} aria-hidden="true" />
            <div className={"pointer-events-none absolute -right-20 bottom-[-6rem] size-96 \x62order \x62order-lilac-soft/\x350"} aria-hidden="true" />
            <div className="relative mx-auto max-w-[1400px] px-6 text-center md:px-10">
              <div className="reveal" style={{ transitionDelay: "0ms" }} data-visible="true">
                <p className="eyebrow text-lilac">Agendamento</p>
                <h2 className={"mx-auto mt-8 max-w-[22ch] text-[2rem] font-medium leading-[1.12] tracking-tight \x6dd:\x74ext-[\x32.\x38rem]"}>Vamos cuidar dos detalhes do seu sorriso?</h2>
                <p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">Agende uma avaliação para entender quais tratamentos podem recuperar a saúde, a função e a harmonia do seu sorriso de forma personalizada.</p>
                <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
                  <a className={"arrow-move inline-flex items-center gap-3 rounded-lg \x62g-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90"} href="https://wa.me/5511917470620" rel="noreferrer" target="_blank">Agendar minha avaliação<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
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

function ImportedSectionSeuSorrisoMereceRefletir() {
  return (
    <section className={"\x62order-b \x62order-border \x62g-offwhite"}>
      <div className={"mx-auto grid max-w-[1400px] gap-14 px-6 pt-20 pb-24 md:grid-cols-12 \x6dd:\x69tems-center md:px-10 md:pt-24 md:pb-28"}>
        <div className="md:col-span-6">
          <p className="eyebrow text-lilac">Dentística · NC Odontologia</p>
          <h1 className={"mt-7 max-w-[22ch] text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink \x73m:\x74ext-[\x32.\x34rem] \x6dd:\x74ext-[\x32.\x39rem]"}>Seu sorriso merece refletir quem você é.</h1>
          <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">A Dentística une saúde, função e estética para recuperar dentes, corrigir pequenos detalhes e valorizar o sorriso com naturalidade e planejamento personalizado.</p>
          <div className="mt-10">
            <a className={"arrow-move inline-flex items-center gap-3 rounded-lg \x62g-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90"} href="#agendar">Agendar minha avaliação<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
          </div>
          <ul className={"mt-10 hidden flex-wrap gap-x-6 gap-y-2 \x73m:\x66lex"}>
            <li className="flex items-center gap-2 text-[0.8rem] text-muted-foreground"><svg className="size-3.5 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Mais de 18 anos de experiência</li>
            <li className="flex items-center gap-2 text-[0.8rem] text-muted-foreground"><svg className="size-3.5 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Planejamento personalizado</li>
            <li className="flex items-center gap-2 text-[0.8rem] text-muted-foreground"><svg className="size-3.5 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Atendimento humanizado</li>
          </ul>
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

function ImportedSectionExistemDetalhesNoSeu() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className={"grid gap-8 md:grid-cols-12 \x6dd:\x69tems-end"}>
          <div className="reveal md:col-span-6" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Identifique-se</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Existem detalhes no seu sorriso que incomodam você?</h2>
          </div>
          <div className={"reveal md:col-span-5 \x6dd:\x63ol-start-8"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="text-sm leading-relaxed text-muted-foreground">Pequenas alterações na cor, no formato ou na estrutura dos dentes podem afetar a harmonia do sorriso e a confiança ao sorrir. A Dentística permite tratar essas situações de forma personalizada, buscando sempre preservar a estrutura dental e manter um resultado natural.</p>
          </div>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">01</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Dentes escurecidos ou manchados</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Alterações na cor do esmalte podem ser tratadas com clareamento ou restaurações estéticas.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">02</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Pequenas fraturas</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Lascas e fraturas leves podem comprometer a estética e a função do dente.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">03</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Restaurações antigas ou aparentes</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Restaurações escurecidas ou visíveis podem ser substituídas por opções mais estéticas.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "210ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">04</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Desgaste dental</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">O desgaste ao longo do tempo pode alterar o formato e a proporção do sorriso.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">05</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Espaços entre os dentes</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Pequenos espaços podem ser fechados de forma conservadora e natural.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">06</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Formato irregular</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Diferenças no formato dos dentes podem ser suavizadas com planejamento cuidadoso.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">07</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Diferenças na proporção dos dentes</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Dentes desproporcionais entre si podem afetar a harmonia do sorriso.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "210ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">08</span>
            <h3 className="mt-12 text-[1.1rem] font-medium leading-snug tracking-tight">Lesões de cárie</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Cáries tratadas a tempo preservam mais estrutura dental saudável.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionMuitoAlMDa() {
  return (
    <section className={"\x62g-offwhite py-24 md:py-32"}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="reveal md:col-span-5" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Benefícios</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Muito além da aparência do sorriso.</h2>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">A Dentística também tem um papel importante na recuperação da saúde, da função e da estrutura dos dentes. Cada tratamento deve ser planejado considerando não apenas a estética, mas também a mastigação, a resistência dental e a preservação do sorriso ao longo do tempo.</p>
          </div>
          <div className={"reveal md:col-span-6 \x6dd:\x63ol-start-7"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <ul className={"\x62order-t \x62order-border"}>
              <li className={"flex items-center gap-4 \x62order-b \x62order-border py-5 text-[0.95rem] text-ink"}><svg className="size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Recuperação da estrutura dental</li>
              <li className={"flex items-center gap-4 \x62order-b \x62order-border py-5 text-[0.95rem] text-ink"}><svg className="size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Preservação de dentes naturais</li>
              <li className={"flex items-center gap-4 \x62order-b \x62order-border py-5 text-[0.95rem] text-ink"}><svg className="size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Melhora da mastigação</li>
              <li className={"flex items-center gap-4 \x62order-b \x62order-border py-5 text-[0.95rem] text-ink"}><svg className="size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Harmonização do sorriso</li>
              <li className={"flex items-center gap-4 \x62order-b \x62order-border py-5 text-[0.95rem] text-ink"}><svg className="size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Correção de pequenos detalhes</li>
              <li className={"flex items-center gap-4 \x62order-b \x62order-border py-5 text-[0.95rem] text-ink"}><svg className="size-4 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Mais confiança ao sorrir</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionOsPrincipaisTratamentosDa() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Tratamentos</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Os principais tratamentos da Dentística.</h2>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-6">
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10 lg:col-span-3"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">01</span>
            <h3 className="mt-12 text-[1.15rem] font-medium leading-snug tracking-tight">Clareamento Dental</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Ajuda a recuperar o brilho do sorriso de forma segura e planejada, respeitando as características e a sensibilidade de cada paciente.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10 lg:col-span-3"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">02</span>
            <h3 className="mt-12 text-[1.15rem] font-medium leading-snug tracking-tight">Restaurações Estéticas</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Reconstrução de dentes afetados por cáries, fraturas ou restaurações antigas, buscando devolver função, resistência e aparência natural.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10 lg:col-span-2"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">03</span>
            <h3 className="mt-12 text-[1.15rem] font-medium leading-snug tracking-tight">Facetas em Resina</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Indicadas para corrigir pequenos detalhes de formato, proporção, cor ou espaços entre os dentes, com planejamento individualizado e abordagem conservadora.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10 lg:col-span-2"} style={{ transitionDelay: "210ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">04</span>
            <h3 className="mt-12 text-[1.15rem] font-medium leading-snug tracking-tight">Reconstruções Dentárias</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Recuperação de dentes desgastados ou fraturados, preservando o máximo possível da estrutura dental.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10 lg:col-span-2"} style={{ transitionDelay: "280ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">05</span>
            <h3 className="mt-12 text-[1.15rem] font-medium leading-snug tracking-tight">Ajustes Estéticos do Sorriso</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Pequenas correções que podem melhorar a harmonia do sorriso sem modificar a identidade do paciente.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionComoFuncionaOTratamento() {
  return (
    <section className={"\x62g-offwhite py-24 md:py-32"}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Como funciona</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Como funciona o tratamento?</h2>
        </div>
        <ol className={"mt-16 \x62order-t \x62order-border"}>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>01</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-3">Avaliação</p>
            <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">Analisamos a saúde dos dentes, as necessidades do paciente e os detalhes que podem ser melhorados.</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>02</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-3">Planejamento</p>
            <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">Definimos o tratamento mais indicado, respeitando a estrutura dental, os objetivos do paciente e a naturalidade do sorriso.</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>03</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-3">Tratamento</p>
            <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">Realizamos os procedimentos com atenção aos detalhes, conforto e materiais adequados para cada situação.</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "210ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>04</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-3">Ajustes e acompanhamento</p>
            <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">Avaliamos o resultado, realizamos os ajustes necessários e orientamos sobre os cuidados para preservar o tratamento.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionResultadosQueRespeitamA() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className={"grid gap-10 md:grid-cols-12 \x6dd:\x69tems-center"}>
          <div className="reveal md:col-span-6" style={{ transitionDelay: "0ms" }} data-visible="true">
            <div className="grid grid-cols-2 gap-px bg-border">
              <div className="relative bg-background">
                <img className={"h-72 w-full object-cover md:h-96 \x67rayscale"} src="/site-assets/e68e443c30b70526.jpg" alt="Antes — restauração de diastema" width="1200" height="900" loading="lazy" />
                <span className={"eyebrow absolute top-4 left-4 rounded-lg \x62g-background/\x380 px-3 py-1 text-ink \x62ackdrop-blur"}>Antes</span>
              </div>
              <div className="relative bg-background">
                <img className="h-72 w-full object-cover md:h-96" src="/site-assets/e68e443c30b70526.jpg" alt="Depois — restauração de diastema" width="1200" height="900" loading="lazy" />
                <span className={"eyebrow absolute top-4 left-4 rounded-lg \x62g-background/\x380 px-3 py-1 text-ink \x62ackdrop-blur"}>Depois</span>
              </div>
            </div>
            <p className="eyebrow mt-4 text-muted-foreground">Antes / Depois — Restauração de diastema</p>
          </div>
          <div className={"reveal md:col-span-5 \x6dd:\x63ol-start-8"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Naturalidade</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Resultados que respeitam a sua identidade.</h2>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Um bom tratamento não deve transformar o paciente em outra pessoa. Deve valorizar suas características, corrigir aquilo que incomoda e manter o sorriso com aparência natural. Na NC Odontologia, cada detalhe é planejado de forma individual.</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Muitos pacientes chegam à NC Odontologia incomodados com pequenos detalhes do sorriso — manchas, desgastes, espaços ou formatos que os deixam inseguros. Com a Dentística — e todo o cuidado da equipe — devolvemos harmonia, naturalidade e autoestima, respeitando o seu jeito.</p>
            <p className={"mt-4 \x62order-l \x62order-lilac pl-5 text-sm leading-relaxed text-ink"}>Essa é a transformação que buscamos para cada paciente: não a perfeição, mas a confiança de se olhar no espelho e gostar do que vê.</p>
            <a className={"arrow-move inline-flex items-center gap-3 rounded-lg \x62g-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90 mt-10"} href="#agendar">Quero transformar meu sorriso<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionUmCuidadoAcolhedorEm() {
  return (
    <section className={"\x62g-offwhite py-24 md:py-32"}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className={"grid gap-8 md:grid-cols-12 \x6dd:\x69tems-end"}>
          <div className="reveal md:col-span-6" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Diferenciais</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Um cuidado acolhedor em todas as etapas.</h2>
          </div>
          <div className={"reveal md:col-span-5 \x6dd:\x63ol-start-8"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="text-sm leading-relaxed text-muted-foreground">Aqui, cada tratamento equilibra saúde, função e estética de acordo com os seus objetivos — sempre com um atendimento acolhedor, transparente e responsável em todas as etapas.</p>
          </div>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">01</span>
            <h3 className="mt-10 text-[1.1rem] font-medium tracking-tight">Planejamento personalizado</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Cada tratamento é pensado para as características e os objetivos únicos de cada paciente.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">02</span>
            <h3 className="mt-10 text-[1.1rem] font-medium tracking-tight">Naturalidade em cada resultado</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Buscamos sempre resultados que respeitem a identidade do seu sorriso.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">03</span>
            <h3 className="mt-10 text-[1.1rem] font-medium tracking-tight">Materiais de qualidade</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Utilizamos materiais reconhecidos por durabilidade e resultado estético.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">04</span>
            <h3 className="mt-10 text-[1.1rem] font-medium tracking-tight">Atendimento humanizado</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Você é ouvido e acompanhado em cada etapa do tratamento.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">05</span>
            <h3 className="mt-10 text-[1.1rem] font-medium tracking-tight">Preservação da estrutura dental</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Priorizamos abordagens conservadoras sempre que possível.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">06</span>
            <h3 className="mt-10 text-[1.1rem] font-medium tracking-tight">Acompanhamento próximo</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Seguimos com você além do consultório, orientando os cuidados necessários.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDVidasFrequentesSobre() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="reveal md:col-span-4" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Perguntas frequentes</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Dúvidas frequentes sobre Dentística</h2>
          </div>
          <div className={"reveal md:col-span-7 \x6dd:\x63ol-start-6"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <div className={"\x62order-t \x62order-border"}>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_d2aq_">O clareamento enfraquece os dentes?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_2d2aq_" hidden role="region" aria-labelledby="radix-_R_d2aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_l2aq_">O clareamento causa sensibilidade?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_2l2aq_" hidden role="region" aria-labelledby="radix-_R_l2aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_t2aq_">Quanto tempo dura uma restauração em resina?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_2t2aq_" hidden role="region" aria-labelledby="radix-_R_t2aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_152aq_">Facetas em resina desgastam os dentes?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_352aq_" hidden role="region" aria-labelledby="radix-_R_152aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_1d2aq_">Todas as manchas saem com clareamento?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_3d2aq_" hidden role="region" aria-labelledby="radix-_R_1d2aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_1l2aq_">Como saber qual tratamento é indicado para mim?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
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
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Resultados reais de quem confiou na NC Odontologia para cuidar do sorriso.</p>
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
            <p className="mt-8 text-sm leading-relaxed text-ink">“Atendimento impecável do início ao fim. Fiz restaurações e o resultado ficou super natural.”</p>
            <p className="eyebrow mt-8 text-muted-foreground">Rafa</p>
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
            <p className="mt-8 text-sm leading-relaxed text-ink">“Equipe atenciosa, explica tudo com calma. Meu clareamento ficou lindo e sem sensibilidade.”</p>
            <p className="eyebrow mt-8 text-muted-foreground">Vanessa Sousa</p>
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
            <p className="mt-8 text-sm leading-relaxed text-ink">“Me senti acolhida em todas as consultas. Hoje sorrio com muito mais confiança.”</p>
            <p className="eyebrow mt-8 text-muted-foreground">Gabriela Carlech</p>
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
            <p className="mt-8 text-sm leading-relaxed text-ink">“Profissionais cuidadosos e detalhistas. Recomendo de olhos fechados!”</p>
            <p className="eyebrow mt-8 text-muted-foreground">Jessica Rodrigues</p>
          </div>
        </div>
      </div>
    </section>
  );
}
