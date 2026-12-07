import { createFileRoute } from "@tanstack/react-router";

const whatsappUrl = (subject: string) =>
  `https://wa.me/5500000000000?text=${encodeURIComponent(
    `Olá! Vim pelo site e quero agendar uma avaliação para conversar sobre ${subject}.`,
  )}`;

const protocols = [
  {
    name: "Harmonização Facial",
    image: "/media/tratamentos/harmonizacao-facial.jpg",
    description:
      "Planejamento individual para valorizar proporções e preservar a naturalidade dos seus traços.",
  },
  {
    name: "Luz Intensa Pulsada",
    image: "/media/tratamentos/luz-intensa-pulsada.jpg",
    description:
      "Tecnologia que pode auxiliar no cuidado com o tom e a aparência da pele, após avaliação.",
  },
  {
    name: "Fios de PDO",
    image: "/media/tratamentos/fios-pdo.jpg",
    description:
      "Fios absorvíveis indicados conforme as necessidades de sustentação e o planejamento individual.",
  },
  {
    name: "Ultrassom Microfocado",
    image: "/media/tratamentos/ultrassom-microfocado.jpg",
    description:
      "Tecnologia não invasiva que pode contribuir para firmeza e definição, conforme avaliação clínica.",
  },
  {
    name: "Skinbooster",
    image: "/media/tratamentos/skinbooster.jpg",
    description:
      "Cuidado voltado à hidratação profunda e à qualidade da pele, sem foco em alterar volumes.",
  },
  {
    name: "Bioestimuladores de Colágeno",
    image: "/media/tratamentos/bioestimuladores.jpg",
    description: "Estímulo progressivo de colágeno para apoiar a firmeza e a qualidade da pele.",
  },
  {
    name: "Preenchimento",
    image: "/media/tratamentos/preenchimento.jpg",
    description:
      "Reposição pontual de volume, planejada para respeitar a harmonia e as características do rosto.",
  },
];

const results = [
  {
    label: "Harmonização facial",
    title: "Harmonização facial — equilíbrio e contorno",
    image: "/media/tratamentos/harmonizacao-facial.jpg",
    alt: "Imagem ilustrativa de harmonização facial",
  },
  {
    label: "Bioestimuladores de colágeno",
    title: "Bioestimuladores — estímulo gradual de colágeno",
    image: "/media/tratamentos/bioestimuladores.jpg",
    alt: "Imagem ilustrativa de bioestimuladores de colágeno",
  },
  {
    label: "Ultrassom microfocado",
    title: "Ultrassom microfocado — firmeza e definição",
    image: "/media/tratamentos/ultrassom-microfocado.jpg",
    alt: "Imagem ilustrativa de tratamento facial com ultrassom",
  },
  {
    label: "Preenchimento",
    title: "Preenchimento — sustentação e proporções",
    image: "/media/tratamentos/preenchimento.jpg",
    alt: "Imagem ilustrativa de preenchimento facial",
  },
];

export const Route = createFileRoute("/tratamentos-faciais")({
  head: () => {
    const title = "Tratamentos Faciais | Clínica Estética";
    const description =
      "Conheça os tratamentos faciais da Clínica Estética e agende uma avaliação individualizada.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
      ],
    };
  },
  staticData: { importedDocument: { html: { lang: "pt-BR" } } },
  component: FacialTreatmentsPage,
});

function FacialTreatmentsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-20 max-w-[1400px] flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-10">
          <a
            className="flex items-baseline gap-2 text-foreground"
            href="/"
            aria-label="Clínica Estética - início"
          >
            <span className="font-display text-[1.35rem] font-medium leading-none tracking-tight">
              CE
            </span>
            <span className="hidden text-[0.55rem] tracking-widest text-primary sm:block">
              CLÍNICA ESTÉTICA
            </span>
          </a>
          <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
            <a
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
              href="#inicio"
            >
              Início
            </a>
            <a
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
              href="#conceito-facial"
            >
              Como pensamos
            </a>
            <a
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
              href="#protocolos-faciais"
            >
              Tratamentos
            </a>
            <a
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
              href="#primeira-avaliacao"
            >
              Avaliação
            </a>
          </nav>
          <a
            className="rounded-lg border border-primary/30 bg-primary/10 px-5 py-2.5 text-center text-[0.8rem] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            href={whatsappUrl("tratamentos faciais")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Agendar avaliação
          </a>
        </div>
      </header>

      <main>
        <section id="inicio" className="border-b border-border bg-secondary/30">
          <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 pb-16 pt-8 md:grid-cols-12 md:px-10 md:pb-24 md:pt-14">
            <div className="md:col-span-6">
              <p className="text-xs uppercase tracking-[0.16em] text-primary">
                Estética facial · avaliação individualizada
              </p>
              <h1 className="mt-6 max-w-[20ch] font-display text-4xl font-medium leading-tight tracking-tight md:text-5xl">
                Tratamentos faciais com naturalidade e precisão.
              </h1>
              <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
                Um cuidado personalizado para a qualidade da pele, firmeza e harmonia — respeitando
                suas expressões e o ritmo natural de cada fase.
              </p>
              <div className="mt-9 flex flex-wrap gap-4 max-md:justify-center">
                <a
                  className="inline-flex items-center justify-center rounded-lg bg-foreground px-7 py-3.5 text-[0.82rem] text-background transition-colors hover:bg-primary"
                  href={whatsappUrl("tratamentos faciais")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Agendar pelo WhatsApp
                </a>
                <a
                  className="inline-flex items-center justify-center rounded-lg border border-border px-7 py-3.5 text-[0.82rem] text-foreground transition-colors hover:border-primary hover:text-primary"
                  href="#protocolos-faciais"
                >
                  Ver tratamentos
                </a>
              </div>
            </div>
            <div className="md:col-span-6">
              <img
                className="aspect-[4/3] w-full object-cover"
                src="/media/cuidados-faciais.jpg"
                alt="Cuidado facial em ambiente clínico"
                width="1200"
                height="900"
              />
            </div>
          </div>
        </section>

        <section id="resultados-faciais" className="border-b border-border">
          <h2 className="sr-only">Tratamentos faciais em destaque</h2>
          <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-2">
            {results.map((result) => (
              <article
                key={result.label}
                className="group relative aspect-[4/3] overflow-hidden bg-muted md:aspect-[5/4]"
              >
                <img
                  className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:brightness-110"
                  src={result.image}
                  alt={result.alt}
                  width="1200"
                  height="960"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/15 to-transparent transition-opacity duration-500 group-hover:opacity-65"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 text-background md:p-9">
                  <p className="text-[0.68rem] uppercase tracking-[0.16em] text-background/80">
                    {result.label}
                  </p>
                  <h3 className="font-display text-xl font-medium md:text-2xl">{result.title}</h3>
                </div>
              </article>
            ))}
          </div>
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-6 py-6 md:px-10 max-md:justify-center">
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              As imagens são ilustrativas. Indicações e resultados variam conforme cada paciente e
              dependem de avaliação clínica.
            </p>
            <a
              className="text-sm font-medium text-foreground transition-colors hover:text-primary"
              href="#primeira-avaliacao"
            >
              Agendar avaliação <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section id="conceito-facial" className="border-b border-border bg-secondary/40">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-12 px-6 py-16 md:px-10 md:py-28">
            <div className="grid items-end gap-6 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-primary">
                  Como pensamos o rosto
                </p>
                <h2 className="mt-5 max-w-[20ch] font-display text-3xl font-medium leading-tight md:text-4xl">
                  Cada rosto muda no seu próprio ritmo.
                </h2>
              </div>
              <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
                Antes de indicar qualquer protocolo, observamos anatomia, qualidade da pele e
                expressividade. O plano nasce da escuta e da análise clínica — nunca de fórmulas
                prontas.
              </p>
            </div>
            <div className="grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
              <article className="flex flex-col gap-3 py-7 md:pr-7">
                <span className="font-display text-sm text-muted-foreground">01</span>
                <h3 className="font-display text-xl font-medium">Sustentação estrutural</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Cuidado com os contornos e a firmeza, respeitando a arquitetura e as
                  características de cada rosto.
                </p>
              </article>
              <article className="flex flex-col gap-3 py-7 md:px-7">
                <span className="font-display text-sm text-muted-foreground">02</span>
                <h3 className="font-display text-xl font-medium">Harmonia e proporções</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Ajustes sutis e individualizados para valorizar traços sem apagar a identidade.
                </p>
              </article>
              <article className="flex flex-col gap-3 py-7 md:pl-7">
                <span className="font-display text-sm text-muted-foreground">03</span>
                <h3 className="font-display text-xl font-medium">Textura e luminosidade</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Atenção à hidratação, uniformidade e qualidade da pele com indicação adequada a
                  cada necessidade.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="protocolos-faciais" className="border-b border-border">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-6 py-16 md:px-10 md:py-28">
            <div className="flex flex-col justify-between gap-5 border-b border-border pb-7 md:flex-row md:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-primary">
                  Protocolos faciais
                </p>
                <h2 className="mt-5 max-w-[22ch] font-display text-3xl font-medium leading-tight md:text-4xl">
                  Cuidados faciais planejados sob medida.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                As indicações são definidas após avaliação clínica, considerando o histórico e os
                objetivos de cada paciente. Valores e duração de cada protocolo são informados na
                avaliação.
              </p>
            </div>
            <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {protocols.map((protocol) => (
                <article
                  key={protocol.name}
                  className="flex h-full flex-col overflow-hidden border border-border bg-background"
                >
                  <img
                    className="aspect-[4/3] w-full object-cover"
                    src={protocol.image}
                    alt={`Imagem ilustrativa: ${protocol.name}`}
                    width="1200"
                    height="900"
                    loading="lazy"
                  />
                  <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <div>
                      <h3 className="font-display text-xl font-medium">{protocol.name}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {protocol.description}
                      </p>
                    </div>
                    <a
                      className="border-t border-border pt-4 text-sm font-medium text-foreground transition-colors hover:text-primary max-md:text-center"
                      href={whatsappUrl(protocol.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Agendar este tratamento <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <aside id="primeira-avaliacao" className="border-b border-border bg-secondary/40">
          <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-28">
            <div className="grid items-center gap-8 border border-border bg-background p-7 md:grid-cols-12 md:p-12">
              <div className="md:col-span-5">
                <p className="text-xs uppercase tracking-[0.16em] text-primary">
                  Primeira avaliação
                </p>
                <h2 className="mt-5 font-display text-3xl font-medium leading-tight md:text-4xl">
                  Como funciona a avaliação facial.
                </h2>
              </div>
              <div className="flex flex-col gap-4 md:col-span-7">
                <p className="text-base leading-relaxed text-foreground">
                  Em 3 passos: primeiro ouvimos o que incomoda você e o que deseja preservar;
                  depois realizamos uma análise clínica detalhada da pele, sustentação e dinâmica
                  facial; por fim, você recebe um plano por etapas, com valores e número de
                  sessões.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  A recomendação é honesta e sem pressão — incluindo quando a melhor conduta é
                  aguardar ou manter apenas cuidados básicos em casa.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Duração da avaliação: [a confirmar com a clínica] · Condição: [gratuita ou
                  paga — a confirmar com a clínica].
                </p>
              </div>
            </div>
          </div>
        </aside>

        <section id="cta-facial" className="border-b border-border">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-7 px-6 py-16 text-center md:py-28">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-primary">
                Atendimento com hora marcada
              </p>
              <h2 className="mx-auto mt-5 max-w-[22ch] font-display text-3xl font-medium leading-tight md:text-4xl">
                Comece pela avaliação do seu rosto.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Agende sua avaliação presencial e construa um plano de cuidados pensado
                exclusivamente para o seu rosto.
              </p>
            </div>
            <a
              className="inline-flex items-center justify-center rounded-lg bg-foreground px-8 py-3.5 text-sm text-background transition-colors hover:bg-primary"
              href={whatsappUrl("tratamentos faciais")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar minha avaliação
            </a>
            <p className="max-w-lg text-xs leading-relaxed text-muted-foreground">
              Todos os procedimentos dependem de avaliação clínica prévia. Os resultados variam
              conforme as características individuais.
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="grid gap-10 border-b border-border pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <a className="font-display text-2xl font-medium tracking-tight" href="/">
                Clínica Estética
              </a>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Estética com naturalidade, cuidado e atenção em cada detalhe.
              </p>
            </div>
            <div className="md:col-span-3 md:col-start-7">
              <p className="text-xs uppercase tracking-[0.16em] text-primary">Navegação</p>
              <nav
                aria-label="Links do rodapé"
                className="mt-5 flex flex-col gap-3 text-sm text-muted-foreground"
              >
                <a className="transition-colors hover:text-primary" href="/">
                  Início
                </a>
                <a className="transition-colors hover:text-primary" href="#conceito-facial">
                  Como pensamos
                </a>
                <a className="transition-colors hover:text-primary" href="#protocolos-faciais">
                  Tratamentos faciais
                </a>
                <a className="transition-colors hover:text-primary" href="#primeira-avaliacao">
                  Primeira avaliação
                </a>
                <a className="transition-colors hover:text-primary" href="/#duvidas">
                  Dúvidas frequentes
                </a>
                <a className="transition-colors hover:text-primary" href="/#contato">
                  Contato e localização
                </a>
              </nav>
            </div>
            <div className="md:col-span-3">
              <p className="text-xs uppercase tracking-[0.16em] text-primary">Contato</p>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                <li>Estética · Atendimento com hora marcada</li>
                <li>E-mail: contato@clinicaestetica.com.br</li>
                <li>Rua Exemplo, 123 — Bairro, Cidade - UF</li>
                <li>CEP 00000-000 · Instagram: @suaclinica</li>
                <li>Segunda a sexta: 09h–20h</li>
                <li>Sábado: 09h–17h</li>
              </ul>
            </div>
          </div>
          <p className="mt-8 text-[0.65rem] uppercase tracking-wider text-muted-foreground">
            © 2026 Clínica Estética. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

