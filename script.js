/* Chill Study Corner — Liquid Glass */
:root {
  color-scheme: dark;
  --tint: .12;
  --dim: .20;
  --glass-rgb: 220 232 255;
  --fg: #f8f8ff;
  --muted: #d9e3f5;
  --accent: #83d9ff;
  --bg: radial-gradient(ellipse at 15% 12%, #ffb5c9 0%, transparent 36%),
        radial-gradient(ellipse at 84% 20%, #76c9f5 0%, transparent 40%),
        radial-gradient(ellipse at 50% 95%, #8071d7 0%, transparent 48%),
        linear-gradient(145deg, #17284a, #253a68 55%, #211d4a);
  --glass-blur: 14px;
}

* { box-sizing: border-box; }
[hidden] { display: none !important; }
html { min-height: 100%; scroll-behavior: smooth; }

body {
  margin: 0;
  min-height: 100vh;
  padding: 0 0 calc(112px + env(safe-area-inset-bottom));
  color: var(--fg);
  font: 500 15px/1.55 "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: var(--bg) fixed;
  background-size: cover;
  background-position: center;
  overflow-x: hidden;
  text-shadow: 0 1px 12px #08132955;
}

#bgv, .bg-shade, #sky, .stickers {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
#bgv { z-index: -4; object-fit: cover; }
.bg-shade { z-index: -3; background: rgba(4, 10, 25, var(--dim)); transition: background .2s; }
#sky { z-index: -2; opacity: .6; }
.stickers { z-index: -1; overflow: hidden; }

/* MÀN HÌNH MỞ ĐẦU (INTRO SCREEN) */
.intro-screen {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 20px;
  background: radial-gradient(circle at center, rgba(15, 25, 50, 0.25), rgba(8, 12, 28, 0.72));
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  transition: opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.85s cubic-bezier(0.22, 1, 0.36, 1),
              backdrop-filter 0.85s ease;
}

.intro-card {
  text-align: center;
  padding: 44px 36px;
  max-width: 420px;
  width: 100%;
  animation: intro-float 4s ease-in-out infinite alternate;
}

@keyframes intro-float {
  from { transform: translateY(0px); }
  to { transform: translateY(-8px); }
}

.intro-logo-wrap {
  width: 190px;
  height: 190px;
  margin: 0 auto 16px;
  border-radius: 36px;
  background: rgba(255, 255, 255, 0.92);
  display: grid;
  place-items: center;
  padding: 16px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.25), inset 0 1px 0 #fff;
}

.intro-logo { width: 100%; height: 100%; object-fit: contain; }
.intro-sub { font-size: 11px; letter-spacing: 0.22em; font-weight: 800; color: var(--muted); margin: 14px 0 26px; }
.intro-btn { padding: 13px 32px; font-size: 15px; letter-spacing: 0.02em; }

.intro-screen.leaving {
  opacity: 0;
  transform: scale(1.12);
  backdrop-filter: blur(0px);
  -webkit-backdrop-filter: blur(0px);
  pointer-events: none;
}

.app-layer {
  position: relative;
  z-index: 1;
  transition: opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.15s,
              transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.15s;
}

body.in-intro .app-layer {
  opacity: 0;
  transform: translateY(24px) scale(0.97);
  pointer-events: none;
}

/* VISUALIZER SÓNG NHẠC BÊN TRÁI */
.viz-widget {
  position: fixed;
  left: 22px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 9;
  padding: 12px 14px;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.viz-label {
  font-size: 8px;
  letter-spacing: 0.2em;
  font-weight: 800;
  color: var(--muted);
  opacity: 0.8;
}

/* MINI PLAYER NHỎ GỌN BÊN PHẢI (VỊ TRÍ ẢNH 5) */
.mini-player {
  position: fixed;
  right: 22px;
  bottom: 24px;
  z-index: 15;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 14px;
  border-radius: 99px;
  max-width: 280px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.45);
  animation: panel-in 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.mp-disc {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(255,255,255,0.28), rgba(255,255,255,0.06));
  border: 1px solid rgba(255,255,255,0.45);
  display: grid;
  place-items: center;
  font-size: 13px;
  flex: none;
}
.mp-disc.spinning { animation: spin-disc 6s linear infinite; }

.mp-meta { flex: 1; min-width: 0; }
.mp-title { font-size: 12px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mp-time { font-size: 10px; color: var(--muted); opacity: 0.8; font-variant-numeric: tabular-nums; }

.mp-btns { display: flex; align-items: center; gap: 4px; flex: none; }
.mp-btns button {
  border: 0;
  background: rgba(255, 255, 255, 0.14);
  width: 28px;
  height: 28px;
  border-radius: 50%;
  font-size: 11px;
  display: grid;
  place-items: center;
  transition: transform 0.18s, background 0.18s;
}
.mp-btns button:hover { background: rgba(255, 255, 255, 0.28); transform: scale(1.08); }
.mp-btns .mp-play {
  background: linear-gradient(135deg, #b6eaff, #78c9f4);
  color: #102642;
  font-weight: 800;
  width: 31px;
  height: 31px;
}
/* CUSTOM LIQUID GLASS DROPDOWN (THAY THẾ SELECT MẶC ĐỊNH) */
.glass-select {
  position: relative;
  display: inline-block;
}

.gs-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 36px;
  padding: 7px 14px;
  border-radius: 99px;
  border: 1px solid #ffffff2c;
  background: #ffffff15;
  font-size: 12.5px;
  font-weight: 600;
  transition: background .2s, border-color .2s;
}
.gs-trigger:hover { background: #ffffff26; }
.gs-trigger i { font-style: normal; opacity: .75; font-size: 11px; transition: transform .25s ease; }
.glass-select.open .gs-trigger i { transform: rotate(180deg); }

.gs-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  z-index: 60;
  min-width: 155px;
  padding: 6px;
  border-radius: 18px !important;
  background: rgba(20, 32, 58, 0.86) !important;
  backdrop-filter: blur(22px) saturate(180%) !important;
  -webkit-backdrop-filter: blur(22px) saturate(180%) !important;
  border: 1px solid rgba(255, 255, 255, 0.32) !important;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  display: flex;
  flex-direction: column;
  gap: 2px;
  opacity: 0;
  transform: translateY(-8px) scale(0.96);
  pointer-events: none;
  transition: opacity .22s ease, transform .22s cubic-bezier(.22, 1, .36, 1);
}

.glass-select.open .gs-menu {
  opacity: 1;
  transform: translateY(0) scale(1);
  pointer-events: auto;
}

.gs-menu button {
  border: 0;
  background: transparent;
  text-align: left;
  padding: 8px 12px;
  border-radius: 12px;
  font-size: 12.5px;
  color: #f8f8ff;
  white-space: nowrap;
  transition: background .15s;
}
.gs-menu button:hover { background: rgba(255, 255, 255, 0.16); }
.gs-menu button.on { background: rgba(131, 217, 255, 0.25); color: #9be4ff; font-weight: 700; }

.top-right-tools { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.brand-box { display: flex; align-items: center; gap: 10px; }
.nav-logo {
  width: 34px; height: 34px; border-radius: 10px; object-fit: contain;
  background: rgba(255, 255, 255, 0.92); padding: 3px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.hero { width: min(1120px, calc(100% - 36px)); margin: 0 auto; padding: 26px 8px 12px; }
.hero-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.eyebrow, .live-pill, .kicker, .dial-caption { font-size: 10px; letter-spacing: .18em; font-weight: 800; }
.eyebrow { display: flex; align-items: center; gap: 9px; color: #e5efffbd; }
.status-dot, .live-pill i { width: 7px; height: 7px; border-radius: 50%; background: #8ce6d0; box-shadow: 0 0 14px #8ce6d0; display: inline-block; }
.live-pill { display: flex; align-items: center; gap: 8px; padding: 7px 14px; border: 1px solid #ffffff28; border-radius: 99px; background: #ffffff10; color: #e7f4ff; backdrop-filter: blur(8px); }
.live-pill i { width: 6px; height: 6px; }

.clock-wrap { padding: 22px 0 8px; text-align: center; }
.hero-clock {
  font-family: "Plus Jakarta Sans", "Helvetica Neue", sans-serif;
  font-size: clamp(5rem, 15vw, 10.5rem);
  font-weight: 300; line-height: .95; letter-spacing: -.06em; font-variant-numeric: tabular-nums;
  color: transparent;
  background: linear-gradient(115deg, #fff 4%, #f8dce8 36%, #d8eaff 68%, #fff 96%);
  -webkit-background-clip: text; background-clip: text;
  filter: drop-shadow(0 8px 22px #101b3b55); text-shadow: none; white-space: nowrap;
}
.clock-bottom { display: flex; justify-content: center; align-items: center; gap: 10px; margin-top: 12px; color: #edf4ffdc; font-size: 13px; text-transform: capitalize; }
.clock-caption { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: #d8e8ff9c; }

.workspace {
  width: min(1040px, calc(100% - 32px));
  margin: 0 auto;
  display: flex; justify-content: center; align-items: flex-start; gap: 20px;
  padding: 6px 0 28px;
}

main { width: 100%; max-width: 540px; display: grid; grid-template-columns: 1fr; align-items: start; gap: 18px; flex: 1 1 540px; }

.glass {
  background: rgba(var(--glass-rgb) / var(--tint));
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(165%);
  backdrop-filter: blur(var(--glass-blur)) saturate(165%);
  border: 1px solid #ffffff35; border-top-color: #ffffff68;
  box-shadow: inset 0 1px 0 #ffffff48, inset 0 -1px 0 #ffffff0d, 0 18px 50px #07142e35;
  border-radius: 28px;
}

.panel { padding: 24px; min-width: 0; animation: panel-in .4s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes panel-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.section-heading { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-bottom: 18px; }
.kicker { display: block; color: var(--muted); opacity: .75; margin-bottom: 3px; font-size: 9px; }
h2 { font-size: 21px; line-height: 1.25; margin: 0; font-weight: 800; letter-spacing: -.03em; }
.heading-icon { width: 38px; height: 38px; border-radius: 14px; display: grid; place-items: center; background: #ffffff19; border: 1px solid #ffffff25; font-size: 20px; color: #e7f5ff; }

.dial { position: relative; display: grid; place-items: center; width: min(230px, 68vw); aspect-ratio: 1; margin: 8px auto 18px; }
.dial svg { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); overflow: visible; }
.dial circle { fill: none; stroke-width: 2.6; }
.dial-track { stroke: #ffffff25; }
#ring { stroke: var(--accent); stroke-linecap: round; stroke-dasharray: 276.46; stroke-dashoffset: 0; transition: stroke-dashoffset .4s linear; filter: drop-shadow(0 0 6px #83d9ff77); }
.dial-content { text-align: center; }
.dial #time { font-size: clamp(42px, 8vw, 54px); font-weight: 400; letter-spacing: -.05em; font-variant-numeric: tabular-nums; line-height: 1.05; }
.dial-caption { display: block; margin-top: 8px; font-size: 8px; color: var(--muted); opacity: .7; }

.row { display: flex; flex-wrap: wrap; gap: 9px; align-items: center; }
.action-row { justify-content: center; }

.button {
  min-height: 40px;
  padding: 9px 16px;
  border-radius: 99px;
  border: 1px solid #ffffff2c;
  background: #ffffff15;
  box-shadow: inset 0 1px 0 #ffffff25;
  transition: transform .2s, background .2s, border-color .2s;
}
.button:hover { transform: translateY(-2px); background: #ffffff28; }
.button:active { transform: scale(.97); }
.button.primary {
  background: linear-gradient(135deg, #b6eaff, #78c9f4);
  color: #102642;
  border-color: #ffffff85;
  font-weight: 800;
  text-shadow: none;
  box-shadow: 0 5px 18px #69c9f433, inset 0 1px 0 #fff;
}
.button.soft { background: #ffffff14; }
.button.on { background: #ffffff35; border-color: var(--accent); }
#go.running { background: linear-gradient(135deg, #ffd7a4, #ffad9e); color: #482b30; }

/* CON LĂN CUỘN CHUỘT CHỈNH SỐ PHÚT (WHEEL PICKER + ANIMATION) */
.duration-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 20px; }
.field { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-width: 0; }

.wheel-card {
  display: block;
  padding: 12px 14px;
  border-radius: 18px;
  background: #ffffff0e;
  border: 1px solid #ffffff1c;
  cursor: ns-resize;
  user-select: none;
  transition: background .2s, border-color .2s, transform .2s;
}
.wheel-card:hover {
  background: #ffffff18;
  border-color: rgba(131, 217, 255, 0.45);
}
.wheel-card > span {
  display: block;
  color: var(--muted);
  font-size: 12px;
  margin-bottom: 6px;
}

.wheel-box {
  display: flex;
  align-items: center;
  gap: 7px;
}

.wheel-step {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid #ffffff28;
  background: #ffffff14;
  font-size: 14px;
  font-weight: 700;
  display: grid;
  place-items: center;
  padding: 0;
  line-height: 1;
  transition: background .15s, transform .15s;
}
.wheel-step:hover { background: #ffffff2e; transform: scale(1.1); }
.wheel-step:active { transform: scale(0.92); }

.wheel-viewport {
  min-width: 34px;
  height: 28px;
  overflow: hidden;
  display: grid;
  place-items: center;
}

.wheel-num {
  display: inline-block;
  font-size: 21px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.wheel-num.roll-up { animation: rollUp .22s cubic-bezier(.22, 1, .36, 1); }
.wheel-num.roll-down { animation: rollDown .22s cubic-bezier(.22, 1, .36, 1); }

@keyframes rollUp {
  0% { opacity: 0; transform: translateY(14px) scale(0.85); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes rollDown {
  0% { opacity: 0; transform: translateY(-14px) scale(0.85); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

.wheel-box small { color: var(--muted); opacity: .75; margin-left: auto; }
/* KHUNG LỜI BÀI HÁT BÊN PHẢI (SPOTIFY STYLE) */
.lyrics-card {
  width: 340px;
  max-width: 100%;
  flex: 0 0 340px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  max-height: 520px;
  animation: panel-in .4s cubic-bezier(.2, .8, .2, 1) both;
}

.lyrics-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

.lyrics-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 240px;
}

.lyrics-close {
  border: 0;
  background: #ffffff18;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  font-size: 16px;
  display: grid;
  place-items: center;
}

.lyrics-search-row {
  display: flex;
  gap: 6px;
  margin-bottom: 12px;
}

.lyrics-search-row input {
  flex: 1;
  padding: 7px 11px !important;
  font-size: 12px;
}

.lyrics-search-row .button {
  min-height: 34px;
  padding: 6px 12px;
  font-size: 12px;
}

.lyrics-body {
  flex: 1;
  overflow-y: auto;
  padding: 14px 6px;
  scroll-behavior: smooth;
  mask-image: linear-gradient(to bottom, transparent, black 12%, black 88%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 12%, black 88%, transparent);
  scrollbar-width: none;
}
.lyrics-body::-webkit-scrollbar { display: none; }

.lyric-line {
  font-size: 15px;
  font-weight: 600;
  line-height: 1.5;
  margin: 12px 0;
  color: var(--fg);
  opacity: 0.35;
  transform-origin: left center;
  transform: scale(0.96);
  transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), color 0.35s ease, text-shadow 0.35s ease;
  cursor: pointer;
}

.lyric-line:hover { opacity: 0.7; }

.lyric-line.active {
  opacity: 1;
  font-weight: 800;
  transform: scale(1.04);
  color: #ffffff;
  text-shadow: 0 0 18px var(--accent);
}

.lyric-line.plain {
  opacity: 0.85;
  transform: none;
  cursor: default;
  font-size: 14px;
  margin: 8px 0;
}

.lyric-placeholder {
  text-align: center;
  font-size: 13px;
  color: var(--muted);
  opacity: 0.75;
  margin: 40px 10px;
}

input:not([type=range]):not([type=checkbox]) {
  min-width: 0;
  color: var(--fg);
  background: #ffffff15;
  border: 1px solid #ffffff2a;
  border-radius: 14px;
  padding: 10px 13px;
  outline: none;
}
input::placeholder { color: var(--muted); opacity: .65; }
input:focus { border-color: #a7e4ff !important; box-shadow: 0 0 0 3px #83d9ff20; }

.task-form { margin-bottom: 10px; }
.task-form input { flex: 1; width: 100%; }
.task-form .button { flex-shrink: 0; }

.clean-list { list-style: none; margin: 12px 0 0; padding: 0; max-height: 240px; overflow: auto; }
.clean-list li { display: flex; align-items: center; gap: 10px; padding: 10px 12px; margin: 6px 0; border: 1px solid #ffffff1a; background: #ffffff0e; border-radius: 14px; overflow-wrap: anywhere; }
.clean-list li span { flex: 1; min-width: 0; }
.clean-list li.done { opacity: .55; }
.clean-list li.done span { text-decoration: line-through; }
.clean-list li button { border: 0; background: #ffffff18; border-radius: 10px; padding: 5px 10px; }
.clean-list input[type=checkbox], .check-field input { accent-color: #8bdcff; width: 16px; height: 16px; cursor: pointer; }

.helper { font-size: 12px; color: var(--muted); opacity: .8; margin: 10px 0 0; }
iframe { width: 100%; height: 352px; border: 0; border-radius: 18px; margin-top: 10px; background: #111; }
.link-row { margin-top: 12px; }
.link-row a { text-decoration: none; font-size: 12px; display: inline-flex; align-items: center; }

/* CUSTOM LIQUID GLASS AUDIO PLAYER */
.glass-player {
  margin: 14px 0;
  padding: 16px;
  border-radius: 22px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.05));
  border: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 10px 25px rgba(0, 0, 0, 0.15);
}

.gp-top { display: flex; align-items: center; gap: 12px; }
.gp-disc {
  width: 46px; height: 46px; border-radius: 50%;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.05));
  border: 1px solid rgba(255, 255, 255, 0.4);
  display: grid; place-items: center; font-size: 18px; flex: none;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
}
.gp-disc.spinning { animation: spin-disc 6s linear infinite; }
@keyframes spin-disc { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

.gp-info { flex: 1; min-width: 0; }
.gp-title { font-weight: 700; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.gp-time { font-size: 11px; color: var(--muted); opacity: 0.8; font-variant-numeric: tabular-nums; margin-top: 2px; }

.gp-play-btn {
  width: 44px; height: 44px; border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.7);
  background: linear-gradient(135deg, #b6eaff, #78c9f4);
  color: #102642; font-size: 15px; font-weight: 800;
  display: grid; place-items: center; flex: none;
  box-shadow: 0 4px 16px rgba(105, 201, 244, 0.35);
  transition: transform 0.2s;
}
.gp-play-btn:hover { transform: scale(1.06); }
.gp-play-btn:active { transform: scale(0.95); }

.gp-seek { width: 100% !important; margin: 14px 0 10px; height: 5px; accent-color: var(--accent); }
.gp-controls { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.gp-controls .button { min-height: 34px; padding: 6px 12px; font-size: 12px; }
.gp-vol { display: flex; align-items: center; gap: 6px; font-size: 13px; }
.gp-vol input[type=range] { width: 75px; min-width: 60px; }

/* NÚT CHỌN FILE KÍNH MỜ ĐA NGÔN NGỮ */
.file-field { display: flex; flex-direction: column; gap: 9px; padding: 13px; margin: 10px 0; border: 1px dashed #ffffff48; border-radius: 16px; color: var(--muted); font-size: 13px; background: #ffffff06; cursor: pointer; }
.file-btn-row { display: flex; align-items: center; gap: 10px; min-width: 0; }
.file-fake-btn { min-height: 34px; padding: 6px 14px; font-size: 12px; flex: none; }
.file-btn-row small { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; opacity: .85; }

.range-field { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 14px 0; font-size: 13px; color: var(--fg); }
input[type=range] { width: 48%; min-width: 90px; accent-color: var(--accent); cursor: pointer; }
.check-field { display: flex; align-items: center; gap: 9px; margin: 14px 0; font-size: 13px; cursor: pointer; }
.select-field .button { padding: 7px 12px; min-height: 34px; font-size: 12px; }

.theme-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.theme-choice { display: flex; align-items: center; gap: 9px; text-align: left; border: 1px solid #ffffff22; border-radius: 13px; padding: 9px 11px; background: #ffffff0e; color: inherit; font-size: 12px; transition: .2s; }
.theme-choice:hover { background: #ffffff1a; }
.theme-choice.on { background: #ffffff28; border-color: #ffffff80; box-shadow: 0 0 0 1px #ffffff25; font-weight: 700; }

.swatch { width: 19px; height: 19px; border-radius: 50%; border: 1px solid #ffffff55; flex: none; }
.swatch.default { background: linear-gradient(135deg, #ff9bb3, #5ec8e5, #8b6cf0); }
.swatch.light { background: linear-gradient(135deg, #fff, #c8dcff); }
.swatch.dark { background: linear-gradient(135deg, #555, #080812); }
.swatch.dracula { background: linear-gradient(135deg, #bd93f9, #ff79c6); }
.swatch.tokyo { background: linear-gradient(135deg, #7aa2f7, #1a1b26); }
.swatch.cyber { background: linear-gradient(135deg, #05d9e8, #ff2a6d); }
.swatch.sakura { background: linear-gradient(135deg, #ff9dbb, #9c6aa8); }
.swatch.forest { background: linear-gradient(135deg, #a8e063, #0f2a22); }
.swatch.ocean { background: linear-gradient(135deg, #64d2ff, #04142b); }
.swatch.noel { background: linear-gradient(135deg, #c0392b, #1e7a46); }

/* Dock điều hướng */
.dock {
  position: fixed;
  z-index: 10;
  left: 50%;
  bottom: calc(14px + env(safe-area-inset-bottom));
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 7px;
  width: max-content;
  max-width: calc(100% - 20px);
  overflow-x: auto;
  border-radius: 24px;
  background: rgba(var(--glass-rgb) / .18);
  box-shadow: 0 12px 40px #0004, inset 0 1px 0 #ffffff50;
  scrollbar-width: none;
}
.dock::-webkit-scrollbar { display: none; }
.dock button { flex: 0 0 auto; min-width: 62px; display: flex; flex-direction: column; align-items: center; gap: 2px; border: 0; background: transparent; border-radius: 16px; padding: 7px 8px; color: var(--fg); transition: .2s; }
.dock button:hover { background: #ffffff18; }
.dock button > span { font-size: 19px; line-height: 1.2; }
.dock small { font-size: 9.5px; white-space: nowrap; opacity: .88; }
.dock button.on { background: #ffffff2d; box-shadow: inset 0 1px 0 #ffffff45; font-weight: 700; }

/* Hiệu ứng gợn nước khi chạm */
.drop { position: fixed; z-index: 20; width: 42px; height: 42px; margin: -21px; border-radius: 50%; pointer-events: none; border: 1px solid #ffffff9c; box-shadow: inset 2px 2px 7px #ffffff8c; backdrop-filter: blur(2px) brightness(1.2); animation: drip .65s ease-out forwards; }
@keyframes drip { from { transform: scale(.2); opacity:.8; } to { transform: scale(1.8); opacity: 0; } }

/* Sticker trang trí trôi nhẹ */
.sticker { position: absolute; font-size: 32px; opacity: .52; filter: drop-shadow(0 6px 14px #0004); animation: float 9s ease-in-out infinite alternate; }
.s1 { top: 10%; left: 7%; animation-delay: 0s; }
.s2 { top: 18%; right: 9%; animation-delay: -2s; }
.s3 { top: 45%; left: 5%; animation-delay: -4s; }
.s4 { top: 52%; right: 6%; animation-delay: -1s; }
.s5 { bottom: 22%; left: 10%; animation-delay: -3s; }
.s6 { bottom: 18%; right: 11%; animation-delay: -5s; }
.s7 { top: 30%; left: 14%; animation-delay: -6s; }
.s8 { bottom: 35%; right: 14%; animation-delay: -2.5s; }
@keyframes float { from { transform: translateY(0) rotate(-6deg); } to { transform: translateY(-16px) rotate(8deg); } }

:root .s1::before { content: "✨"; }
:root .s2::before { content: "☁️"; }
:root .s3::before { content: "🌙"; }
:root .s4::before { content: "💫"; }

/* Themes */
[data-theme=light] { color-scheme: light; --fg: #1e293b; --muted: #475569; --glass-rgb: 255 255 255; --accent: #0284c7; --bg: linear-gradient(135deg, #eaf3ff, #fbeaf4 55%, #dcecff); text-shadow: none; }
[data-theme=light] .hero-clock { background: linear-gradient(115deg, #1e293b 10%, #3b82f6 55%, #ec4899 95%); -webkit-background-clip: text; background-clip: text; filter: none; }
[data-theme=light] .eyebrow, [data-theme=light] .live-pill, [data-theme=light] .clock-bottom, [data-theme=light] .heading-icon { color: #334155; }
[data-theme=light] .lyric-line.active { color: #0284c7; text-shadow: none; }

[data-theme=dark] { --glass-rgb: 85 91 115; --accent: #8bdcff; --bg: linear-gradient(160deg, #1c1c2e, #05060d); }
[data-theme=dracula] { --glass-rgb: 98 114 164; --accent: #ff79c6; --bg: radial-gradient(circle at 20% 20%, #bd93f955, transparent 50%), #282a36; }
[data-theme=tokyo] { --fg: #dce5ff; --glass-rgb: 74 94 145; --accent: #7aa2f7; --bg: radial-gradient(circle at 80% 10%, #7aa2f755, transparent 55%), #1a1b26; }
[data-theme=cyber] { --fg: #e6fcff; --glass-rgb: 5 120 145; --accent: #05d9e8; --bg: linear-gradient(160deg, #0d0221, #541388 60%, #ff2a6d); }
[data-theme=sakura] { --glass-rgb: 190 111 151; --accent: #ff9fbd; --bg: linear-gradient(160deg, #b9577c, #f0a6bd, #7d5a94); }
[data-theme=forest] { --glass-rgb: 65 112 83; --accent: #a8e063; --bg: linear-gradient(160deg, #0f2a22, #2f6b4f, #173b33); }
[data-theme=ocean] { --glass-rgb: 45 111 150; --accent: #64d2ff; --bg: linear-gradient(180deg, #2a8fbd, #0b3d66, #04142b); }
[data-theme=noel] { --glass-rgb: 100 115 105; --accent: #ffd166; --bg: radial-gradient(circle at 20% 10%, #c0392b, transparent 50%), radial-gradient(circle at 80% 90%, #1e7a46, transparent 55%), #14213d; }

/* Sticker theo từng Theme */
:root[data-theme="cyber"] .s1::before { content: "👾"; }
:root[data-theme="cyber"] .s2::before { content: "🕹️"; }
:root[data-theme="cyber"] .s3::before { content: "🔮"; }
:root[data-theme="cyber"] .s4::before { content: "⚡"; }
:root[data-theme="cyber"] .s5::before { content: "🛸"; }
:root[data-theme="cyber"] .s6::before { content: "✨"; }
:root[data-theme="cyber"] .s7::before { content: "💫"; }
:root[data-theme="cyber"] .s8::before { content: "⚡"; }

:root[data-theme="sakura"] .s1::before { content: "🌸"; }
:root[data-theme="sakura"] .s2::before { content: "🦋"; }
:root[data-theme="sakura"] .s3::before { content: "🌺"; }
:root[data-theme="sakura"] .s4::before { content: "🌷"; }
:root[data-theme="sakura"] .s5::before { content: "🌸"; }
:root[data-theme="sakura"] .s6::before { content: "💕"; }
:root[data-theme="sakura"] .s7::before { content: "🌼"; }
:root[data-theme="sakura"] .s8::before { content: "✨"; }

:root[data-theme="forest"] .s1::before { content: "🍃"; }
:root[data-theme="forest"] .s2::before { content: "🍄"; }
:root[data-theme="forest"] .s3::before { content: "🦋"; }
:root[data-theme="forest"] .s4::before { content: "🌿"; }
:root[data-theme="forest"] .s5::before { content: "🌱"; }
:root[data-theme="forest"] .s6::before { content: "🌳"; }
:root[data-theme="forest"] .s7::before { content: "🍀"; }
:root[data-theme="forest"] .s8::before { content: "✨"; }

:root[data-theme="ocean"] .s1::before { content: "🐬"; }
:root[data-theme="ocean"] .s2::before { content: "🫧"; }
:root[data-theme="ocean"] .s3::before { content: "🐚"; }
:root[data-theme="ocean"] .s4::before { content: "🌊"; }
:root[data-theme="ocean"] .s5::before { content: "🐠"; }
:root[data-theme="ocean"] .s6::before { content: "🪼"; }
:root[data-theme="ocean"] .s7::before { content: "🫧"; }
:root[data-theme="ocean"] .s8::before { content: "⭐"; }

:root[data-theme="noel"] .s1::before { content: "🎄"; }
:root[data-theme="noel"] .s2::before { content: "❄️"; }
:root[data-theme="noel"] .s3::before { content: "🎁"; }
:root[data-theme="noel"] .s4::before { content: "⭐"; }
:root[data-theme="noel"] .s5::before { content: "🦌"; }
:root[data-theme="noel"] .s6::before { content: "☃️"; }
:root[data-theme="noel"] .s7::before { content: "🔔"; }
:root[data-theme="noel"] .s8::before { content: "✨"; }

@media (max-width: 1024px) {
  .viz-widget, .mini-player { display: none; }
  .workspace { flex-direction: column; align-items: center; }
  .lyrics-card { width: 100%; max-width: 540px; flex: none; max-height: 360px; }
}

@media (max-width: 600px) {
  .hero { padding-top: 20px; }
  .clock-wrap { padding: 20px 0 10px; }
  .hero-clock { font-size: clamp(4.8rem, 22vw, 7.5rem); }
  .workspace { width: calc(100% - 22px); gap: 12px; }
  .panel { padding: 18px; border-radius: 24px; }
  .dock { bottom: calc(8px + env(safe-area-inset-bottom)); max-width: calc(100% - 12px); }
  .dock button { min-width: 54px; padding: 7px 5px; }
  .sticker { font-size: 24px; opacity: .42; }
  .s3, .s6, .s8 { opacity: .22; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; animation: none !important; transition: none !important; }
  .sticker { animation: none; }
}
.lang-pill {
  padding: 6px 14px;
  min-height: 32px;
  font-size: 12px;
  border-radius: 99px;
  border: 1px solid #ffffff28;
  background: #ffffff12;
  color: var(--fg);
  backdrop-filter: blur(8px);
}
// 16. TÍCH HỢP SPOTIFY OAUTH 2.0 PKCE (PHẦN 1: XÁC THỰC ĐĂNG NHẬP)
const SPOTIFY_CLIENT_ID = '866fb7895a66408e979a5ba64eb223b4';
const SP_HOST = ['spotify', 'com'].join('.');
const SPOTIFY_REDIRECT = 'https://hx2t1.' + ['github', 'io/chill-study-corner/'].join('.');
const SPOTIFY_SCOPES = 'user-read-private playlist-read-private playlist-read-collaborative';

let spToken = load('sp_token', '');
let spExpiry = load('sp_expiry', 0);

function generateRandomString(len) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const arr = crypto.getRandomValues(new Uint8Array(len));
  return Array.from(arr, x => chars[x % chars.length]).join('');
}

async function sha256(plain) {
  const data = new TextEncoder().encode(plain);
  return crypto.subtle.digest('SHA-256', data);
}

function base64urlencode(buf) {
  return btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function loginSpotify() {
  if (!SPOTIFY_CLIENT_ID || SPOTIFY_CLIENT_ID.includes('DAN_MA')) {
    $('#msg').textContent = 'Bạn chưa dán SPOTIFY_CLIENT_ID vào file script.js!';
    return;
  }
  const verifier = generateRandomString(64);
  localStorage.setItem('sp_verifier', verifier);
  const challenge = base64urlencode(await sha256(verifier));

  const authUrl = new URL(`https://accounts.${SP_HOST}/authorize`);
  authUrl.search = new URLSearchParams({
    response_type: 'code',
    client_id: SPOTIFY_CLIENT_ID,
    scope: SPOTIFY_SCOPES,
    code_challenge_method: 'S256',
    code_challenge: challenge,
    redirect_uri: SPOTIFY_REDIRECT
  });
  location.href = authUrl.toString();
}

async function handleSpotifyCallback() {
  const params = new URLSearchParams(location.search);
  const code = params.get('code');
  const verifier = localStorage.getItem('sp_verifier');
  if (!code || !verifier) return;

  history.replaceState({}, document.title, SPOTIFY_REDIRECT);
  try {
    const res = await fetch(`https://accounts.${SP_HOST}/api/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: SPOTIFY_CLIENT_ID,
        grant_type: 'authorization_code',
        code,
        redirect_uri: SPOTIFY_REDIRECT,
        code_verifier: verifier
      })
    });
    const data = await res.json();
    if (data.access_token) {
      spToken = data.access_token;
      spExpiry = Date.now() + (data.expires_in - 60) * 1000;
      save('sp_token', spToken);
      save('sp_expiry', spExpiry);
      localStorage.removeItem('sp_verifier');
      openPanel('music');
    }
  } catch {}
}
// TÍCH HỢP SPOTIFY (PHẦN 2: TÌM KIẾM, PLAYLIST & PHÁT NHẠC)
async function spotifyFetch(endpoint) {
  if (!spToken || Date.now() > spExpiry) return null;
  const res = await fetch(`https://api.${SP_HOST}/v1${endpoint}`, {
    headers: { Authorization: 'Bearer ' + spToken }
  });
  if (res.status === 401) {
    logoutSpotify();
    return null;
  }
  return res.json();
}

function logoutSpotify() {
  spToken = '';
  spExpiry = 0;
  save('sp_token', '');
  save('sp_expiry', 0);
  updateSpotifyUI();
}

async function updateSpotifyUI() {
  const loggedIn = Boolean(spToken && Date.now() < spExpiry);
  $('#sp-login-btn').hidden = loggedIn;
  $('#sp-user-bar').hidden = !loggedIn;
  $('#sp-studio').hidden = !loggedIn;

  if (loggedIn) {
    const me = await spotifyFetch('/me');
    if (me && me.display_name) {
      $('#sp-user-name').textContent = `🟢 ${me.display_name}`;
    }
    loadMySpotifyPlaylists();
  }
}

function playSpotifyEmbed(type, id, titleForLyrics) {
  const player = $('#player');
  player.src = `https://open.${SP_HOST}/embed/${type}/${id}?utm_source=generator&theme=0`;
  player.hidden = false;
  if (titleForLyrics && typeof fetchLyrics === 'function') {
    fetchLyrics(titleForLyrics);
  }
}

function renderSpotifyItems(items, type) {
  const list = $('#sp-results');
  list.replaceChildren();
  if (!items || !items.length) {
    const li = document.createElement('li');
    li.textContent = 'Không tìm thấy kết quả.';
    list.append(li);
    return;
  }

  items.forEach(item => {
    if (!item) return;
    const li = document.createElement('li');
    const imgUrl = (type === 'track' ? item.album?.images?.[2]?.url : item.images?.[0]?.url) || 'logo.png';
    const subText = type === 'track'
      ? item.artists.map(a => a.name).join(', ')
      : `${item.tracks?.total || 0} bài hát`;

    const img = document.createElement('img');
    img.src = imgUrl;
    img.className = 'sp-thumb';
    img.alt = '';

    const meta = document.createElement('div');
    meta.className = 'sp-track-meta';
    meta.innerHTML = `<div class="sp-track-name">${item.name}</div><div class="sp-track-sub">${subText}</div>`;

    li.append(img, meta);
    li.addEventListener('click', () => {
      const lyricQuery = type === 'track' ? `${item.name} ${subText}` : item.name;
      playSpotifyEmbed(type, item.id, lyricQuery);
    });
    list.append(li);
  });
}

async function searchSpotify(q) {
  if (!q.trim()) return;
  $('#sp-tab-search').classList.add('on');
  $('#sp-tab-playlists').classList.remove('on');
  const data = await spotifyFetch(`/search?type=track&limit=15&q=${encodeURIComponent(q)}`);
  if (data && data.tracks && data.tracks.items) renderSpotifyItems(data.tracks.items, 'track');
}

async function loadMySpotifyPlaylists() {
  $('#sp-tab-playlists').classList.add('on');
  $('#sp-tab-search').classList.remove('on');
  const data = await spotifyFetch('/me/playlists?limit=20');
  if (data && data.items) renderSpotifyItems(data.items, 'playlist');
}

$('#sp-login-btn')?.addEventListener('click', loginSpotify);
$('#sp-logout-btn')?.addEventListener('click', logoutSpotify);
$('#sp-search-form')?.addEventListener('submit', e => {
  e.preventDefault();
  searchSpotify($('#sp-query').value);
});
$('#sp-tab-playlists')?.addEventListener('click', loadMySpotifyPlaylists);
$('#sp-tab-search')?.addEventListener('click', () => {
  const q = $('#sp-query').value;
  if (q.trim()) searchSpotify(q);
});

handleSpotifyCallback().then(updateSpotifyUI);

