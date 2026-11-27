import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, spring } from "remotion";
import { FPS, WIDTH, HEIGHT, problems, solutions } from "./data";

const C = {
  bg: "#0A0B10",
  panel: "#14161F",
  line: "#262A38",
  text: "#F2F4F8",
  muted: "#9AA3B2",
  red: "#FF5C6C",
  green: "#3DDC97",
  blue: "#6C8BFF",
  yellow: "#FFC857",
};

function useFade(frame: number, start: number, dur = 18) {
  return interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

function Slide({ children, bg = C.bg }: { children: React.ReactNode; bg?: string }) {
  return (
    <AbsoluteFill style={{ background: bg, color: C.text, fontFamily: "sans-serif" }}>
      {children}
    </AbsoluteFill>
  );
}

function Tag({ text, color }: { text: string; color: string }) {
  return (
    <div style={{ display: "inline-flex", padding: "10px 22px", borderRadius: 999,
      border: `1px solid ${color}55`, background: `${color}18`, color,
      fontSize: 26, fontWeight: 700, letterSpacing: 1 }}>
      {text}
    </div>
  );
}

function Hook() {
  const f = useCurrentFrame();
  const a = useFade(f, 0);
  const scale = spring({ frame: f, fps: FPS, config: { damping: 200 } });
  return (
    <Slide>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: a }}>
        <div style={{ transform: `scale(${0.94 + scale * 0.06})`, textAlign: "center" }}>
          <Tag text="真实客户案例 · 01" color={C.blue} />
          <div style={{ fontSize: 86, fontWeight: 800, marginTop: 28, lineHeight: 1.15 }}>
            客户说：“Codex 又卡住了”
          </div>
          <div style={{ fontSize: 38, color: C.muted, marginTop: 24 }}>
            这不是模型坏了 —— 是网络与配置的问题
          </div>
          <div style={{ fontSize: 26, color: C.muted, marginTop: 60, opacity: 0.7 }}>
            下面把他的报错和我们怎么解决的，完整放给你看
          </div>
        </div>
      </AbsoluteFill>
    </Slide>
  );
}

