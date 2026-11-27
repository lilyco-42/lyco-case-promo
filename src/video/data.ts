export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION_SEC = 45;

export const timeline = [
  { start: 0, end: 180, kind: "hook" },
  { start: 180, end: 480, kind: "problem" },
  { start: 480, end: 720, kind: "detail" },
  { start: 720, end: 960, kind: "solve" },
  { start: 960, end: 1200, kind: "solve" },
  { start: 1200, end: DURATION_SEC * FPS, kind: "cta" },
] as const;

export const problems = [
  {
    title: "Codex 卡在 “This is taking longer than usual”",
    detail: "输入指令后长时间无响应，客户以为账号或模型坏了",
    image: "assets/codex-slow.png",
  },
  {
    title: "chatgpt.com 连接反复重连",
    detail: "443 连接不稳定，网页版和插件都受影响",
    image: "assets/chatgpt-connection.png",
  },
  {
    title: "GPT 模型选错、VSCode 插件不会配",
    detail: "用了不支持的模型、Codex 插件没接上代理",
    image: "assets/gpt-model.png",
  },
];

export const solutions = [
  "定位为网络出口与 DNS 问题，不是账号故障",
  "配置专属代理 + 国内可用 DNS，走稳定线路",
  "切换正确模型，重装并接入 Codex CLI / VSCode 插件",
  "远程协助装机（ToDesk）并交付后续咨询",
];
