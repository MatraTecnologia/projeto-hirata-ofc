import type { ReactNode } from "react";
import Reveal from "./components/Reveal";

/* ============================================================================
 * MARCOS HIRATA — One Page Strategy
 * Plano estratégico de crescimento digital. Estética premium:
 * branco · preto profundo · grafite · verde escuro · detalhes em neon.
 * Todos os visuais são SVG/CSS (sem imagens externas).
 * ========================================================================== */

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Scenario />
        <Positioning />
        <Opportunities />
        <ContentMachine />
        <GrowthMachine />
        <TrafficStrategy />
        <CommercialIntelligence />
        <Indicators />
        <Roadmap />
        <Operation />
        <FutureVision />
      </main>
      <Footer />
    </div>
  );
}

/* --------------------------------- Header --------------------------------- */

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-ink text-[11px] font-semibold tracking-tight text-white">
            MH
          </span>
          <div className="leading-none">
            <p className="text-sm font-semibold tracking-tight">Marcos Hirata</p>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
              Performance · Longevidade
            </p>
          </div>
        </div>
        <div className="hidden items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-neon" />
          Continuidade Estratégica · 2026
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------- Hero ---------------------------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="tech-grid-light pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-[34rem] w-[34rem] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(15,92,67,0.10), transparent 70%)" }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:py-32 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-graphite">
            <span className="h-1.5 w-1.5 rounded-full bg-neon" />
            Próxima Fase · Continuidade Estratégica
          </div>

          <h1 className="mt-7 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Consolidando Marcos Hirata como a principal referência em{" "}
            <span className="text-green">Longevidade</span>,{" "}
            <span className="text-green">Performance Humana</span> e{" "}
            <span className="text-green">Biohacking</span>.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            Damos sequência ao trabalho com uma estratégia integrada de
            posicionamento, conteúdo, aquisição de pacientes e crescimento
            previsível.
          </p>

          <div className="mt-9 flex flex-wrap gap-2.5">
            {["Posicionamento", "Aquisição", "Autoridade", "Escala"].map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-sm font-medium text-graphite"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-green" />
                {tag}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-forest-soft/40 bg-forest p-7 text-white shadow-[0_40px_90px_-50px_rgba(8,32,25,0.8)]">
      <div aria-hidden className="tech-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(46,230,141,0.20), transparent 70%)" }}
      />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
            Índice de Crescimento
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-neon/15 px-2.5 py-1 text-[11px] font-semibold text-neon">
            <ArrowUp /> Projeção
          </span>
        </div>

        <div className="mt-6 flex items-center gap-6">
          <RingScore value={86} />
          <div className="space-y-3">
            {[
              { k: "Autoridade", v: "Alta" },
              { k: "Aquisição", v: "Previsível" },
              { k: "Escala", v: "Acelerada" },
            ].map((m) => (
              <div key={m.k} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-neon" />
                <span className="text-sm text-white/70">{m.k}</span>
                <span className="ml-auto text-sm font-medium text-white">{m.v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.2em] text-white/50">
              Trajetória de autoridade
            </span>
            <span className="text-xs font-medium text-neon">12 meses</span>
          </div>
          <LineUp />
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- 01 — Cenário ------------------------------- */

function Scenario() {
  const today = [
    "Nutricionista focado em emagrecimento",
    "Comunicação tradicional",
    "Crescimento orgânico limitado",
    "Autoridade regional em construção",
  ];
  const next = [
    "Referência em Longevidade & Biohacking",
    "Especialista em Performance Humana",
    "Posicionamento premium",
    "Máquina previsível de aquisição de pacientes",
  ];

  return (
    <Section id="cenario">
      <Reveal>
        <Kicker num="01" label="Cenário Atual" />
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          De onde partimos — e a próxima fase que vamos construir juntos.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl border border-line bg-surface p-8">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
              Hoje
            </span>
            <ul className="mt-6 space-y-4">
              {today.map((t) => (
                <li key={t} className="flex items-start gap-3 text-graphite">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-graphite/40" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="relative h-full overflow-hidden rounded-3xl border border-forest-soft/40 bg-forest p-8 text-white">
            <div aria-hidden className="tech-grid pointer-events-none absolute inset-0 opacity-50" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-neon">
                <ArrowUp /> Próximo Nível
              </span>
              <ul className="mt-6 space-y-4">
                {next.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-white/90">
                    <span className="mt-1.5 text-neon">
                      <Check />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={120}>
        <div className="mt-6 rounded-3xl border border-line bg-bg p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                Curva de evolução
              </p>
              <p className="mt-1 text-lg font-medium tracking-tight">
                De autoridade regional a referência em performance
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green">
              <ArrowUp /> Crescimento projetado
            </span>
          </div>
          <EvolutionChart />
        </div>
      </Reveal>
    </Section>
  );
}

/* --------------------------- 02 — Posicionamento -------------------------- */

function Positioning() {
  const flow = [
    "Nutrição",
    "Emagrecimento",
    "Performance",
    "Saúde Integrada",
    "Biohacking",
    "Longevidade",
  ];
  return (
    <Section id="posicionamento" dark>
      <Reveal>
        <Kicker num="02" label="Posicionamento Estratégico" dark />
        <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-sheen sm:text-4xl">
          A Evolução da Marca Marcos Hirata
        </h2>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-14 flex flex-wrap items-center gap-x-3 gap-y-4">
          {flow.map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <span
                className={`rounded-full border px-4 py-2 text-sm font-medium ${
                  i >= flow.length - 2
                    ? "border-neon/50 bg-neon/10 text-neon neon-glow"
                    : "border-white/15 bg-white/[0.03] text-white/85"
                }`}
              >
                {step}
              </span>
              {i < flow.length - 1 && <ArrowRight className="text-white/30" />}
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={140}>
        <div className="mt-16 grid gap-6 rounded-3xl border border-white/10 bg-white/[0.02] p-8 sm:grid-cols-2 sm:items-center sm:p-10">
          <p className="text-2xl font-medium leading-snug tracking-tight text-white/60">
            Não estamos vendendo consultas.
          </p>
          <p className="text-3xl font-semibold leading-snug tracking-tight sm:text-4xl">
            Estamos construindo <span className="neon-text">autoridade</span>.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

/* --------------------------- 03 — Oportunidades --------------------------- */

function Opportunities() {
  const cards = [
    {
      icon: <IconInfinity />,
      title: "Longevidade & Biohacking",
      pains: ["Envelhecimento", "Saúde futura", "Qualidade de vida"],
      demand: 84,
    },
    {
      icon: <IconLeaf />,
      title: "Saúde & Energia",
      pains: ["Cansaço constante", "Sono ruim", "Falta de disposição"],
      demand: 80,
    },
    {
      icon: <IconBolt />,
      title: "Performance",
      pains: ["Falta de foco", "Baixa produtividade", "Estresse"],
      demand: 73,
    },
  ];
  return (
    <Section id="oportunidades">
      <Reveal>
        <Kicker num="03" label="Mapa de Oportunidades" />
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          As frentes que vão liderar o novo posicionamento.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 90}>
            <div className="group h-full rounded-3xl border border-line bg-bg p-8 transition-colors hover:border-green/40">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-surface text-green transition-colors group-hover:bg-green group-hover:text-white">
                  {c.icon}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{c.title}</h3>

              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                Dores
              </p>
              <ul className="mt-3 space-y-2.5">
                {c.pains.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-graphite">
                    <span className="h-1 w-1 rounded-full bg-green" />
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-line pt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium uppercase tracking-[0.16em] text-muted">
                    Índice de demanda
                  </span>
                  <span className="font-semibold text-green">{c.demand}</span>
                </div>
                <Meter value={c.demand} />
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="mt-6 flex flex-col items-start gap-4 rounded-3xl border border-line bg-surface p-6 sm:flex-row sm:items-center">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-bg text-graphite">
            <IconScale />
          </span>
          <p className="text-sm leading-relaxed text-muted">
            <span className="font-medium text-graphite">Emagrecimento</span> passa
            a atuar como porta de entrada — agora dentro de uma proposta maior de
            saúde, performance e longevidade, e não mais como mensagem principal.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

/* --------------------------- 04 — Máquina de Conteúdo --------------------- */

function ContentMachine() {
  const pillars = [
    {
      icon: <IconShield />,
      title: "Autoridade",
      examples: ["O que é biohacking", "Exames de longevidade"],
    },
    {
      icon: <IconSpark />,
      title: "Transformação",
      examples: ["Casos reais", "Mais energia e disposição"],
    },
    {
      icon: <IconBrain />,
      title: "Quebra de Crença",
      examples: ["Hábitos que destroem energia", "O vilão do doce"],
    },
    {
      icon: <IconLeaf />,
      title: "Lifestyle",
      examples: ["Rotina de alta performance", "Fim de semana sem sabotar"],
    },
  ];
  const posts = [
    { tag: "Biohacking", title: "O que é biohacking" },
    { tag: "Sono & Energia", title: "Por que você acorda cansado" },
    { tag: "Longevidade", title: "Lipedema: o que saber" },
  ];
  const campaignThemes = [
    "Sono",
    "Cansaço",
    "Lipedema",
    "Intestino",
    "Doce",
    "Fim de semana",
    "Longevidade",
    "Biohacking",
  ];
  return (
    <Section id="conteudo" surface>
      <Reveal>
        <Kicker num="04" label="Máquina de Conteúdo" />
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Conteúdo com propósito — quatro pilares de autoridade.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-line bg-bg p-6 transition-colors hover:border-green/40"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-green/10 text-green">
                  {p.icon}
                </span>
                <h3 className="mt-4 font-semibold tracking-tight">{p.title}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.examples.map((e) => (
                    <span
                      key={e}
                      className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-muted"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-3xl border border-line bg-bg p-6">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                Prévia · @marcoshirata
              </span>
              <IconInstagram />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {posts.map((p) => (
                <PostMockup key={p.title} tag={p.tag} title={p.title} />
              ))}
            </div>
            <p className="mt-5 px-1 text-sm leading-relaxed text-muted">
              Calendário editorial recorrente, formatos testados e narrativa de
              marca consistente em todos os canais.
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal delay={120}>
        <div className="mt-6 rounded-3xl border border-line bg-bg p-7">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-green">
              Temas-chave dos anúncios
            </span>
            <span className="hidden h-px flex-1 bg-line sm:block" />
            <span className="text-xs text-muted">Foco da captação</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {campaignThemes.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-graphite"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-neon" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* --------------------------- 05 — Máquina de Crescimento ------------------ */

function GrowthMachine() {
  const steps = [
    { label: "Conteúdo", desc: "Atrai e educa a audiência certa" },
    { label: "Anúncios", desc: "Amplifica alcance com precisão" },
    { label: "Landing Page", desc: "Converte interesse em intenção" },
    { label: "Spotform · CRM", desc: "Captura e organiza o lead" },
    { label: "Qualificação", desc: "Filtra pacientes ideais" },
    { label: "WhatsApp", desc: "Contato humano e ágil" },
    { label: "Agendamento", desc: "Reserva da consulta" },
    { label: "Consulta", desc: "Experiência premium" },
    { label: "Paciente", desc: "Início da jornada de saúde" },
  ];
  return (
    <Section id="crescimento" dark>
      <Reveal>
        <Kicker num="05" label="Máquina de Crescimento" dark />
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-sheen sm:text-4xl">
          Um sistema de aquisição, ponta a ponta.
        </h2>
      </Reveal>

      <div className="relative mx-auto mt-14 max-w-2xl">
        <div aria-hidden className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-neon/50 via-white/15 to-transparent" />
        <div className="space-y-3">
          {steps.map((s, i) => (
            <Reveal key={s.label} delay={i * 50}>
              <div className="flex items-center gap-5">
                <span
                  className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border text-sm font-semibold ${
                    i === steps.length - 1
                      ? "border-neon/50 bg-neon/10 text-neon neon-glow"
                      : "border-white/12 bg-white/[0.03] text-white/80"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-1 items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4">
                  <span className="font-medium tracking-tight text-white">{s.label}</span>
                  <span className="hidden text-sm text-white/55 sm:block">{s.desc}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* --------------------------- 06 — Estratégia de Tráfego ------------------- */

function TrafficStrategy() {
  const dist = [
    { label: "Reconhecimento", pct: 20, role: "Apresentar a marca a novos públicos", color: "bg-forest-soft" },
    { label: "Engajamento", pct: 20, role: "Nutrir relacionamento e autoridade", color: "bg-green" },
    { label: "Captação", pct: 40, role: "Gerar leads qualificados", color: "bg-neon" },
    { label: "Remarketing", pct: 20, role: "Reativar e converter interessados", color: "bg-graphite" },
  ];
  return (
    <Section id="trafego">
      <Reveal>
        <Kicker num="06" label="Estratégia de Tráfego" />
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Investimento distribuído com inteligência.
        </h2>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-14 rounded-3xl border border-line bg-bg p-8">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              Distribuição de mídia
            </span>
            <span className="text-xs font-medium text-muted">Projeção / metas do plano</span>
          </div>
          <div className="mt-5 flex h-4 w-full overflow-hidden rounded-full">
            {dist.map((d) => (
              <div key={d.label} className={d.color} style={{ width: `${d.pct}%` }} />
            ))}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dist.map((d) => (
              <div key={d.label} className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-semibold tracking-tight">{d.pct}%</span>
                  <span className={`h-2.5 w-2.5 rounded-full ${d.color}`} />
                </div>
                <p className="mt-2 font-medium tracking-tight">{d.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{d.role}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* --------------------------- 07 — Inteligência Comercial ------------------ */

function CommercialIntelligence() {
  const flow = [
    "Lead",
    "Questionário",
    "CRM",
    "Classificação",
    "WhatsApp",
    "Consulta",
    "Pós-consulta",
  ];
  return (
    <Section id="inteligencia" surface>
      <Reveal>
        <Kicker num="07" label="Inteligência Comercial" />
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Uma operação guiada por dados, não por achismo.
        </h2>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-14 rounded-3xl border border-line bg-bg p-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-4">
            {flow.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <div
                  className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                    i === flow.length - 1
                      ? "border-green/40 bg-green/[0.06] text-green"
                      : "border-line bg-surface text-graphite"
                  }`}
                >
                  {step}
                </div>
                {i < flow.length - 1 && <ArrowRight className="text-line" />}
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 border-t border-line pt-7 sm:grid-cols-3">
            {[
              { k: "Rastreável", v: "Cada lead com origem e status" },
              { k: "Classificado", v: "Pacientes priorizados por aderência" },
              { k: "Otimizável", v: "Decisões baseadas em métricas reais" },
            ].map((m) => (
              <div key={m.k}>
                <p className="text-sm font-semibold tracking-tight text-green">{m.k}</p>
                <p className="mt-1 text-sm text-muted">{m.v}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* --------------------------- 08 — Indicadores ----------------------------- */

function Indicators() {
  const kpis = [
    { k: "Alcance", v: "↑", hint: "Públicos impactados" },
    { k: "CPL", v: "↓", hint: "Custo por lead" },
    { k: "Agendamentos", v: "↑", hint: "Consultas marcadas" },
    { k: "Comparecimento", v: "↑", hint: "Taxa de presença" },
    { k: "CAC", v: "↓", hint: "Custo de aquisição" },
    { k: "ROI", v: "↑", hint: "Retorno sobre investimento" },
    { k: "Pacientes", v: "↑", hint: "Novos pacientes adquiridos" },
  ];
  return (
    <Section id="indicadores" dark>
      <Reveal>
        <Kicker num="08" label="Indicadores de Crescimento" dark />
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-sheen sm:text-4xl">
          Painel executivo. Cada decisão, mensurável.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, i) => (
          <Reveal key={kpi.k} delay={i * 60}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
                  {kpi.k}
                </span>
                <span
                  className={`text-sm font-semibold ${
                    kpi.v === "↑" ? "text-neon" : "text-white/80"
                  }`}
                >
                  {kpi.v}
                </span>
              </div>
              <div className="mt-4">
                <Sparkline down={kpi.v === "↓"} />
              </div>
              <p className="mt-4 text-sm text-white/55">{kpi.hint}</p>
            </div>
          </Reveal>
        ))}
        <Reveal delay={kpis.length * 60}>
          <div className="flex h-full flex-col justify-center rounded-2xl border border-neon/30 bg-neon/[0.06] p-6">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-neon">
              Tempo real
            </span>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Acompanhamento contínuo em dashboard, com revisões e otimizações
              recorrentes.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* --------------------------- 09 — Roadmap --------------------------------- */

function Roadmap() {
  const phases = [
    {
      tag: "Fase 01",
      title: "Estruturação",
      items: ["Posicionamento", "CRM", "Captação"],
    },
    {
      tag: "Fase 02",
      title: "Escala",
      items: ["Conteúdo", "Anúncios", "Autoridade"],
    },
    {
      tag: "Fase 03",
      title: "Domínio Regional",
      items: ["Biohacking", "Performance", "Referência local"],
      highlight: true,
    },
  ];
  return (
    <Section id="roadmap">
      <Reveal>
        <Kicker num="09" label="Roadmap de 90 Dias" />
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Um plano em três fases, com marcos claros.
        </h2>
      </Reveal>

      <div className="relative mt-16">
        <div aria-hidden className="absolute left-0 right-0 top-5 hidden h-px bg-line lg:block" />
        <div className="grid gap-6 lg:grid-cols-3">
          {phases.map((p, i) => (
            <Reveal key={p.tag} delay={i * 110}>
              <div className="relative">
                <div className="mb-6 flex items-center gap-3">
                  <span
                    className={`relative z-10 grid h-10 w-10 place-items-center rounded-full border text-sm font-semibold ${
                      p.highlight
                        ? "border-green bg-green text-white"
                        : "border-line bg-bg text-graphite"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                    {p.tag}
                  </span>
                </div>
                <div
                  className={`h-full rounded-3xl border p-7 ${
                    p.highlight
                      ? "border-green/40 bg-green/[0.05]"
                      : "border-line bg-surface"
                  }`}
                >
                  <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
                  <ul className="mt-5 space-y-3">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-center gap-2.5 text-graphite">
                        <span className="text-green">
                          <Check />
                        </span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* --------------------------- 10 — Estrutura da Operação ------------------- */

function Operation() {
  const lead = {
    name: "Mariana Garbato",
    role: "Responsável pela Operação",
    items: ["Branding", "Posicionamento", "Estratégia de comunicação"],
  };
  const team = {
    name: "Jeremias Matra",
    role: "Equipe · Growth & Performance",
    items: ["Tráfego Pago", "CRM", "Growth", "Funis", "Métricas"],
  };

  return (
    <Section id="operacao" surface>
      <Reveal>
        <Kicker num="10" label="Estrutura da Operação" />
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Um time dedicado a um único objetivo.
        </h2>
      </Reveal>

      <Reveal delay={80}>
        <div className="mx-auto mt-14 flex max-w-2xl flex-col items-center">
          {/* Topo da operação */}
          <div className="rounded-2xl border border-line bg-bg px-6 py-3 text-center">
            <p className="text-sm font-semibold tracking-tight">
              Operação de Crescimento
            </p>
            <p className="text-xs text-muted">Aquisição previsível de pacientes</p>
          </div>
          <div aria-hidden className="h-8 w-px bg-line" />

          {/* Responsável — Mariana */}
          <div className="w-full rounded-3xl border border-green/40 bg-green/[0.05] p-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-green text-sm font-semibold text-white">
                  {initials(lead.name)}
                </span>
                <div>
                  <p className="font-semibold tracking-tight">{lead.name}</p>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-green">
                    {lead.role}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-green/40 bg-bg px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-green">
                Lidera
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {lead.items.map((it) => (
                <span
                  key={it}
                  className="rounded-full border border-green/30 bg-bg px-3 py-1.5 text-sm text-graphite"
                >
                  {it}
                </span>
              ))}
            </div>
          </div>

          <div aria-hidden className="h-8 w-px bg-line" />

          {/* Equipe — Jeremias */}
          <div className="w-full rounded-3xl border border-line bg-bg p-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-sm font-semibold text-white">
                  {initials(team.name)}
                </span>
                <div>
                  <p className="font-semibold tracking-tight">{team.name}</p>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                    {team.role}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-line bg-surface px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                Equipe
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {team.items.map((it) => (
                <span
                  key={it}
                  className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-graphite"
                >
                  {it}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-10 max-w-md text-center text-sm leading-relaxed text-muted">
            <span className="font-medium text-graphite">Objetivo:</span> dar
            sequência e escalar uma operação previsível de aquisição de pacientes.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

/* --------------------------- Visão de Futuro ------------------------------ */

function FutureVision() {
  return (
    <section className="relative overflow-hidden bg-forest text-white">
      <div aria-hidden className="tech-grid pointer-events-none absolute inset-0 opacity-50" />
      <Contours />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(46,230,141,0.16), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-4xl px-6 py-32 text-center md:py-40">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-neon" />
            Visão de Futuro
          </span>
          <h2 className="mx-auto mt-8 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Mais do que captar pacientes.
            <span className="mt-3 block text-sheen">
              Construir a principal autoridade regional em saúde, performance e
              longevidade.
            </span>
          </h2>
          <div className="mx-auto mt-12 h-px w-24 bg-gradient-to-r from-transparent via-neon to-transparent" />
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/65">
            Uma operação séria, mensurável e escalável — para consolidar Marcos
            Hirata como a referência definitiva da região.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------- Footer ------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-forest-soft/40 bg-forest text-white/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-white/10 text-[11px] font-semibold text-white">
            MH
          </span>
          <span className="text-sm font-medium text-white">Marcos Hirata</span>
        </div>
        <p className="text-xs uppercase tracking-[0.2em]">
          Plano Estratégico de Crescimento · 2026
        </p>
        <p className="text-xs">Confidencial · Documento executivo</p>
      </div>
    </footer>
  );
}

/* ============================ Helpers & Visuais =========================== */

function Section({
  id,
  dark = false,
  surface = false,
  children,
}: {
  id?: string;
  dark?: boolean;
  surface?: boolean;
  children: ReactNode;
}) {
  const bg = dark
    ? "bg-forest text-white"
    : surface
      ? "bg-surface text-ink"
      : "bg-bg text-ink";
  return (
    <section id={id} className={`relative scroll-mt-20 overflow-hidden ${bg}`}>
      {dark && (
        <div aria-hidden className="tech-grid pointer-events-none absolute inset-0 opacity-50" />
      )}
      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">{children}</div>
    </section>
  );
}

function Kicker({
  num,
  label,
  dark = false,
}: {
  num: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className={`text-xs font-semibold tracking-[0.25em] ${dark ? "text-neon" : "text-green"}`}>
        {num}
      </span>
      <span className={`h-px w-10 ${dark ? "bg-white/25" : "bg-ink/15"}`} />
      <span
        className={`text-[11px] font-medium uppercase tracking-[0.25em] ${
          dark ? "text-white/55" : "text-muted"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

function Meter({ value }: { value: number }) {
  return (
    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line">
      <div className="h-full rounded-full bg-green" style={{ width: `${value}%` }} />
    </div>
  );
}

function RingScore({ value }: { value: number }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  const dash = (value / 100) * c;
  return (
    <div className="relative h-32 w-32 shrink-0">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="6" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="var(--color-neon)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-semibold tracking-tight">{value}</span>
        <span className="text-[10px] uppercase tracking-[0.18em] text-white/50">Índice</span>
      </div>
    </div>
  );
}

function LineUp() {
  return (
    <svg viewBox="0 0 320 96" className="mt-3 h-24 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="lu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(46,230,141,0.35)" />
          <stop offset="100%" stopColor="rgba(46,230,141,0)" />
        </linearGradient>
      </defs>
      <path
        d="M0 84 L46 76 L92 66 L138 58 L184 40 L230 34 L276 18 L320 8 L320 96 L0 96 Z"
        fill="url(#lu)"
      />
      <path
        d="M0 84 L46 76 L92 66 L138 58 L184 40 L230 34 L276 18 L320 8"
        fill="none"
        stroke="var(--color-neon)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EvolutionChart() {
  return (
    <svg viewBox="0 0 800 220" className="mt-6 h-52 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="ev" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(15,92,67,0.16)" />
          <stop offset="100%" stopColor="rgba(15,92,67,0)" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1="0"
          x2="800"
          y1={40 + i * 50}
          y2={40 + i * 50}
          stroke="rgba(10,13,12,0.06)"
          strokeWidth="1"
        />
      ))}
      <path
        d="M0 190 C150 185 220 170 320 140 C420 110 480 80 600 50 C680 32 740 20 800 12 L800 220 L0 220 Z"
        fill="url(#ev)"
      />
      <path
        d="M0 190 C150 185 220 170 320 140 C420 110 480 80 600 50 C680 32 740 20 800 12"
        fill="none"
        stroke="var(--color-green)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="800" cy="12" r="5" fill="var(--color-green)" />
      <circle cx="800" cy="12" r="9" fill="none" stroke="var(--color-neon)" strokeWidth="2" />
    </svg>
  );
}

function Sparkline({ down = false }: { down?: boolean }) {
  const d = down
    ? "M0 6 L20 10 L40 14 L60 20 L80 26 L100 30"
    : "M0 30 L20 24 L40 26 L60 16 L80 12 L100 4";
  return (
    <svg viewBox="0 0 100 34" className="h-9 w-full" preserveAspectRatio="none">
      <path
        d={d}
        fill="none"
        stroke={down ? "rgba(255,255,255,0.45)" : "var(--color-neon)"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PostMockup({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="relative aspect-square">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(150deg, #0f3a2c 0%, #082019 60%, #0a0d0c 100%)",
          }}
        />
        <div aria-hidden className="tech-grid absolute inset-0 opacity-40" />
        <span className="absolute left-2 top-2 rounded-full bg-white/10 px-2 py-0.5 text-[8px] font-medium uppercase tracking-wide text-neon backdrop-blur">
          {tag}
        </span>
        <span className="absolute bottom-2 left-2 right-2 text-[10px] font-medium leading-tight text-white">
          {title}
        </span>
      </div>
      <div className="flex items-center gap-2 px-2 py-1.5">
        <span className="h-3 w-3 rounded-full border border-muted/40" />
        <span className="h-1 w-10 rounded-full bg-line" />
      </div>
    </div>
  );
}

function Contours() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 400"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.15]"
      preserveAspectRatio="none"
    >
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M0 ${120 + i * 36} C300 ${80 + i * 36} 500 ${180 + i * 36} 800 ${120 + i * 36} C1000 ${80 + i * 36} 1100 ${150 + i * 36} 1200 ${110 + i * 36}`}
          fill="none"
          stroke="var(--color-neon)"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

/* ---------------------------------- Ícones -------------------------------- */

function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`h-4 w-4 ${className}`}>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ArrowUp() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
      <path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
      <path d="m5 12 5 5 9-11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconScale() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M12 3v3M5 7h14l-2.2 5.5a4 4 0 0 1-7.6 0L7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 21h10M9 21c0-2 1.3-3 3-3s3 1 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconBolt() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
function IconInfinity() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M7 8a4 4 0 1 0 0 8c2.5 0 3.5-2 5-4s2.5-4 5-4a4 4 0 1 1 0 8c-2.5 0-3.5-2-5-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconSpark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M12 3c.5 4 1.5 5 6 6-4.5 1-5.5 2-6 6-.5-4-1.5-5-6-6 4.5-1 5.5-2 6-6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
function IconBrain() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5 3 3 0 0 0 2 5 3 3 0 0 0 5 0V5a3 3 0 0 0-2.9-1Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5 3 3 0 0 1-2 5 3 3 0 0 1-5 0" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
function IconLeaf() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M20 4S8 5 5.5 12.5C4 17 7 20 7 20s3-9 13-16Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M7 20c1-5 4-8 9-11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-muted">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}
