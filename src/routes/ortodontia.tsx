import { useState, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/ortodontia.css?raw";

export const Route = createFileRoute("/ortodontia")({
  head: () => ({ meta: [{ title: "Ortodontia em São Paulo | Aparelhos e Alinhadores — NC Odontologia" }] }),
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
          <ImportedSectionMuitoAlMDe />
          <ImportedSectionPorQueTratarO />
          <ImportedSectionPlanejamentoAntesDeQualquer />
          <ImportedSectionOpEsParaCada />
          <ImportedSectionDoPrimeiroContatoAo />
          <ImportedSectionTransformaEsConstruDas />
          <ImportedSectionPerguntasFrequentes />
          <section className="bg-background py-24 md:py-32">
            <div className="mx-auto max-w-[1400px] px-6 md:px-10">
              <div className={"grid gap-10 md:grid-cols-12 \x6dd:\x69tems-center"}>
                <div className="reveal md:col-span-5" style={{ transitionDelay: "0ms" }} data-visible="true">
                  <img className="aspect-[4/5] w-full object-cover" src="/site-assets/1afdcb6b277b7f97.jpg" alt="Retrato de profissional da equipe clínica da NC Odontologia" width="900" height="1100" loading="lazy" />
                </div>
                <div className={"reveal md:col-span-6 \x6dd:\x63ol-start-7"} style={{ transitionDelay: "80ms" }} data-visible="true">
                  <p className="eyebrow text-lilac">Quem cuida de você</p>
                  <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Um acompanhamento próximo do início ao fim</h2>
                  <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Nossa equipe conduz cada caso ortodôntico com diagnóstico criterioso e planejamento individual, explicando cada etapa em linguagem simples — para que você entenda exatamente o que está acontecendo com o seu sorriso.</p>
                  <p className="mt-6 text-sm leading-relaxed text-muted-foreground">São 18 anos de experiência clínica e mais de 20 mil pacientes atendidos, sempre com um atendimento humanizado e retornos regulares para manter o tratamento no caminho certo.</p>
                </div>
              </div>
            </div>
          </section>
          <ImportedSectionPorQueEscolherA />
          <section className={"relative overflow-hidden \x62g-lilac-wash py-28 md:py-36"} id="agendar">
            <div className={"pointer-events-none absolute -top-24 -left-16 size-72 \x62order \x62order-lilac-soft/\x360"} aria-hidden="true" />
            <div className={"pointer-events-none absolute -right-20 bottom-[-6rem] size-96 \x62order \x62order-lilac-soft/\x350"} aria-hidden="true" />
            <div className="relative mx-auto max-w-[1400px] px-6 text-center md:px-10">
              <div className="reveal" style={{ transitionDelay: "0ms" }} data-visible="true">
                <p className="eyebrow text-lilac">Agendamento</p>
                <h2 className={"mx-auto mt-8 max-w-[22ch] text-[2rem] font-medium leading-[1.12] tracking-tight \x6dd:\x74ext-[\x32.\x38rem]"}>Vamos alinhar o seu sorriso?</h2>
                <p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">Agende uma avaliação. Vamos analisar a sua mordida, explicar as opções de aparelho e indicar apenas o que realmente faz sentido para você.</p>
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

function ImportedSectionMuitoAlMDe() {
  return (
    <section className={"\x62order-b \x62order-border \x62g-offwhite"}>
      <div className={"mx-auto grid max-w-[1400px] gap-14 px-6 pt-20 pb-24 md:grid-cols-12 \x6dd:\x69tems-center md:px-10 md:pt-24 md:pb-28"}>
        <div className="md:col-span-6">
          <p className="eyebrow text-lilac">Ortodontia · NC Odontologia</p>
          <h1 className={"mt-7 max-w-[22ch] text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink \x73m:\x74ext-[\x32.\x34rem] \x6dd:\x74ext-[\x32.\x39rem]"}>Muito além de dentes alinhados. Um sorriso saudável para toda a vida.</h1>
          <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">A ortodontia cuida da saúde bucal como um todo: equilibra a mordida, melhora a mastigação, facilita a higiene e protege seus dentes do desgaste. Estética é a consequência natural de um tratamento bem planejado.</p>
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
            <img className="aspect-[4/5] w-full object-cover" src="/site-assets/eaaa459b971fc067.jpg" alt="Paciente sorrindo com dentes alinhados em clínica odontológica clara" width="1536" height="1920" />
            <div className={"absolute inset-0 \x62g-lilac/\x35"} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionPorQueTratarO() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className={"grid gap-8 md:grid-cols-12 \x6dd:\x69tems-end"}>
          <div className="reveal md:col-span-6" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Por que tratar</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Por que tratar o seu sorriso?</h2>
          </div>
          <div className={"reveal md:col-span-5 \x6dd:\x63ol-start-8"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="text-sm leading-relaxed text-muted-foreground">Dentes desalinhados vão muito além da aparência — eles afetam função, saúde e conforto no dia a dia.</p>
          </div>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">01</span>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Mastigação prejudicada</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Dentes desalinhados dificultam triturar bem os alimentos, sobrecarregando toda a digestão.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">02</span>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Acúmulo de placa</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Áreas de difícil acesso favorecem placa bacteriana, cáries e inflamação gengival.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">03</span>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Desgaste dos dentes</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Contatos irregulares provocam desgaste precoce do esmalte e fraturas ao longo do tempo.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "210ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">04</span>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Dores na mordida</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Mordida desequilibrada gera tensão muscular, dores de cabeça e desconforto na articulação.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "280ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">05</span>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Higiene mais difícil</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Escovação e fio dental deixam de ser eficazes quando os dentes estão apinhados.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "350ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">06</span>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Autoestima abalada</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Muitos pacientes evitam sorrir — e isso pesa na confiança do dia a dia.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionPlanejamentoAntesDeQualquer() {
  return (
    <section className={"\x62g-offwhite py-24 md:py-32"}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Como funciona o tratamento</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Planejamento antes de qualquer aparelho</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Cada tratamento ortodôntico é conduzido em etapas bem definidas, com clareza sobre o que será feito e por quê.</p>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">01</span>
            <h3 className="mt-12 text-[1.15rem] font-medium tracking-tight">Diagnóstico</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Avaliação clínica completa, exames e análise da mordida antes de qualquer indicação.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">02</span>
            <h3 className="mt-12 text-[1.15rem] font-medium tracking-tight">Planejamento</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Definição do aparelho ideal, das etapas e do tempo estimado para o seu caso.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "160ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">03</span>
            <h3 className="mt-12 text-[1.15rem] font-medium tracking-tight">Acompanhamento</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Consultas periódicas de ajuste, com evolução monitorada de perto a cada retorno.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "240ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">04</span>
            <h3 className="mt-12 text-[1.15rem] font-medium tracking-tight">Colaboração</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Orientações claras de higiene e uso — o resultado é construído em conjunto.</p>
          </div>
        </div>
        <div className="reveal mt-12" style={{ transitionDelay: "120ms" }} data-visible="true">
          <p className={"max-w-3xl \x62order-l \x62order-lilac pl-6 text-sm leading-relaxed text-muted-foreground"}>Nenhum aparelho é indicado sem diagnóstico. O plano é sempre individual — e construído com a sua colaboração.</p>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionOpEsParaCada() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className={"grid gap-8 md:grid-cols-12 \x6dd:\x69tems-end"}>
          <div className="reveal md:col-span-6" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Tipos de aparelho</p>
            <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Opções para cada rotina e cada caso</h2>
          </div>
          <div className={"reveal md:col-span-5 \x6dd:\x63ol-start-8"} style={{ transitionDelay: "80ms" }} data-visible="true">
            <p className="text-sm leading-relaxed text-muted-foreground">Conheça os aparelhos que oferecemos. Na avaliação, indicamos aquele que realmente faz sentido para o seu tratamento.</p>
          </div>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow text-muted-foreground">01</span>
              <span className={"eyebrow rounded-lg \x62order \x62order-lilac/\x330 px-3 py-1 text-[0.55rem] text-accent-foreground"}>Mais popular</span>
            </div>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Aparelho Fixo Metálico</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Eficiente e versátil, resolve desde casos simples até correções complexas com excelente custo-benefício.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow text-muted-foreground">02</span>
              <span className={"eyebrow rounded-lg \x62order \x62order-lilac/\x330 px-3 py-1 text-[0.55rem] text-accent-foreground"}>Mais discreto</span>
            </div>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Aparelho Fixo Estético</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Braquetes translúcidos que se aproximam da cor do dente, mantendo a eficiência do fixo com discrição.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow text-muted-foreground">03</span>
              <span className={"eyebrow rounded-lg \x62order \x62order-lilac/\x330 px-3 py-1 text-[0.55rem] text-accent-foreground"}>Uso pontual</span>
            </div>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Aparelho Removível</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Indicado para correções específicas, fases de crescimento e manutenção de resultados já conquistados.</p>
          </div>
          <div className={"reveal group bg-background p-8 transition-colors duration-500 \x68over:\x62g-lilac-wash md:p-10"} style={{ transitionDelay: "210ms" }} data-visible="true">
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow text-muted-foreground">04</span>
              <span className={"eyebrow rounded-lg \x62order \x62order-lilac/\x330 px-3 py-1 text-[0.55rem] text-accent-foreground"}>Máximo conforto</span>
            </div>
            <h3 className="mt-14 text-[1.15rem] font-medium leading-snug tracking-tight">Alinhadores Transparentes</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Placas removíveis e praticamente invisíveis, planejadas digitalmente para conforto e liberdade no dia a dia.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDoPrimeiroContatoAo() {
  return (
    <section className={"\x62g-offwhite py-24 md:py-32"}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Passo a passo</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Do primeiro contato ao sorriso novo</h2>
        </div>
        <ol className={"mt-16 \x62order-t \x62order-border"}>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>01</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-10">Avaliação e diagnóstico do seu caso</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "70ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>02</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-10">Planejamento do tratamento e escolha do aparelho</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "140ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>03</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-10">Instalação com orientações completas</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "210ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>04</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-10">Acompanhamento e ajustes periódicos</p>
          </li>
          <li className={"reveal group grid items-baseline gap-4 \x62order-b \x62order-border py-8 md:grid-cols-12 md:py-10"} style={{ transitionDelay: "280ms" }} data-visible="true">
            <span className={"font-display text-[1.6rem] font-medium leading-none text-lilac-soft transition-colors duration-500 \x67roup-hover:\x74ext-lilac md:col-span-2"}>05</span>
            <p className="text-[1.05rem] font-medium tracking-tight text-ink md:col-span-10">Contenção para manter o resultado</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionTransformaEsConstruDas() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className={"grid gap-10 md:grid-cols-12 \x6dd:\x69tems-center"}>
          <div className="reveal md:col-span-5" style={{ transitionDelay: "0ms" }} data-visible="true">
            <p className="eyebrow text-lilac">Resultados reais</p>
            <h2 className={"mt-6 max-w-[22ch] text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Transformações construídas etapa por etapa</h2>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">Cada paciente conta uma história diferente: mordida reequilibrada, mastigação mais eficiente, higiene facilitada e a confiança de sorrir sem pensar duas vezes.</p>
            <ul className="mt-8 grid gap-3">
              <li className="flex items-center gap-3 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Mordida funcional e equilibrada</li>
              <li className="flex items-center gap-3 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Dentes alinhados com aparência natural</li>
              <li className="flex items-center gap-3 text-sm text-ink"><svg className="size-3.5 shrink-0 text-lilac" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Resultado mantido com contenção</li>
            </ul>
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
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_cuaq_">O aparelho dói?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_2cuaq_" hidden role="region" aria-labelledby="radix-_R_cuaq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_kuaq_">Quanto tempo dura o tratamento?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_2kuaq_" hidden role="region" aria-labelledby="radix-_R_kuaq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_suaq_">Adulto pode usar aparelho?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_2suaq_" hidden role="region" aria-labelledby="radix-_R_suaq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_14uaq_">Vou precisar extrair dentes?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_34uaq_" hidden role="region" aria-labelledby="radix-_R_14uaq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_1cuaq_">O tratamento pode ser parcelado?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_3cuaq_" hidden role="region" aria-labelledby="radix-_R_1cuaq_" />
              </div>
              <div className={"\x62order-b \x62order-border"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-6 text-left text-[0.95rem] font-medium tracking-tight text-ink \x68over:\x6eo-underline"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_1kuaq_">Preciso usar contenção depois?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_3kuaq_" hidden role="region" aria-labelledby="radix-_R_1kuaq_" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionPorQueEscolherA() {
  return (
    <section className={"\x62g-offwhite py-24 md:py-32"}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="reveal max-w-2xl" style={{ transitionDelay: "0ms" }} data-visible="true">
          <p className="eyebrow text-lilac">Diferenciais</p>
          <h2 className={"mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight \x6dd:\x74ext-[\x32.\x35rem]"}>Por que escolher a NC Odontologia?</h2>
        </div>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "0ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">01</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Planejamento personalizado para cada caso</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "60ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">02</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Diagnóstico criterioso antes de indicar</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "120ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">03</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Atendimento próximo e humanizado</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "180ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">04</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Acompanhamento contínuo da evolução</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "240ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">05</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">18 anos de experiência clínica</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "300ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">06</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Mais de 20 mil pacientes atendidos</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "360ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">07</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Materiais e aparelhos de alta qualidade</h3>
          </div>
          <div className={"reveal bg-background px-8 py-10 transition-colors duration-500 \x68over:\x62g-lilac-wash"} style={{ transitionDelay: "420ms" }} data-visible="true">
            <span className="eyebrow text-muted-foreground">08</span>
            <h3 className="mt-8 text-[1rem] font-medium leading-snug tracking-tight">Transparência em prazos e valores</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
