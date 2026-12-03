import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight, Wallet, Landmark, FileText, Sprout, Truck, PackageCheck, Warehouse, Tractor,
  Handshake, CalendarClock, TrendingUp, CheckCircle2, Fuel, Wrench, Clock, MapPin, Wheat,
} from "lucide-react";
import logo from "@/assets/farmlink-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FarmLink — Gestão financeira e custo de produção para grãos" },
      { name: "description", content: "Contas a pagar, a receber, fluxo de caixa e custo por hectare e por saca para produtores de grãos." },
      { property: "og:title", content: "FarmLink — Gestão para produtores de grãos" },
      { property: "og:description", content: "Quanto custa produzir e como fica o caixa da sua fazenda?" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const CTA = ({ light }: { light?: boolean }) => (
  <a href="#demo" className={`group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-semibold transition hover:-translate-y-0.5 ${light ? "bg-card text-primary-deep" : "bg-brand text-primary-foreground shadow-glow"}`}>
    Solicitar demonstração
    <span className={`grid size-7 place-items-center rounded-full ${light ? "bg-primary text-primary-foreground" : "bg-card text-primary"}`}><ArrowRight className="size-4 transition group-hover:translate-x-0.5" /></span>
  </a>
);

const Eyebrow = ({ n, children, light }: { n: string; children: ReactNode; light?: boolean }) => (
  <div className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium ${light ? "border-primary-foreground/25 text-primary-foreground/90" : "border-primary/20 bg-card text-primary"}`}>
    <span className={`grid size-5 place-items-center rounded-full text-[10px] font-bold ${light ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"}`}>{n}</span>
    {children}
  </div>
);

const IconBox = ({ icon: I, light }: { icon: typeof Wallet; light?: boolean }) => (
  <div className={`icon-hover grid size-12 place-items-center rounded-2xl ${light ? "bg-primary-foreground/10 text-accent" : "bg-primary-soft text-primary"}`}><I className="size-6" /></div>
);

const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`group rounded-3xl border border-border bg-card p-5 shadow-card sm:p-7 transition duration-500 hover:-translate-y-1 ${className}`}>{children}</div>
);

