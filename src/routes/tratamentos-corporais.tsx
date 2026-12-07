import { createFileRoute } from "@tanstack/react-router";

const whatsappUrl = (subject: string) =>
  `https://wa.me/5500000000000?text=${encodeURIComponent(
    `Olá! Vim pelo site e quero agendar uma avaliação para conversar sobre ${subject}.`,
  )}`;

const protocols = [
  {
    name: "Bioestimuladores Corporais",
    image: "/media/tratamentos/bioestimuladores.jpg",
    description:
      "Estímulo gradual de colágeno para apoiar a firmeza e a qualidade da pele, conforme avaliação.",
  },
  {
    name: "Ultrassom Microfocado Corporal",
    image: "/media/tratamentos/ultrassom-microfocado.jpg",
    description:
      "Tecnologia não invasiva que pode contribuir para o cuidado com firmeza e contorno corporal.",
  },
  {
    name: "Fios de PDO Corporal",
    image: "/media/tratamentos/fios-pdo.jpg",
    description:
      "Fios absorvíveis que estimulam o colágeno e apoiam a firmeza corporal, conforme avaliação.",
  },
  {
    name: "Drenagem e Modelagem",
    image: "/media/cuidados-corporais.jpg",
    description:
      "Cuidado manual voltado à sensação de leveza e bem-estar, planejado conforme as necessidades de cada pessoa.",
  },
  {
    name: "Peeling Corporal",
    image: "/media/cuidados-corporais.jpg",
    description:
      "Renovação da pele com indicação individual, considerando a região e as características de cada paciente.",
  },
  {
    name: "Protocolos para Flacidez",
    image: "/media/tratamentos/bioestimuladores.jpg",
    description:
      "Combinação criteriosa de cuidados para firmeza, definida após avaliação clínica presencial.",
  },
  {
    name: "Textura e Hidratação",
    image: "/media/cuidados-corporais.jpg",
    description:
      "Cuidados voltados à hidratação, maciez e qualidade da pele, adequados à rotina e aos objetivos individuais.",
  },
];

const results = [
  {
    label: "Remodelação e firmeza",
    title: "Firmeza e contorno corporal",
    image: "/media/cuidados-corporais.jpg",
    alt: "Imagem ilustrativa de tratamento corporal",
  },
  {
    label: "Qualidade da pele e textura",
    title: "Qualidade da pele e textura",
    image: "/media/tratamentos/ultrassom-microfocado.jpg",
    alt: "Imagem ilustrativa de tecnologia estética",
  },
  {
    label: "Bioestimuladores corporais",
    title: "Bioestimuladores corporais — firmeza gradual",
    image: "/media/tratamentos/bioestimuladores.jpg",
    alt: "Imagem ilustrativa de cuidado estético",
  },
  {
    label: "Bem-estar corporal",
    title: "Bem-estar e leveza corporal",
    image: "/media/cuidados-corporais.jpg",
    alt: "Imagem ilustrativa de cuidado corporal",
  },
];

