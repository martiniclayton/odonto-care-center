import { useState, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/harmonizacao-facial.css?raw";

export const Route = createFileRoute("/harmonizacao-facial")({
  head: () => ({ meta: [{ title: "Harmonização Facial em São Paulo | NC Odontologia" }] }),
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
            <a className={"rounded-lg \x62order \x62order-lilac/\x340 \x62g-lilac-wash px-5 py-2.5 text-[0.8rem] tracking-[0.01em] text-accent-foreground transition-all duration-400 \x68over:\x62g-lilac hover:text-primary-foreground"} href="#agendar">Agendar consulta</a>
          </div>
        </header>
        <main>
          <ImportedSectionSuaBelezaContinuaSendo />
          <section className="bg-background py-24 md:py-32">
            <div className="mx-auto max-w-[1400px] px-6 md:px-10">
              <div className="grid gap-10 md:grid-cols-12">
                <div className="reveal md:col-span-5" style={{ transitionDelay: "0ms" }} data-visible="true">
                  <p className="eyebrow text-lilac">Nossa filosofia</p>
                  <h2 className={"mt-6 max-w-[20ch] text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Naturalidade sempre será nossa prioridade.</h2>
                </div>
                <div className={"reveal md:col-span-6 \x6dd:\x63ol-start-7"} style={{ transitionDelay: "80ms" }} data-visible="true">
                  <p className="text-sm leading-relaxed text-muted-foreground">A melhor harmonização é a que ninguém percebe. Cuidamos para preservar seus traços e a sua identidade, com resultados naturais e harmônicos.</p>
                  <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Nosso objetivo nunca é transformar. É realçar. É suavizar. É devolver equilíbrio. É fazer com que você continue sendo você. Apenas na sua melhor versão.</p>
                </div>
              </div>
            </div>
          </section>
          <ImportedSectionNenhumProcedimentoSemAvalia />
          <ImportedSectionOQuePodemosTratar />
          <ImportedSectionCadaSoluOPensada />
          <ImportedSectionUmaJornadaTranquilaDo />
          <ImportedSectionMaisDoQueUm />
          <section className="bg-background py-24 md:py-32">
            <div className="mx-auto max-w-[1400px] px-6 md:px-10">
              <div className={"grid gap-10 md:grid-cols-12 \x6dd:\x69tems-center"}>
                <div className="reveal md:col-span-5" style={{ transitionDelay: "0ms" }} data-visible="true">
                  <p className="eyebrow text-lilac">Resultados</p>
                  <h2 className={"mt-6 max-w-[22ch] text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Resultados que respeitam a sua identidade.</h2>
                  <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">Um bom tratamento não deve transformar o paciente em outra pessoa. Deve valorizar suas características, corrigir aquilo que incomoda e manter o sorriso com aparência natural.</p>
                </div>
                <div className="reveal md:col-span-7" style={{ transitionDelay: "80ms" }} data-visible="true">
                  <div className="relative overflow-hidden">
                    <img className="h-72 w-full object-cover md:h-[26rem]" src="/site-assets/e68e443c30b70526.jpg" alt="Detalhe arquitetônico claro com linha em lilás na clínica NC Odontologia" width="1200" height="900" loading="lazy" />
                    <div className={"absolute inset-0 \x62g-lilac/\x38"} aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </section>
          <ImportedSectionPerguntasFrequentes />
          <ImportedSectionResultadosReaisHistRias />
          <ImportedSectionConheAQuemVai />
          <ImportedSectionPorQueEscolherA />
          <section className={"relative overflow-hidden \x62g-lilac-wash py-28 md:py-36"} id="agendar">
            <div className={"pointer-events-none absolute -top-24 -left-16 size-72 \x62order \x62order-lilac-soft/\x360"} aria-hidden="true" />
            <div className={"pointer-events-none absolute -right-20 bottom-[-6rem] size-96 \x62order \x62order-lilac-soft/\x350"} aria-hidden="true" />
            <div className="relative mx-auto max-w-[1400px] px-6 text-center md:px-10">
              <div className="reveal" style={{ transitionDelay: "0ms" }} data-visible="true">
                <p className="eyebrow text-lilac">Agendamento</p>
                <h2 className={"mx-auto mt-8 max-w-[22ch] text-[2rem] font-medium leading-[1.12] tracking-tight \x6dd:\x74ext-[\x32.\x38rem]"}>Vamos conversar sobre o seu rosto?</h2>
                <p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">Agende uma avaliação. Vamos entender suas expectativas e indicar somente aquilo que realmente faz sentido para você.</p>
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

function ImportedSectionSuaBelezaContinuaSendo() {
  return (
    <section className={"\x62order-b \x62order-border \x62g-offwhite"}>
      <div className={"mx-auto grid max-w-[1400px] gap-14 px-6 pt-20 pb-24 md:grid-cols-12 \x6dd:\x69tems-center md:px-10 md:pt-24 md:pb-28"}>
        <div className="md:col-span-6">
          <p className="eyebrow text-lilac">Harmonização Facial · NC Odontologia</p>
          <h1 className={"mt-7 max-w-[22ch] text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink \x73m:\x74ext-[\x32.\x34rem] \x6dd:\x74ext-[\x32.\x39rem]"}>Sua beleza continua sendo sua. Apenas mais leve, equilibrada e natural.</h1>
          <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">Na NC Odontologia, acreditamos que harmonização facial não é mudar quem você é. É valorizar seus traços, respeitar sua identidade e proporcionar resultados naturais para que você se sinta ainda mais confiante.</p>
          <div className="mt-10">
            <a className={"arrow-move inline-flex items-center gap-3 rounded-lg \x62g-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90"} href="#agendar">Agendar minha avaliação<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
          </div>
          <div className={"mt-14 grid max-w-md grid-cols-2 \x62order-t \x62order-border pt-8"}>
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
            <img className="aspect-[4/5] w-full object-cover md:aspect-[4/5]" src="/site-assets/181cdf585b0371aa.jpg" alt="Perfil sereno de paciente em luz natural, representando resultados naturais em harmonização facial" width="1920" height="1280" />
            <div className={"absolute inset-0 \x62g-lilac/\x35"} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionNenhumProcedimentoSemAvalia() {
  return (
    <section className={"\x62g-offwhite py-24 md:py-32"}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Planejamento individual</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Nenhum procedimento sem avaliação individual</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Nenhuma indicação é feita por padrão. Cada decisão nasce de um processo bem conduzido, com atenção em cada etapa:</p>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">01</span>
            <h3 className="mt-12 text-[1.15rem] font-medium tracking-tight">Escuta</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Entender suas expectativas e o que te fez buscar a avaliação.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">02</span>
            <h3 className="mt-12 text-[1.15rem] font-medium tracking-tight">Avaliação</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Analisar sua anatomia facial com atenção técnica e olhar clínico.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "160ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">03</span>
            <h3 className="mt-12 text-[1.15rem] font-medium tracking-tight">Planejamento</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Definir exatamente o que faz sentido para o seu rosto, e o que não faz.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "240ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">04</span>
            <h3 className="mt-12 text-[1.15rem] font-medium tracking-tight">Acompanhamento</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Ajustar o cuidado ao longo do caminho, sempre que necessário.</p>
          </div>
        </div>
        <div className="reveal mt-12" style={{ transitionDelay: "120ms" }} data-visible="true">
          <p className={"max-w-3xl \x62order-l \x62order-lilac pl-6 text-sm leading-relaxed text-muted-foreground"}>Por isso, na NC Odontologia, cada plano de harmonização é individual — nunca dois rostos recebem o mesmo tratamento.</p>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionOQuePodemosTratar() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className={"grid gap-8 md:grid-cols-12 \x6dd:\x69tems-end"}>
          <div className="reveal md:col-span-6" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">O que tratamos</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>O que podemos tratar?</h2>
          </div>
          <div className={"reveal md:col-span-5 \x6dd:\x63ol-start-8"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="text-sm leading-relaxed text-muted-foreground">Cada rosto tem suas próprias necessidades. Conheça as principais queixas que a harmonização facial pode tratar, sempre com planejamento individual.</p>
          </div>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          <div className={"reveal group flex items-center justify-between gap-4 bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <h3 className="text-[1.05rem] font-medium tracking-tight">Rugas de expressão</h3>
            <span className={"h-px w-6 \x62g-lilac-soft transition-all duration-500 \x67roup-hover:\x77-10"} aria-hidden="true" />
          </div>
          <div className={"reveal group flex items-center justify-between gap-4 bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "60ms" }} data-visible="true">
            <h3 className="text-[1.05rem] font-medium tracking-tight">Assimetrias</h3>
            <span className={"h-px w-6 \x62g-lilac-soft transition-all duration-500 \x67roup-hover:\x77-10"} aria-hidden="true" />
          </div>
          <div className={"reveal group flex items-center justify-between gap-4 bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "120ms" }} data-visible="true">
            <h3 className="text-[1.05rem] font-medium tracking-tight">Perda de volume</h3>
            <span className={"h-px w-6 \x62g-lilac-soft transition-all duration-500 \x67roup-hover:\x77-10"} aria-hidden="true" />
          </div>
          <div className={"reveal group flex items-center justify-between gap-4 bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "180ms" }} data-visible="true">
            <h3 className="text-[1.05rem] font-medium tracking-tight">Lábios</h3>
            <span className={"h-px w-6 \x62g-lilac-soft transition-all duration-500 \x67roup-hover:\x77-10"} aria-hidden="true" />
          </div>
          <div className={"reveal group flex items-center justify-between gap-4 bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "240ms" }} data-visible="true">
            <h3 className="text-[1.05rem] font-medium tracking-tight">Contorno facial</h3>
            <span className={"h-px w-6 \x62g-lilac-soft transition-all duration-500 \x67roup-hover:\x77-10"} aria-hidden="true" />
          </div>
          <div className={"reveal group flex items-center justify-between gap-4 bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "300ms" }} data-visible="true">
            <h3 className="text-[1.05rem] font-medium tracking-tight">Flacidez</h3>
            <span className={"h-px w-6 \x62g-lilac-soft transition-all duration-500 \x67roup-hover:\x77-10"} aria-hidden="true" />
          </div>
          <div className={"reveal group flex items-center justify-between gap-4 bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "360ms" }} data-visible="true">
            <h3 className="text-[1.05rem] font-medium tracking-tight">Envelhecimento</h3>
            <span className={"h-px w-6 \x62g-lilac-soft transition-all duration-500 \x67roup-hover:\x77-10"} aria-hidden="true" />
          </div>
          <div className={"hidden \x62g-offwhite \x6cg:\x62lock"} />
        </div>
      </div>
    </section>
  );
}

function ImportedSectionCadaSoluOPensada() {
  return (
    <section className={"\x62g-offwhite py-24 md:py-32"}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className={"grid gap-8 md:grid-cols-12 \x6dd:\x69tems-end"}>
          <div className="reveal md:col-span-6" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Nossas soluções</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Cada solução, pensada para o seu rosto</h2>
          </div>
          <div className={"reveal md:col-span-5 \x6dd:\x63ol-start-8"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="text-sm leading-relaxed text-muted-foreground">Conheça as principais soluções da harmonização facial e o que cada uma pode fazer pelo seu rosto.</p>
          </div>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow text-muted-foreground">01</span>
              <span className={"eyebrow rounded-lg \x62order \x62order-lilac/\x330 px-3 py-1 text-[0.55rem] text-accent-foreground"}>Mais popular</span>
            </div>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Toxina Botulínica</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Suaviza linhas de expressão enquanto preserva a naturalidade do seu rosto.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow text-muted-foreground">02</span>
              <span className={"eyebrow rounded-lg \x62order \x62order-lilac/\x330 px-3 py-1 text-[0.55rem] text-accent-foreground"}>Volume e contorno</span>
            </div>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Preenchimento com Ácido Hialurônico</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Recupera volume perdido e melhora a harmonia facial com equilíbrio.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow text-muted-foreground">03</span>
              <span className={"eyebrow rounded-lg \x62order \x62order-lilac/\x330 px-3 py-1 text-[0.55rem] text-accent-foreground"}>Sem cirurgia</span>
            </div>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Rinomodelação</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Ajusta pequenos detalhes do nariz com sutileza, respeitando a harmonia natural do seu rosto.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "210ms" }} data-visible="true">
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow text-muted-foreground">04</span>
              <span className={"eyebrow rounded-lg \x62order \x62order-lilac/\x330 px-3 py-1 text-[0.55rem] text-accent-foreground"}>Lifting sem bisturi</span>
            </div>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Fios de PDO</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Auxiliam na sustentação dos tecidos e estimulam colágeno de forma progressiva.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "280ms" }} data-visible="true">
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow text-muted-foreground">05</span>
              <span className={"eyebrow rounded-lg \x62order \x62order-lilac/\x330 px-3 py-1 text-[0.55rem] text-accent-foreground"}>Hidratação profunda</span>
            </div>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Microagulhamento com Ativos</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Devolve viço e luminosidade à pele, com um cuidado leve e contínuo.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "350ms" }} data-visible="true">
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow text-muted-foreground">06</span>
              <span className={"eyebrow rounded-lg \x62order \x62order-lilac/\x330 px-3 py-1 text-[0.55rem] text-accent-foreground"}>Estimulação de colágeno</span>
            </div>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Bioestimulador de Colágeno</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Estimula naturalmente a produção de colágeno para melhorar firmeza e qualidade da pele.</p>
          </div>
        </div>
        <div className="reveal mt-16" style={{ transitionDelay: "120ms" }} data-visible="true">
          <a className={"arrow-move inline-flex items-center gap-3 rounded-lg \x62g-ink px-7 py-3.5 text-[0.8rem] tracking-[0.02em] text-background transition-opacity duration-400 hover:opacity-90"} href="#agendar">Quero descobrir quais procedimentos são ideais para mim<svg className="arrow size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionUmaJornadaTranquilaDo() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Como funciona</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Uma jornada tranquila, do primeiro contato ao resultado</h2>
        </div>
        <ol className={"mt-16 \x62order-t \x62order-border"}>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>01</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-10">Conhecemos você</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>02</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-10">Entendemos suas expectativas</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>03</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-10">Realizamos uma avaliação completa</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "210ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>04</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-10">Planejamos o tratamento</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "280ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>05</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-10">Executamos apenas aquilo que realmente faz sentido para você</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionMaisDoQueUm() {
  return (
    <section className={"\x62g-offwhite py-24 md:py-32"}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="reveal md:col-span-6" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Naturalidade em primeiro lugar</p>
            <h2 className={"mt-6 max-w-[24ch] text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Mais do que um procedimento: uma nova forma de se sentir</h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">Dentistas especializados em harmonização facial têm formação profunda em anatomia orofacial — o que garante mais segurança, precisão e resultados que respeitam sua individualidade.</p>
          </div>
          <div className="reveal md:col-span-6" style={{ transitionDelay: "80ms" }} data-visible="true">
            <ul className="grid gap-px bg-border sm:grid-cols-2">
              <li className="flex items-center gap-3 bg-background px-6 py-5 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Aparência mais descansada</li>
              <li className="flex items-center gap-3 bg-background px-6 py-5 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Expressão mais leve</li>
              <li className="flex items-center gap-3 bg-background px-6 py-5 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Valorização da beleza natural</li>
              <li className="flex items-center gap-3 bg-background px-6 py-5 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Prevenção do envelhecimento</li>
              <li className="flex items-center gap-3 bg-background px-6 py-5 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Equilíbrio facial</li>
              <li className="flex items-center gap-3 bg-background px-6 py-5 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Mais autoestima</li>
              <li className="flex items-center gap-3 bg-background px-6 py-5 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Mais confiança</li>
              <li className="flex items-center gap-3 bg-background px-6 py-5 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Resultados discretos</li>
            </ul>
          </div>
        </div>
        <div className="reveal mt-12" style={{ transitionDelay: "120ms" }} data-visible="true">
          <p className={"max-w-3xl \x62order-l \x62order-lilac pl-6 text-sm leading-relaxed text-muted-foreground"}>O dentista é o profissional mais habilitado para realizar harmonização facial — com domínio total da anatomia da face e dos tecidos ao redor da boca.</p>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionPerguntasFrequentes() {
  return (
    <section className={"\x62g-offwhite py-24 md:py-32"}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="reveal md:col-span-4" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Dúvidas frequentes</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Perguntas Frequentes</h2>
          </div>
          <div className={"reveal md:col-span-7 \x6dd:\x63ol-start-6"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <div className={"\x62order-t \x62order-border"}>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_d6aq_">Vou ficar com o rosto artificial?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_4d6aq_" hidden role="region" aria-labelledby="radix-_R_d6aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_l6aq_">A toxina botulínica deixa a expressão travada?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_4l6aq_" hidden role="region" aria-labelledby="radix-_R_l6aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_t6aq_">Quanto tempo dura o resultado?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_4t6aq_" hidden role="region" aria-labelledby="radix-_R_t6aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_156aq_">Dói?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_556aq_" hidden role="region" aria-labelledby="radix-_R_156aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_1d6aq_">Existe uma idade ideal para começar?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_5d6aq_" hidden role="region" aria-labelledby="radix-_R_1d6aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_1l6aq_">Posso fazer apenas a toxina botulínica?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_5l6aq_" hidden role="region" aria-labelledby="radix-_R_1l6aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_1t6aq_">Como sei qual tratamento é o certo para mim?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_5t6aq_" hidden role="region" aria-labelledby="radix-_R_1t6aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_256aq_">Em quanto tempo vejo o resultado?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_656aq_" hidden role="region" aria-labelledby="radix-_R_256aq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_2d6aq_">Como é a recuperação?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_6d6aq_" hidden role="region" aria-labelledby="radix-_R_2d6aq_" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionResultadosReaisHistRias() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Depoimentos</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Resultados reais, histórias reais</h2>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2">
          <div className="reveal" style={{ transitionDelay: "0ms" }} data-visible="true">
            <figure className={"h-full bg-background p-8 transition-colors duration-500 \x68over:\x62g-offwhite md:p-10"}>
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
              <blockquote className="mt-6 text-sm leading-relaxed text-muted-foreground">“Resultado muito natural e um atendimento atencioso do começo ao fim. Me senti segura em cada etapa.”</blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className={"flex size-9 items-center justify-center rounded-full \x62g-lilac-wash text-[0.65rem] tracking-[0.1em] text-accent-foreground"}>CC</span>
                <span className="text-sm text-ink">Carla Coutinho</span>
              </figcaption>
            </figure>
          </div>
          <div className="reveal" style={{ transitionDelay: "80ms" }} data-visible="true">
            <figure className={"h-full bg-background p-8 transition-colors duration-500 \x68over:\x62g-offwhite md:p-10"}>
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
              <blockquote className="mt-6 text-sm leading-relaxed text-muted-foreground">“Explicaram tudo com muita clareza e indicaram somente o que eu realmente precisava. Amei o resultado.”</blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className={"flex size-9 items-center justify-center rounded-full \x62g-lilac-wash text-[0.65rem] tracking-[0.1em] text-accent-foreground"}>SF</span>
                <span className="text-sm text-ink">Sara de Freitas Silva</span>
              </figcaption>
            </figure>
          </div>
          <div className="reveal" style={{ transitionDelay: "160ms" }} data-visible="true">
            <figure className={"h-full bg-background p-8 transition-colors duration-500 \x68over:\x62g-offwhite md:p-10"}>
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
              <blockquote className="mt-6 text-sm leading-relaxed text-muted-foreground">“Profissionalismo e cuidado impecáveis. Minha expressão ficou mais leve, sem parecer artificial.”</blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className={"flex size-9 items-center justify-center rounded-full \x62g-lilac-wash text-[0.65rem] tracking-[0.1em] text-accent-foreground"}>EF</span>
                <span className="text-sm text-ink">Erika Fagundes</span>
              </figcaption>
            </figure>
          </div>
          <div className="reveal" style={{ transitionDelay: "240ms" }} data-visible="true">
            <figure className={"h-full bg-background p-8 transition-colors duration-500 \x68over:\x62g-offwhite md:p-10"}>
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
              <blockquote className="mt-6 text-sm leading-relaxed text-muted-foreground">“Ambiente acolhedor e um planejamento muito bem feito. Saí confiante e muito satisfeita.”</blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className={"flex size-9 items-center justify-center rounded-full \x62g-lilac-wash text-[0.65rem] tracking-[0.1em] text-accent-foreground"}>RF</span>
                <span className="text-sm text-ink">Raquel De Freitas Silva</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionConheAQuemVai() {
  return (
    <section className={"\x62g-offwhite py-24 md:py-32"}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className={"grid gap-10 md:grid-cols-12 \x6dd:\x69tems-center"}>
          <div className="reveal md:col-span-5" style={{ transitionDelay: "0ms" }} data-visible="true">
            <img className="aspect-[4/5] w-full object-cover" src="/site-assets/3d33d1ef4eb8f7d6.jpg" alt="Retrato do Dr. Ygor, cirurgião-dentista da NC Odontologia" width="900" height="1100" loading="lazy" />
          </div>
          <div className={"reveal md:col-span-6 \x6dd:\x63ol-start-7"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Quem cuida de você</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Conheça quem vai cuidar do seu tratamento</h2>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">O Dr. Ygor conduz pessoalmente cada avaliação de harmonização facial, unindo domínio da anatomia orofacial a um planejamento minucioso. Cada indicação nasce da escuta atenta e da análise técnica do seu rosto — nunca de protocolos padronizados.</p>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Seu compromisso é com a naturalidade: procedimentos discretos, doses individualizadas e resultados que preservam a sua expressão e a sua identidade.</p>
            <ul className="mt-8 grid gap-3">
              <li className="flex items-center gap-3 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Especialização em harmonização orofacial</li>
              <li className="flex items-center gap-3 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Planejamento individual para cada rosto</li>
              <li className="flex items-center gap-3 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Resultados naturais e discretos</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionPorQueEscolherA() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Diferenciais</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Por que escolher a NC Odontologia?</h2>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">01</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">18 anos de experiência clínica</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "60ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">02</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Mais de 20 mil pacientes atendidos</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "120ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">03</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Avaliação individual obrigatória</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "180ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">04</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Planejamento personalizado para cada rosto</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "240ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">05</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Domínio da anatomia orofacial</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "300ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">06</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Produtos e materiais de alta qualidade</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "360ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">07</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Protocolos rigorosos de segurança</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "420ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">08</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Acompanhamento contínuo do resultado</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