function ProblemScene({ idx }: { idx: number }) {
  const f = useCurrentFrame();
  const local = f - 180 - idx * 160;
  const a = useFade(local, 0);
  const p = problems[idx];
  const x = interpolate(local, [0, 24], [90, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Slide bg="#0C0D14">
      <AbsoluteFill style={{ flexDirection: "row", padding: 90, gap: 70, alignItems: "center", opacity: a }}>
        <div style={{ flex: 1, transform: `translateX(${x}px)` }}>
          <Tag text={`客户遇到的问题 ${idx + 1}/3`} color={C.red} />
          <div style={{ fontSize: 62, fontWeight: 800, marginTop: 30, lineHeight: 1.2 }}>{p.title}</div>
          <div style={{ fontSize: 34, color: C.muted, marginTop: 28, lineHeight: 1.5 }}>{p.detail}</div>
          <div style={{ marginTop: 46, padding: "20px 28px", borderLeft: `4px solid ${C.red}`,
            background: "#1A1116", borderRadius: 12, fontSize: 28, color: "#FFB3BA" }}>
            来自客户真实截图（未打码部分为原图）
          </div>
        </div>
        <div style={{ width: 760, background: C.panel, border: `1px solid ${C.line}`,
          borderRadius: 24, padding: 24, boxShadow: "0 30px 80px #0008",
          transform: `translateX(${-x}px) rotate(${idx === 1 ? -1 : 0}deg)` }}>
          <Img src={staticFile(p.image)} style={{ width: "100%", borderRadius: 12, display: "block" }} />
          <div style={{ fontSize: 22, color: C.muted, marginTop: 16 }}>截图来源：客户 QQ 私聊 · {p.image.split("/").pop()}</div>
        </div>
      </AbsoluteFill>
    </Slide>
  );
}

function DetailScene() {
  const f = useCurrentFrame();
  const local = f - 660;
  const a = useFade(local, 0);
  return (
    <Slide>
      <AbsoluteFill style={{ justifyContent: "center", padding: 100, opacity: a }}>
        <Tag text="诊断过程" color={C.yellow} />
        <div style={{ fontSize: 72, fontWeight: 800, marginTop: 28 }}>先定位，再动手</div>
        <div style={{ marginTop: 48, display: "grid", gap: 24 }}>
          {[
            ["01", "复现问题", "拿到客户的 Codex / chatgpt.com 报错截图"],
            ["02", "区分原因", "排除账号故障，锁定网络出口 + DNS + 模型选择"],
            ["03", "验证方案", "用代理与正确模型，在相同环境复测通过"],
          ].map(([n, t, d], i) => {
            const sa = useFade(local, 14 + i * 16);
            return (
              <div key={n} style={{ opacity: sa, display: "flex", gap: 28, alignItems: "center",
                background: C.panel, border: `1px solid ${C.line}`, borderRadius: 18, padding: "24px 32px" }}>
                <div style={{ fontSize: 46, fontWeight: 800, color: C.yellow, width: 90 }}>{n}</div>
                <div>
                  <div style={{ fontSize: 40, fontWeight: 700 }}>{t}</div>
                  <div style={{ fontSize: 28, color: C.muted, marginTop: 6 }}>{d}</div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Slide>
  );
}

function SolveScene({ idx }: { idx: number }) {
  const f = useCurrentFrame();
  const local = f - 720 - idx * 120;
  const a = useFade(local, 0);
  return (
    <Slide bg="#0B1014">
      <AbsoluteFill style={{ justifyContent: "center", padding: 110, opacity: a }}>
        <Tag text={`我们的解决 ${idx + 1}/4`} color={C.green} />
        <div style={{ fontSize: 56, fontWeight: 800, marginTop: 32, lineHeight: 1.35, maxWidth: 1500 }}>
          {solutions[idx]}
        </div>
        <div style={{ marginTop: 40, display: "flex", gap: 18 }}>
          {[0, 1, 2, 3].map(i => (
            <div key={i} style={{ width: 120, height: 8, borderRadius: 8,
              background: i <= idx ? C.green : C.line }} />
          ))}
        </div>
      </AbsoluteFill>
    </Slide>
  );
}

function Cta() {
  const f = useCurrentFrame();
  const local = f - 1200;
  const a = useFade(local, 0);
  const s = spring({ frame: local, fps: FPS, config: { damping: 200 } });
  return (
    <Slide>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: a }}>
        <div style={{ textAlign: "center", transform: `scale(${0.96 + s * 0.04})` }}>
          <Tag text="问题解决了，然后呢？" color={C.blue} />
          <div style={{ fontSize: 80, fontWeight: 800, marginTop: 30 }}>遇到同类问题？</div>
          <div style={{ fontSize: 40, color: C.muted, marginTop: 20 }}>
            技术咨询 · 开源工具 · 远程协助
          </div>
          <div style={{ marginTop: 50, padding: "28px 46px", background: C.blue, borderRadius: 18,
            fontSize: 40, fontWeight: 800 }}>github.com/lilyco-42</div>
          <div style={{ marginTop: 36, fontSize: 26, color: C.muted }}>
            本案例素材来自真实客户授权 · 仓库含完整复现与解决文档
          </div>
        </div>
      </AbsoluteFill>
    </Slide>
  );
}

export const CasePromo: React.FC = () => {
  const f = useCurrentFrame();
  let scene: React.ReactNode;
  if (f < 180) scene = <Hook />;
  else if (f < 660) scene = <ProblemScene idx={Math.min(2, Math.floor((f - 180) / 160))} />;
  else if (f < 720) scene = <DetailScene />;
  else if (f < 1200) scene = <SolveScene idx={Math.min(3, Math.floor((f - 720) / 120))} />;
  else scene = <Cta />;

  return (
    <AbsoluteFill style={{ width: WIDTH, height: HEIGHT }}>
      {scene}
      <div style={{ position: "absolute", bottom: 24, left: 40, fontSize: 18, color: "#ffffff40" }}>
        Lilyco Case Promo · 真实问题 · 真实解决
      </div>
    </AbsoluteFill>
  );
};