function Window({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-border bg-card shadow-card ${className}`}>
      <div className="flex items-center gap-2 border-b border-border bg-muted px-4 py-2.5">
        <span className="size-2.5 shrink-0 rounded-full bg-destructive/60" /><span className="size-2.5 shrink-0 rounded-full bg-accent" /><span className="size-2.5 shrink-0 rounded-full bg-primary/60" />
        <span className="ml-3 text-xs font-medium text-muted-foreground">{title}</span>
      </div>
      <div className="p-2 sm:p-5">{children}</div>
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full bg-deep px-2.5 py-2.5 shadow-glow sm:pl-6">
        <img src={logo.url} alt="FarmLink" className="h-7 w-auto" />
        <div className="hidden gap-7 text-sm text-primary-foreground/80 md:flex">
          <a href="#financeiro" className="hover:text-primary-foreground">Financeiro</a>
          <a href="#custo" className="hover:text-primary-foreground">Custo de produção</a>
          <a href="#operacao" className="hover:text-primary-foreground">Operação</a>
        </div>
        <a href="#demo" className="shrink-0 whitespace-nowrap rounded-full bg-accent px-3 py-2.5 text-xs font-semibold text-accent-foreground transition hover:scale-105 sm:px-5 sm:text-sm">Solicitar demonstração</a>
      </nav>
    </header>
  );
}

function Hero() {
  const rows = [
    { d: "15/03", t: "Adubo — Agro Insumos", v: "- R$ 184.200", out: true },
    { d: "20/03", t: "Diesel — Posto Rural", v: "- R$ 22.480", out: true },
    { d: "25/03", t: "Venda soja — Trading", v: "+ R$ 412.000", out: false },
    { d: "02/04", t: "Manutenção trator", v: "- R$ 9.750", out: true },
  ];
  return (
    <section className="relative overflow-hidden bg-hero pt-40 pb-24">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -right-40 top-20 size-[520px] rounded-full border border-primary/15 animate-spin-slow"><span className="absolute left-1/2 top-0 size-3 rounded-full bg-primary" /></div>
      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
        <div className="reveal"><Eyebrow n="01">Gestão para produtores de grãos</Eyebrow></div>
        <h1 className="reveal mx-auto mt-7 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
          Quanto custa produzir e como fica o <span className="text-gradient">caixa da sua fazenda?</span>
        </h1>
        <p className="reveal mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Veja o que tem a pagar, quando deve receber pelas vendas e como essas datas afetam seu caixa. Acompanhe o custo da safra por hectare e por saca e entenda o que mais pesou em cada talhão.
        </p>
        <div className="reveal mt-9"><CTA /></div>

        <div className="reveal relative mx-auto mt-16 max-w-4xl text-left">
          <Window title="FarmLink · Próximos vencimentos e recebimentos">
            <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
              <div className="space-y-2">
                {rows.map((r) => (
                  <div key={r.t} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1.5 rounded-xl bg-muted px-2 py-3 text-[0.6875rem] min-[360px]:gap-2 min-[360px]:text-xs sm:gap-3 sm:px-4 sm:text-sm">
                    <span className="flex items-center gap-1.5 whitespace-nowrap font-medium tabular-nums sm:gap-2">
                      <CalendarClock className="hidden size-3 text-primary min-[360px]:block sm:size-4" aria-hidden />
                      {r.d}
                    </span>
                    <span className="text-muted-foreground">{r.t}</span>
                    <span className={`whitespace-nowrap text-right font-semibold tabular-nums ${r.out ? "text-destructive" : "text-primary"}`}>{r.v}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-deep p-5 text-primary-foreground">
                <p className="text-xs text-primary-foreground/70">Custo da safra · Soja 25/26</p>
                <p className="mt-2 text-3xl font-semibold">R$ 4.870<span className="text-sm font-normal">/ha</span></p>
                <p className="mt-1 text-sm text-accent">R$ 74,90 por saca</p>
                <div className="mt-5 space-y-2 text-xs">
                  {[["Insumos", 62], ["Máquinas", 24], ["Equipe", 14]].map(([l, w]) => (
                    <div key={l}><div className="flex justify-between"><span>{l}</span><span>{w}%</span></div><div className="mt-1 h-1.5 rounded-full bg-primary-foreground/15"><div className="animate-grow h-full rounded-full bg-accent" style={{ width: `${w}%` }} /></div></div>
                  ))}
                </div>
              </div>
            </div>
          </Window>
          <div className="animate-float absolute -left-6 -bottom-6 hidden items-center gap-3 rounded-2xl bg-card p-4 shadow-card md:flex">
            <span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground animate-pulse-ring"><TrendingUp className="size-5" /></span>
            <div className="text-xs"><p className="text-muted-foreground">Saldo previsto em 30 dias</p><p className="text-base font-semibold">+ R$ 195.570</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Contas a pagar", "Contas a receber", "Fluxo de caixa", "Open Banking", "NF-e SEFAZ", "Custo por hectare", "Custo por saca", "Estoque", "Máquinas"];
  return (
    <div className="overflow-hidden border-y border-border bg-card py-5">
      <div className="animate-marquee flex w-max gap-12">
        {[...items, ...items].map((t, i) => (<span key={i} className="flex items-center gap-3 text-sm font-medium text-muted-foreground"><Wheat className="size-4 text-primary" />{t}</span>))}
      </div>
    </div>
  );
}

function Financeiro() {
  return (
    <section id="financeiro" className="scroll-mt-24 py-16 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal max-w-3xl">
          <Eyebrow n="02">Contas a pagar, contas a receber e fluxo de caixa</Eyebrow>
          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">O que vence antes de o dinheiro da safra entrar?</h2>
          <p className="mt-5 text-lg text-muted-foreground">Acompanhe despesas e receitas por vencimento e veja como o caixa pode ficar nas próximas semanas e nos próximos meses. Se o adubo vence dia 15 e o pagamento pela venda está previsto para o dia 25, você enxerga esses dez dias de diferença com antecedência e consegue planejar como cobrir o intervalo.</p>
        </div>
        <div className="reveal mt-12">
          <Window title="Fluxo de caixa · Março">
            <div className="py-5 sm:py-6">
              <div className="mb-4 text-center">
                <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  10 dias de diferença
                </span>
              </div>
              <div className="relative grid grid-cols-2">
                <div aria-hidden className="absolute inset-x-0 top-2.5 h-px bg-border" />
                <div aria-hidden className="absolute inset-x-1/4 top-2.5 h-2 -translate-y-1/2 rounded-full bg-accent/60" />
                {[
                  { day: "Dia 15", label: "Adubo vence", color: "bg-destructive" },
                  { day: "Dia 25", label: "Recebimento da venda", color: "bg-primary" },
                ].map(({ day, label, color }) => (
                  <div key={day} className="relative px-2 text-center text-xs">
                    <span aria-hidden className={`animate-pulse-ring mx-auto block size-5 rounded-full ring-4 ring-card ${color}`} />
                    <p className="mt-3 font-semibold">{day}</p>
                    <p className="mt-0.5 text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Window>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card className="reveal">
            <IconBox icon={Landmark} />
            <h3 className="mt-6 text-xl font-semibold">O Pix saiu da conta. O pagamento já foi registrado?</h3>
            <p className="mt-3 text-muted-foreground">Com as contas conectadas via Open Banking, o FarmLink importa os extratos e ajuda a conferir pagamentos e recebimentos com os lançamentos. Se o Pix da oficina aparece no banco e a despesa ainda está sem registro, você consegue identificar a pendência na conciliação.</p>
          </Card>
          <Card className="reveal">
            <IconBox icon={FileText} />
            <h3 className="mt-6 text-xl font-semibold">A nota chegou. Os dados já estão disponíveis para conferência.</h3>
            <p className="mt-3 text-muted-foreground">Com a integração com a SEFAZ configurada, o FarmLink captura automaticamente as NF-e recebidas. Os dados ficam disponíveis para pré-lançamento, revisão e classificação. Você digita menos e ganha mais segurança para identificar despesas e receitas que ainda precisam ser registradas.</p>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Custo() {
  const talhoes = [
    { n: "Talhão Baixada", ha: "R$ 5.320", sc: "R$ 81,80", b: [["Insumos", 70], ["Horas de máquina", 20], ["Equipe", 10]], hi: true },
    { n: "Talhão Chapada", ha: "R$ 4.410", sc: "R$ 67,90", b: [["Insumos", 58], ["Horas de máquina", 28], ["Equipe", 14]], hi: false },
  ];
  return (
    <section id="custo" className="relative overflow-hidden scroll-mt-24 bg-deep py-16 text-primary-foreground md:py-28">
      <div className="absolute -left-32 -top-32 size-96 rounded-full border border-primary-foreground/10 animate-spin-slow" />
      <div className="absolute -bottom-40 right-0 size-[500px] rounded-full bg-primary/30 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Eyebrow n="03" light>Custo de produção por talhão</Eyebrow>
          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">Quanto custa produzir um hectare e uma saca na sua fazenda?</h2>
          <p className="mt-5 text-lg text-primary-foreground/75">Acompanhe o custo por hectare ao longo da safra e veja o custo por saca. Quando uma área sair mais cara, abra os manejos daquele talhão e confira o que pesou na conta, dos insumos aplicados às horas de máquina e de trabalho da equipe.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {talhoes.map((t) => (
            <div key={t.n} className="reveal rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5 p-5 backdrop-blur sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2"><span className="flex items-center gap-2 font-semibold"><MapPin className="size-4 text-accent" />{t.n}</span>{t.hi && <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">+ R$ 910/ha</span>}</div>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div><p className="text-xs text-primary-foreground/60">Custo por hectare</p><p className="text-2xl font-semibold sm:text-3xl">{t.ha}</p></div>
                <div><p className="text-xs text-primary-foreground/60">Custo por saca</p><p className="text-2xl font-semibold sm:text-3xl">{t.sc}</p></div>
              </div>
              <div className="mt-6 space-y-3 text-sm">
                {t.b.map(([l, w]) => (<div key={l as string}><div className="flex justify-between text-primary-foreground/80"><span>{l}</span><span>{w}%</span></div><div className="mt-1.5 h-2 rounded-full bg-primary-foreground/10"><div className="animate-grow h-full rounded-full bg-accent" style={{ width: `${w}%` }} /></div></div>))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Form() {
  const [sent, setSent] = useState(false);
  const inp = "w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15";
  return (
    <section id="demo" className="scroll-mt-24 py-16 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div className="reveal">
          <Eyebrow n="✓">Demonstração</Eyebrow>
          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">Veja o financeiro e o custo da safra na prática</h2>
          <p className="mt-5 text-lg text-muted-foreground">Deixe seu contato e conte o que você cultiva. A equipe do FarmLink chama você no WhatsApp para mostrar onde conferir o que tem a pagar, quando deve receber e quanto está custando produzir.</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="reveal space-y-4 rounded-3xl border border-border bg-card p-5 shadow-card sm:p-8">
          {sent ? (
            <div className="py-12 text-center"><CheckCircle2 className="mx-auto size-14 text-primary animate-float" /><p className="mt-4 text-lg font-semibold">Recebemos seu contato!</p><p className="text-muted-foreground">Em breve chamamos você no WhatsApp.</p></div>
          ) : (<>
            <input required placeholder="Nome" className={inp} />
            <input required type="tel" placeholder="WhatsApp" className={inp} />
            <input required placeholder="Cultura principal" className={inp} />
            <input required type="number" min={0} placeholder="Área cultivada em hectares" className={inp} />
            <button className="group flex w-full items-center justify-center gap-3 rounded-full bg-brand py-4 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5">Solicitar demonstração <ArrowRight className="size-4 transition group-hover:translate-x-1" /></button>
          </>)}
        </form>
      </div>
    </section>
  );
}

function Operacao() {
  return (
    <section id="operacao" className="scroll-mt-24 bg-muted py-16 md:py-28">
      <div className="mx-auto max-w-6xl space-y-8 px-6">
        <div className="grid gap-8 md:grid-cols-2">
          <Card className="reveal">
            <Eyebrow n="04">Compras e fornecedores</Eyebrow>
            <h3 className="mt-6 text-2xl font-semibold">Antes de comprar mais, confira o que ainda vai chegar</h3>
            <p className="mt-3 text-muted-foreground">Veja, por item e fornecedor, quanto você comprou, quanto já recebeu e o que ainda está pendente. Se o pedido foi de 20 toneladas de adubo e chegaram 12, você sabe que ainda tem 8 toneladas a receber antes de fazer outro pedido.</p>
            <p className="mt-3 text-muted-foreground">Na hora de negociar a próxima compra, consulte o histórico para comparar o preço e as condições dos pedidos anteriores.</p>
            <div className="mt-6 rounded-2xl bg-muted p-4 text-sm">
              <div className="flex flex-wrap justify-between gap-2"><span className="flex items-center gap-2"><Truck className="size-4 text-primary" />Adubo · 20 t</span><span className="font-semibold">12 recebidas · 8 pendentes</span></div>
              <div className="mt-3 h-2 rounded-full bg-border"><div className="animate-grow h-full w-[60%] rounded-full bg-primary" /></div>
            </div>
          </Card>
          <Card className="reveal">
            <Eyebrow n="05">Manejos e baixa de insumos</Eyebrow>
            <h3 className="mt-6 text-2xl font-semibold">O adubo saiu do barracão. Em qual talhão entrou esse custo?</h3>
            <p className="mt-3 text-muted-foreground">Se 5 das 12 toneladas recebidas foram aplicadas na Baixada, registre o talhão, a quantidade usada e as horas de máquina e de trabalho da equipe. Ao registrar a aplicação, o sistema dá baixa no estoque de insumos. Os recursos do manejo ficam registrados para você conferir quanto aquela operação custou.</p>
            <div className="mt-6 grid grid-cols-3 gap-1.5 text-center text-xs sm:gap-3">
              {[[Sprout, "5 t aplicadas"], [Clock, "6 h máquina"], [PackageCheck, "Saldo: 7 t"]].map(([I, l]) => { const Ic = I as typeof Sprout; return (<div key={l as string} className="rounded-2xl bg-muted px-1 py-3 sm:px-3"><Ic className="icon-hover mx-auto size-5 text-primary" /><p className="mt-2 font-medium">{l as string}</p></div>); })}
            </div>
          </Card>
        </div>

        <div className="reveal grid gap-8 rounded-3xl border border-border bg-card p-5 shadow-card sm:p-8 md:grid-cols-[1.2fr_1fr] md:p-12">
          <div>
            <Eyebrow n="06">Estoque de insumos e de grãos</Eyebrow>
            <h3 className="mt-6 text-2xl font-semibold md:text-3xl">Tem insumo para a próxima aplicação? E quanto vale o grão armazenado?</h3>
            <p className="mt-3 text-muted-foreground">No estoque de insumos, confira o que entrou, o que saiu nos manejos e quanto está disponível no barracão. No exemplo do adubo, as 12 toneladas recebidas, menos as 5 usadas, deixam 7 disponíveis. As outras 8 seguem pendentes com o fornecedor.</p>
            <h4 className="mt-6 font-semibold">Valor estimado do grão em estoque</h4>
            <p className="mt-2 text-muted-foreground">Veja quantas sacas estão armazenadas, onde elas estão e o valor estimado desse volume com base na referência de preço do sistema. Assim, você consegue planejar quanto pode vender ou entregar. Se o recebimento da venda estiver previsto, consulte no fluxo de caixa quando o dinheiro deve entrar.</p>
          </div>
          <div className="group rounded-2xl bg-deep p-4 text-primary-foreground sm:p-6">
            <IconBox icon={Warehouse} light />
            <p className="mt-5 text-xs text-primary-foreground/60">Soja armazenada</p>
            <p className="text-4xl font-semibold">18.400 <span className="text-base font-normal">sacas</span></p>
            <div className="mt-5 space-y-2 text-sm">
              <div className="flex flex-wrap justify-between gap-x-2 border-b border-primary-foreground/10 pb-2"><span>Armazém Cooperativa</span><span>12.000 sc</span></div>
              <div className="flex flex-wrap justify-between gap-x-2 border-b border-primary-foreground/10 pb-2"><span>Silo da fazenda</span><span>6.400 sc</span></div>
              <div className="flex justify-between pt-1 text-accent"><span>Valor estimado</span><span className="font-semibold">R$ 2,3 mi</span></div>
            </div>
          </div>
        </div>

        <Card className="reveal grid items-center gap-8 md:grid-cols-2 md:p-12">
          <div>
            <Eyebrow n="07">Gestão de máquinas</Eyebrow>
            <h3 className="mt-6 text-2xl font-semibold md:text-3xl">Qual máquina está consumindo mais diesel ou puxando a manutenção?</h3>
            <p className="mt-3 text-muted-foreground">Acompanhe horas de uso, combustível e manutenção por máquina. No manejo, você vê os recursos usados naquela operação. Na gestão da frota, você vê onde o uso e os gastos se concentram e pode investigar, por exemplo, por que um trator tem exigido mais manutenção.</p>
          </div>
          <div className="space-y-3">
            {[["Trator 7230J", 88, 72], ["Pulverizador 4730", 54, 30], ["Colheitadeira S760", 66, 41]].map(([n, f, m]) => (
              <div key={n as string} className="rounded-2xl bg-muted p-4 text-sm">
                <p className="flex items-center gap-2 font-semibold"><Tractor className="icon-hover size-4 text-primary" />{n}</p>
                <div className="mt-3 flex items-center gap-2 text-xs"><Fuel className="size-3.5 text-muted-foreground" /><div className="h-1.5 flex-1 rounded-full bg-border"><div className="animate-grow h-full rounded-full bg-primary" style={{ width: `${f}%` }} /></div></div>
                <div className="mt-2 flex items-center gap-2 text-xs"><Wrench className="size-3.5 text-muted-foreground" /><div className="h-1.5 flex-1 rounded-full bg-border"><div className="animate-grow h-full rounded-full bg-accent" style={{ width: `${m}%` }} /></div></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}

function Fechamento() {
  return (
    <section className="px-4 py-24">
      <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-deep px-4 py-14 text-center text-primary-foreground sm:px-8 md:px-16 md:py-20">
        <div className="absolute left-1/2 top-1/2 size-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary-foreground/10 animate-spin-slow"><span className="absolute left-1/2 top-0 size-3 rounded-full bg-accent" /></div>
        <div className="relative">
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-accent text-accent-foreground animate-float"><Handshake className="size-8" /></span>
          <div className="mt-6"><Eyebrow n="08" light>Fechamento e demonstração</Eyebrow></div>
          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">A proposta chegou. O preço cobre o custo da sua saca?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-primary-foreground/75">Compare o preço oferecido com seu custo por saca, confira o volume disponível para entregar e veja quando está previsto o recebimento. Assim, você consegue avaliar a proposta considerando também as contas que vencem antes de o dinheiro entrar.</p>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/90">Na demonstração, veja os custos da safra, as contas a pagar e a receber e a projeção do caixa no FarmLink.</p>
          <div className="mt-9"><CTA light /></div>
        </div>
      </div>
    </section>
  );
}

function Index() {
  useReveal();
  const ref = useRef(null);
  return (
    <main ref={ref} className="font-sans">
      <Nav />
      <Hero />
      <Marquee />
      <Financeiro />
      <Custo />
      <Form />
      <Operacao />
      <Fechamento />
      <footer className="bg-deep py-10 text-primary-foreground/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center text-sm md:flex-row md:text-left">
          <img src={logo.url} alt="FarmLink" className="h-7 w-auto" />
          <span>© {new Date().getFullYear()} FarmLink. Todos os direitos reservados.</span>
        </div>
      </footer>
    </main>
  );
}
