import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const problems = [
  {
    tag: "报错 01",
    title: "Codex 卡在 “This is taking longer than usual”",
    desc: "客户输入指令后长时间无响应，以为账号或模型坏了。",
    img: "/assets/codex-slow.png",
  },
  {
    tag: "报错 02",
    title: "chatgpt.com 连接反复重连",
    desc: "443 连接不稳定，网页版与 VSCode 插件都受影响。",
    img: "/assets/chatgpt-connection.png",
  },
  {
    tag: "报错 03",
    title: "模型选错、插件不会配",
    desc: "用错 GPT 模型，Codex 插件没接上代理，速度始终上不去。",
    img: "/assets/gpt-model.png",
  },
];

const steps = [
  { n: "01", t: "复现与取证", d: "拿到客户真实报错截图，确认现象而不是猜。" },
  { n: "02", t: "定位根因", d: "排除账号故障，锁定网络出口、DNS 与模型选择。" },
  { n: "03", t: "配置修复", d: "专属代理 + 可用 DNS，切换正确模型并重接插件。" },
  { n: "04", t: "远程交付", d: "ToDesk 远程装机，附后续咨询与文档。" },
];

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0B10]/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="text-lg font-extrabold tracking-tight">
          Lilyco<span className="text-blue-400">·案例</span>
        </a>
        <nav className="hidden gap-8 text-sm text-white/60 md:flex">
          <a href="#what" className="hover:text-white">案例</a>
          <a href="#why" className="hover:text-white">问题</a>
          <a href="#how" className="hover:text-white">解决</a>
          <a href="#video" className="hover:text-white">视频</a>
        </nav>
        <a href="https://github.com/lilyco-42" target="_blank" rel="noreferrer">
          <Button size="sm">GitHub</Button>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#1b2550_0%,#0A0B10_60%)]" />
      <div className="relative mx-auto max-w-6xl px-6 py-24 text-center">
        <Badge>真实客户案例 · 01</Badge>
        <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-6xl">
          客户说：“Codex 又卡住了”
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60 leading-relaxed">
          这不是模型坏了 —— 是网络与配置的问题。<br />
          把他遇到的报错，和我们一步步解决的过程，完整放给你看。
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a href="#video"><Button size="lg">看 45 秒案例视频</Button></a>
          <a href="#how"><Button size="lg" variant="outline">看解决过程</Button></a>
        </div>
        <div className="mt-10 flex items-center justify-center gap-6 text-sm text-white/40">
          <span>真实截图</span><span>·</span><span>完整复现</span><span>·</span><span>可落地方案</span>
        </div>
      </div>
    </section>
  );
}

function What() {
  return (
    <section id="what" className="mx-auto max-w-6xl px-6 py-20">
      <Badge variant="green">WHAT · 这是什么</Badge>
      <h2 className="mt-4 text-3xl font-bold md:text-4xl">一个真实的技术咨询案例</h2>
      <p className="mt-4 max-w-3xl text-white/60 leading-relaxed">
        客户想用 GPT / Codex 提升效率，却卡在响应缓慢、连接不稳、模型与插件配置上。
        我们远程接入，从报错截图出发定位问题并交付可用环境。下面是他自己发来的报错。
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {problems.map(p => (
          <Card key={p.tag} className="overflow-hidden">
            <CardHeader>
              <Badge variant="red" className="w-fit">{p.tag}</Badge>
              <CardTitle className="mt-2 text-lg leading-snug">{p.title}</CardTitle>
              <CardDescription>{p.desc}</CardDescription>
            </CardHeader>
            <CardContent>
              <img src={p.img} alt={p.title} className="w-full rounded-lg border border-white/10 bg-white/5 object-contain" />
              <p className="mt-3 text-xs text-white/35">截图来源：客户 QQ 私聊原图</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Why() {
  return (
    <section id="why" className="border-y border-white/10 bg-[#0D0F16]">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Badge variant="red">WHY · 为什么会卡</Badge>
        <h2 className="mt-4 text-3xl font-bold md:text-4xl">看起来是模型问题，其实是这三件事</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            ["出口不稳", "默认网络到 chatgpt.com 的 443 连接反复重连，插件自然“转圈”。"],
            ["DNS 污染", "域名解析到不可达节点，网页能开但接口超时。"],
            ["配置不当", "模型选错、Codex 插件没接代理，速度永远上不去。"],
          ].map(([t, d], i) => (
            <Card key={t}>
              <CardHeader>
                <div className="text-3xl font-extrabold text-red-400/80">0{i + 1}</div>
                <CardTitle>{t}</CardTitle>
                <CardDescription className="leading-relaxed">{d}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Video() {
  const [played, setPlayed] = useState(false);
  return (
    <section id="video" className="mx-auto max-w-6xl px-6 py-20">
      <Badge>45 秒案例视频</Badge>
      <h2 className="mt-4 text-3xl font-bold md:text-4xl">问题 → 诊断 → 解决，一镜到底</h2>
      <div className="mt-10 aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
        {played ? (
          <video src="/case-promo.mp4" controls autoPlay playsInline className="h-full w-full" />
        ) : (
          <button onClick={() => setPlayed(true)} className="group relative h-full w-full">
            <img src="/poster.png" alt="案例视频封面" className="h-full w-full object-cover opacity-80" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold transition-transform group-hover:scale-110">▶</span>
            </span>
          </button>
        )}
      </div>
      <p className="mt-4 text-sm text-white/40">
        视频由 Remotion 程序化生成，素材为真实客户截图；源码与渲染命令见仓库 README。
      </p>
    </section>
  );
}

function How() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 py-20">
      <Badge variant="green">HOW · 怎么解决</Badge>
      <h2 className="mt-4 text-3xl font-bold md:text-4xl">四步，把“卡住”变成“能用”</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {steps.map(s => (
          <Card key={s.n} className="flex gap-5">
            <div className="text-3xl font-extrabold text-blue-400">{s.n}</div>
            <div>
              <CardTitle className="text-lg">{s.t}</CardTitle>
              <CardDescription className="mt-1 leading-relaxed">{s.d}</CardDescription>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="border-t border-white/10 bg-[radial-gradient(ellipse_at_bottom,#16224a_0%,#0A0B10_65%)]">
      <div className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h2 className="text-4xl font-extrabold md:text-5xl">遇到同类问题？</h2>
        <p className="mt-5 text-lg text-white/60">技术咨询 · 开源工具 · 远程协助，都在这个仓库里。</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a href="https://github.com/lilyco-42" target="_blank" rel="noreferrer">
            <Button size="lg">逛 GitHub 仓库</Button>
          </a>
          <a href="#video"><Button size="lg" variant="outline">再看一遍视频</Button></a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <What />
        <Why />
        <Video />
        <How />
        <Cta />
      </main>
      <footer className="border-t border-white/10 py-8 text-center text-sm text-white/35">
        Lilyco Case Promo · 真实问题，真实解决 · MIT
      </footer>
    </div>
  );
}
