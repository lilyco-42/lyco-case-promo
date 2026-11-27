# Lilyco 真实案例引流：问题 → 解决

> 一个真实技术咨询案例的可视化落地页 + 程序化视频。
> 主角是 QQ 客户「啵啵捏」，他遇到 Codex 响应缓慢 / chatgpt.com 连接不稳 / 模型与插件配置问题，我们远程逐项解决。
> **报错截图是核心素材**，均来自客户私聊原图（已去除含个人信息的收款码/远程码图）。

## 这是什么（What）

- `src/App.tsx`：shadcn/ui 风格落地页，按 **what / why / how** 三段讲清案例，内嵌视频。
- `src/video/`：Remotion 视频源码，45 秒 1080p，把「客户问题 → 诊断 → 解决 → 引流」做成一镜到底。
- `public/assets/`：5 张真实报错截图（Codex taking longer than usual、chatgpt.com:443、GPT 模型选择等）。

## 为什么这么做（Why）

展示真实问题比抽象宣传更有说服力：客户自己发的报错图 + 我们一步步解决的证据，
既解释了「我们到底解决什么问题」，也沉淀成可复用的技术咨询案例库。

## 怎么用（How）

```bash
npm install

# 落地页（开发）
npm run dev            # http://localhost:5173

# 落地页（生产构建 + 预览）
npm run build
npm run preview

# 视频
npm run video:studio   # Remotion Studio 交互式预览
npm run video:render   # 渲染 out/case-promo.mp4
npm run video:still    # 生成封面 poster.png
```

渲染前需要本机有 Chromium/Chrome（Remotion 会自动下载 headless shell）。

## 技术与素材

- Remotion 4 + React 19 + TypeScript
- Vite 6 + Tailwind CSS 4 + shadcn/ui 风格组件（Card / Button / Badge）
- 视频构成（45s / 1350 帧）：开场钩子（6s）→ 3 张真实报错截图（16s）→ 诊断过程（2s）→ 4 步解决（16s）→ 引流 CTA（5s，含 GitHub 与技术咨询）
- 客户聊天原文导出见 `docs/聊天记录-啵啵捏.txt`（脱敏节选）

## 许可与隐私

MIT。截图仅作技术案例展示，已剔除收款码、远程控制码等个人敏感信息。
如需用于商业宣传，请先取得当事人授权。