export const Route = createFileRoute("/tratamentos-corporais")({
  head: () => {
    const title = "Tratamentos Corporais | Clínica Estética";
    const description =
      "Conheça os tratamentos corporais da Clínica Estética e agende uma avaliação individualizada.";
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
  component: BodyTreatmentsPage,
});

function BodyTreatmentsPage() {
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
              href="#conceito-corporal"
            >
              Como pensamos
            </a>
            <a
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
              href="#protocolos-corporais"
            >
              Tratamentos
            </a>
            <a
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
              href="#primeira-avaliacao-corporal"
            >
              Avaliação
            </a>
          </nav>
          <a
            className="rounded-lg border border-primary/30 bg-primary/10 px-5 py-2.5 text-center text-[0.8rem] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            href={whatsappUrl("tratamentos corporais")}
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
                Estética corporal · avaliação individualizada
              </p>
              <h1 className="mt-6 max-w-[20ch] font-display text-4xl font-medium leading-tight tracking-tight md:text-5xl">
                Tratamentos corporais com naturalidade e critério.
              </h1>
              <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
                Cuidado personalizado para qualidade da pele, firmeza, contorno e conforto —
                respeitando a anatomia e o tempo de cada pessoa.
              </p>
              <div className="mt-9 flex flex-wrap gap-4 max-md:justify-center">
                <a
                  className="inline-flex items-center justify-center rounded-lg bg-foreground px-7 py-3.5 text-[0.82rem] text-background transition-colors hover:bg-primary"
                  href={whatsappUrl("tratamentos corporais")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Agendar pelo WhatsApp
                </a>
                <a
                  className="inline-flex items-center justify-center rounded-lg border border-border px-7 py-3.5 text-[0.82rem] text-foreground transition-colors hover:border-primary hover:text-primary"
                  href="#protocolos-corporais"
                >
                  Ver tratamentos
                </a>
              </div>
            </div>
            <div className="md:col-span-6">
              <img
                className="aspect-[4/3] w-full object-cover"
                src="/media/cuidados-corporais.jpg"
                alt="Imagem ilustrativa de cuidado corporal"
                width="1200"
                height="900"
              />
            </div>
          </div>
        </section>

        <section id="resultados-corporais" className="border-b border-border">
          <h2 className="sr-only">Tratamentos corporais em destaque</h2>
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
              href="#primeira-avaliacao-corporal"
            >
              Agendar avaliação <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section id="conceito-corporal" className="border-b border-border bg-secondary/40">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-12 px-6 py-16 md:px-10 md:py-28">
            <div className="grid items-end gap-6 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-primary">
                  Como pensamos o corpo
                </p>
                <h2 className="mt-5 max-w-[20ch] font-display text-3xl font-medium leading-tight md:text-4xl">
                  Cada corpo responde no seu próprio ritmo.
                </h2>
              </div>
              <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
                Antes de indicar qualquer protocolo corporal, avaliamos qualidade da pele, tônus e
                rotina. O plano é construído com clareza clínica, respeitando limites, conforto e
                objetivos reais.
              </p>
            </div>
            <div className="grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
              <article className="flex flex-col gap-3 py-7 md:pr-7">
                <span className="font-display text-sm text-muted-foreground">01</span>
                <h3 className="font-display text-xl font-medium">Firmeza e contorno</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Cuidado com a estrutura e a aparência dos contornos corporais, respeitando a
                  anatomia.
                </p>
              </article>
              <article className="flex flex-col gap-3 py-7 md:px-7">
                <span className="font-display text-sm text-muted-foreground">02</span>
                <h3 className="font-display text-xl font-medium">Qualidade da pele</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Atenção à textura, hidratação e uniformidade de forma gradual e individualizada.
                </p>
              </article>
              <article className="flex flex-col gap-3 py-7 md:pl-7">
                <span className="font-display text-sm text-muted-foreground">03</span>
                <h3 className="font-display text-xl font-medium">Conforto e segurança</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Planejamento realista, sem promessas exageradas e adequado à rotina de cada
                  pessoa.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="protocolos-corporais" className="border-b border-border">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-6 py-16 md:px-10 md:py-28">
            <div className="flex flex-col justify-between gap-5 border-b border-border pb-7 md:flex-row md:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-primary">
                  Protocolos corporais
                </p>
                <h2 className="mt-5 max-w-[22ch] font-display text-3xl font-medium leading-tight md:text-4xl">
                  Cuidados corporais planejados sob medida.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                As indicações dependem de avaliação clínica presencial e dos objetivos individuais
                de cada paciente. Valores e duração de cada protocolo são informados na avaliação.
              </p>
            </div>
            <div className="grid items-stretch gap-6 sm:grid-cols-2">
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

        <aside id="primeira-avaliacao-corporal" className="border-b border-border bg-secondary/40">
          <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-28">
            <div className="grid items-center gap-8 border border-border bg-background p-7 md:grid-cols-12 md:p-12">
              <div className="md:col-span-5">
                <p className="text-xs uppercase tracking-[0.16em] text-primary">
                  Primeira avaliação
                </p>
                <h2 className="mt-5 font-display text-3xl font-medium leading-tight md:text-4xl">
                  Como funciona a avaliação corporal.
                </h2>
              </div>
              <div className="flex flex-col gap-4 md:col-span-7">
                <p className="text-base leading-relaxed text-foreground">
                  Em 3 passos: primeiro ouvimos seus objetivos, incômodos e rotina; depois
                  realizamos uma análise clínica presencial da qualidade da pele, firmeza e áreas
                  de interesse; por fim, você recebe um plano por etapas, com valores e número de
                  sessões.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  A orientação é honesta e sem pressão — definindo apenas o que faz sentido
                  clínico para o seu momento e para o seu conforto.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Duração da avaliação: [a confirmar com a clínica] · Condição: [gratuita ou
                  paga — a confirmar com a clínica].
                </p>
              </div>
            </div>
          </div>
        </aside>

        <section id="cta-corporal" className="border-b border-border">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-7 px-6 py-16 text-center md:py-28">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-primary">
                Atendimento com hora marcada
              </p>
              <h2 className="mx-auto mt-5 max-w-[22ch] font-display text-3xl font-medium leading-tight md:text-4xl">
                Seu ritmo e seu bem-estar em primeiro lugar.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Agende sua avaliação presencial para planejarmos juntos os cuidados corporais mais
                adequados para você.
              </p>
            </div>
            <a
              className="inline-flex items-center justify-center rounded-lg bg-foreground px-8 py-3.5 text-sm text-background transition-colors hover:bg-primary"
              href={whatsappUrl("tratamentos corporais")}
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
                <a className="transition-colors hover:text-primary" href="#conceito-corporal">
                  Como pensamos
                </a>
                <a className="transition-colors hover:text-primary" href="#protocolos-corporais">
                  Tratamentos corporais
                </a>
                <a
                  className="transition-colors hover:text-primary"
                  href="#primeira-avaliacao-corporal"
                >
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

