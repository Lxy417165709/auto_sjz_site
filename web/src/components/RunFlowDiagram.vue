<template>
  <section class="rf" aria-labelledby="rf-title">
    <header class="rf-head">
      <div>
        <p class="rf-eyebrow">脚本运行流程</p>
        <h2 id="rf-title" class="rf-title">脚本整体运行流程：有号就干活，没号熄屏等下一轮</h2>
        <p class="rf-sub">脚本开启后按轮次循环：每轮先看当前有没有可用账号；有号就登录并执行该账号的业务模块，本轮还有号就切号接着跑；所有号都跑完（或当前没有号）就熄屏，等待下一轮自动开始。</p>
      </div>
      <span class="rf-count">1 轮循环 · 自动切号 · 自动熄屏</span>
    </header>

    <div class="rf-board">
      <!-- 桌面端：横向流程图 -->
      <svg
        class="rf-svg rf-desktop"
        viewBox="0 0 1200 600"
        role="img"
        ariaLabel="脚本整体运行流程图"
      >
        <defs>
          <linearGradient id="rfD-entry" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#3558e3" />
            <stop offset="100%" stop-color="#1f3fc4" />
          </linearGradient>
          <linearGradient id="rfD-night" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#172b58" />
            <stop offset="100%" stop-color="#0a1730" />
          </linearGradient>
          <linearGradient id="rfD-soft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7fbff" />
            <stop offset="100%" stop-color="#edf5ff" />
          </linearGradient>
          <filter id="rfD-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#1c3f8f" flood-opacity="0.12" />
          </filter>
          <marker id="rfD-arrow" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#7f97c2" />
          </marker>
          <marker id="rfD-arrow-orange" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#e08326" />
          </marker>
          <marker id="rfD-arrow-blue" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#2447d6" />
          </marker>
        </defs>

        <!-- 主链路箭头 -->
        <path class="rf-line" d="M206 148 H238" marker-end="url(#rfD-arrow)" />
        <path class="rf-line" d="M454 148 H500" marker-end="url(#rfD-arrow)" />
        <path class="rf-line" d="M678 148 H716" marker-end="url(#rfD-arrow)" />
        <path class="rf-line" d="M932 148 H954" marker-end="url(#rfD-arrow)" />

        <!-- D2 没有号 → 熄屏 -->
        <path class="rf-line" d="M1062 206 V292" marker-end="url(#rfD-arrow)" />
        <text class="rf-edge rf-edge-muted" x="1074" y="244">没有号了</text>

        <!-- D1 没有号 → 熄屏（下方汇合） -->
        <path class="rf-line rf-corner" d="M350 208 V342 H966" marker-end="url(#rfD-arrow)" />
        <text class="rf-edge rf-edge-muted" x="362" y="236">没有号</text>

        <!-- 熄屏 → 等待下一轮 -->
        <path class="rf-line" d="M1062 384 V420" marker-end="url(#rfD-arrow)" />

        <!-- 切号回路：还有账号 → 切号 → 回到登录账号 -->
        <path class="rf-loop rf-loop-orange" d="M1062 90 V39 H926" marker-end="url(#rfD-arrow-orange)" />
        <text class="rf-edge rf-edge-orange" x="1010" y="28">还有号</text>
        <path class="rf-loop rf-loop-orange" d="M742 39 H593 V96" marker-end="url(#rfD-arrow-orange)" />

        <!-- 下一轮回路：等待下一轮 → 回到判断是否有号 -->
        <path class="rf-loop rf-loop-blue" d="M1062 508 V556 H224 V148" />
        <circle cx="224" cy="148" r="4.5" fill="#2447d6" />
        <rect x="566" y="541" width="148" height="28" rx="14" fill="#eef4ff" stroke="#c9dbf7" />
        <text class="rf-chip-text" x="640" y="559">开始下一轮</text>

        <!-- N1 开启脚本 -->
        <g filter="url(#rfD-shadow)">
          <rect x="36" y="104" width="170" height="88" rx="20" fill="url(#rfD-entry)" />
        </g>
        <circle cx="76" cy="148" r="17" fill="rgba(255,255,255,0.16)" />
        <path d="M71 139 L86 148 L71 157 Z" fill="#ffffff" />
        <text class="rf-node-title is-light" x="104" y="144" text-anchor="start">开启脚本</text>
        <text class="rf-node-sub is-light" x="104" y="164" text-anchor="start">启动脚本平台</text>

        <!-- D1 当前有号？ -->
        <polygon points="350,88 454,148 350,208 246,148" fill="#f2f5ff" stroke="#9aa6f0" stroke-width="1.6" />
        <text class="rf-node-title" x="350" y="144" text-anchor="middle">当前有号？</text>
        <text class="rf-node-sub" x="350" y="163" text-anchor="middle">启用且已授权</text>
        <text class="rf-edge rf-edge-green" x="466" y="138">有号</text>

        <!-- N3 登录账号 -->
        <g filter="url(#rfD-shadow)">
          <rect x="508" y="104" width="170" height="88" rx="20" fill="url(#rfD-soft)" stroke="#cfe2f7" stroke-width="1.5" />
        </g>
        <circle cx="548" cy="148" r="17" fill="#e0f2fb" />
        <circle cx="548" cy="143" r="5" fill="none" stroke="#168fc4" stroke-width="2" />
        <path d="M540 156 C540 150.5 544 148.5 548 148.5 C552 148.5 556 150.5 556 156" fill="none" stroke="#168fc4" stroke-width="2" stroke-linecap="round" />
        <text class="rf-node-title" x="576" y="144" text-anchor="start">登录账号</text>
        <text class="rf-node-sub" x="576" y="164" text-anchor="start">进入游戏登录页</text>

        <!-- N4 执行模块 -->
        <g filter="url(#rfD-shadow)">
          <rect x="722" y="104" width="210" height="88" rx="20" fill="url(#rfD-soft)" stroke="#cfe2f7" stroke-width="1.5" />
        </g>
        <circle cx="762" cy="148" r="17" fill="#e0f2fb" />
        <rect x="753" y="139" width="7.5" height="7.5" rx="2" fill="#168fc4" />
        <rect x="763.5" y="139" width="7.5" height="7.5" rx="2" fill="#168fc4" opacity="0.55" />
        <rect x="753" y="149.5" width="7.5" height="7.5" rx="2" fill="#168fc4" opacity="0.55" />
        <rect x="763.5" y="149.5" width="7.5" height="7.5" rx="2" fill="#168fc4" />
        <text class="rf-node-title" x="790" y="144" text-anchor="start">执行模块</text>
        <text class="rf-node-sub" x="790" y="164" text-anchor="start">生产 / 统计 / 出售…</text>

        <!-- D2 还有账号？ -->
        <polygon points="1062,90 1162,148 1062,206 962,148" fill="#f2f5ff" stroke="#9aa6f0" stroke-width="1.6" />
        <text class="rf-node-title" x="1062" y="143" text-anchor="middle">还有账号？</text>
        <text class="rf-node-sub" x="1062" y="162" text-anchor="middle">按切号策略</text>

        <!-- N5 切号 -->
        <g filter="url(#rfD-shadow)">
          <rect x="742" y="14" width="176" height="50" rx="25" fill="#fff6ea" stroke="#f2c58c" stroke-width="1.5" />
        </g>
        <path d="M762 33 H782 M776 28 L782 33 L776 38" fill="none" stroke="#d97a1c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M782 45 H762 M768 40 L762 45 L768 50" fill="none" stroke="#d97a1c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <text class="rf-node-title is-orange" x="794" y="44" text-anchor="start">切号</text>
        <text class="rf-node-sub is-orange" x="832" y="44" text-anchor="start">换下一个账号</text>

        <!-- N6 熄屏 -->
        <g filter="url(#rfD-shadow)">
          <rect x="974" y="300" width="176" height="84" rx="20" fill="url(#rfD-night)" />
        </g>
        <path d="M1017 330 A14 14 0 1 0 1031 350 A11 11 0 1 1 1017 330 Z" fill="#ffd88a" />
        <text class="rf-node-title is-light" x="1044" y="338" text-anchor="start">熄屏</text>
        <text class="rf-node-sub is-light" x="1044" y="358" text-anchor="start">锁屏，不点亮</text>

        <!-- N7 等待下一轮 -->
        <g filter="url(#rfD-shadow)">
          <rect x="958" y="428" width="208" height="80" rx="20" fill="#ffffff" stroke="#c9d6ee" stroke-width="1.5" />
        </g>
        <circle cx="1000" cy="468" r="16" fill="#eef3ff" />
        <circle cx="1000" cy="468" r="9" fill="none" stroke="#2447d6" stroke-width="2" />
        <path d="M1000 462 V468 L1004.5 471" fill="none" stroke="#2447d6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <text class="rf-node-title" x="1026" y="463" text-anchor="start">等待下一轮</text>
        <text class="rf-node-sub" x="1026" y="483" text-anchor="start">到点自动开始</text>
      </svg>

      <!-- 移动端：纵向流程图 -->
      <svg
        class="rf-svg rf-mobile"
        viewBox="0 0 400 880"
        role="img"
        ariaLabel="脚本整体运行流程图"
      >
        <defs>
          <linearGradient id="rfM-entry" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#3558e3" />
            <stop offset="100%" stop-color="#1f3fc4" />
          </linearGradient>
          <linearGradient id="rfM-night" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#172b58" />
            <stop offset="100%" stop-color="#0a1730" />
          </linearGradient>
          <linearGradient id="rfM-soft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7fbff" />
            <stop offset="100%" stop-color="#edf5ff" />
          </linearGradient>
          <filter id="rfM-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#1c3f8f" flood-opacity="0.12" />
          </filter>
          <marker id="rfM-arrow" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#7f97c2" />
          </marker>
          <marker id="rfM-arrow-orange" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#e08326" />
          </marker>
          <marker id="rfM-arrow-blue" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#2447d6" />
          </marker>
        </defs>

        <!-- 主链路箭头 -->
        <path class="rf-line" d="M170 94 V104" marker-end="url(#rfM-arrow)" />
        <path class="rf-line" d="M170 220 V246" marker-end="url(#rfM-arrow)" />
        <text class="rf-edge rf-edge-green" x="182" y="238">有号</text>
        <path class="rf-line" d="M170 330 V346" marker-end="url(#rfM-arrow)" />
        <path class="rf-line" d="M170 440 V452" marker-end="url(#rfM-arrow)" />
        <path class="rf-line" d="M170 572 V602" marker-end="url(#rfM-arrow)" />
        <text class="rf-edge rf-edge-muted" x="182" y="590">没有号了</text>
        <path class="rf-line" d="M170 686 V710" marker-end="url(#rfM-arrow)" />

        <!-- D1 没有号 → 熄屏（外侧车道） -->
        <path class="rf-line rf-corner" d="M282 166 H364 V648 H292" marker-end="url(#rfM-arrow)" />
        <text class="rf-edge rf-edge-muted" x="300" y="154">没有号</text>

        <!-- 切号回路：还有账号 → 切号 → 回到登录账号 -->
        <path class="rf-loop rf-loop-orange" d="M284 516 H326 V292 H292" marker-end="url(#rfM-arrow-orange)" />
        <rect x="298" y="246" width="52" height="24" rx="12" fill="#fff6ea" stroke="#f2c58c" />
        <text class="rf-chip-text is-orange" x="324" y="262">切号</text>

        <!-- 下一轮回路：等待下一轮 → 回到判断是否有号 -->
        <path class="rf-loop rf-loop-blue" d="M170 800 V846 H20 V166 H50" marker-end="url(#rfM-arrow-blue)" />
        <rect x="102" y="832" width="136" height="28" rx="14" fill="#eef4ff" stroke="#c9dbf7" />
        <text class="rf-chip-text" x="170" y="850">开始下一轮</text>

        <!-- N1 开启脚本 -->
        <g filter="url(#rfM-shadow)">
          <rect x="56" y="18" width="228" height="76" rx="20" fill="url(#rfM-entry)" />
        </g>
        <circle cx="92" cy="56" r="15" fill="rgba(255,255,255,0.16)" />
        <path d="M88 48 L101 56 L88 64 Z" fill="#ffffff" />
        <text class="rf-node-title is-light" x="116" y="52" text-anchor="start">开启脚本</text>
        <text class="rf-node-sub is-light" x="116" y="72" text-anchor="start">启动脚本平台</text>

        <!-- D1 当前有号？ -->
        <polygon points="170,112 282,166 170,220 58,166" fill="#f2f5ff" stroke="#9aa6f0" stroke-width="1.6" />
        <text class="rf-node-title" x="170" y="162" text-anchor="middle">当前有号？</text>
        <text class="rf-node-sub" x="170" y="181" text-anchor="middle">启用且已授权</text>

        <!-- N3 登录账号 -->
        <g filter="url(#rfM-shadow)">
          <rect x="56" y="254" width="228" height="76" rx="20" fill="url(#rfM-soft)" stroke="#cfe2f7" stroke-width="1.5" />
        </g>
        <circle cx="94" cy="292" r="15" fill="#e0f2fb" />
        <circle cx="94" cy="288" r="4.5" fill="none" stroke="#168fc4" stroke-width="2" />
        <path d="M87 300 C87 295 90.5 293.5 94 293.5 C97.5 293.5 101 295 101 300" fill="none" stroke="#168fc4" stroke-width="2" stroke-linecap="round" />
        <text class="rf-node-title" x="118" y="288" text-anchor="start">登录账号</text>
        <text class="rf-node-sub" x="118" y="308" text-anchor="start">进入游戏登录页</text>

        <!-- N4 执行模块 -->
        <g filter="url(#rfM-shadow)">
          <rect x="42" y="354" width="256" height="86" rx="20" fill="url(#rfM-soft)" stroke="#cfe2f7" stroke-width="1.5" />
        </g>
        <circle cx="80" cy="397" r="15" fill="#e0f2fb" />
        <rect x="72.5" y="389.5" width="6.5" height="6.5" rx="1.8" fill="#168fc4" />
        <rect x="81.5" y="389.5" width="6.5" height="6.5" rx="1.8" fill="#168fc4" opacity="0.55" />
        <rect x="72.5" y="398.5" width="6.5" height="6.5" rx="1.8" fill="#168fc4" opacity="0.55" />
        <rect x="81.5" y="398.5" width="6.5" height="6.5" rx="1.8" fill="#168fc4" />
        <text class="rf-node-title" x="104" y="392" text-anchor="start">执行模块</text>
        <text class="rf-node-sub" x="104" y="412" text-anchor="start">生产 / 统计 / 出售…</text>

        <!-- D2 还有账号？ -->
        <polygon points="170,460 284,516 170,572 56,516" fill="#f2f5ff" stroke="#9aa6f0" stroke-width="1.6" />
        <text class="rf-node-title" x="170" y="511" text-anchor="middle">还有账号？</text>
        <text class="rf-node-sub" x="170" y="530" text-anchor="middle">按切号策略</text>

        <!-- N6 熄屏 -->
        <g filter="url(#rfM-shadow)">
          <rect x="56" y="610" width="228" height="76" rx="20" fill="url(#rfM-night)" />
        </g>
        <path d="M91 636 A12 12 0 1 0 103 654 A9.5 9.5 0 1 1 91 636 Z" fill="#ffd88a" />
        <text class="rf-node-title is-light" x="116" y="644" text-anchor="start">熄屏</text>
        <text class="rf-node-sub is-light" x="116" y="664" text-anchor="start">锁屏，不点亮屏幕</text>

        <!-- N7 等待下一轮 -->
        <g filter="url(#rfM-shadow)">
          <rect x="42" y="718" width="256" height="82" rx="20" fill="#ffffff" stroke="#c9d6ee" stroke-width="1.5" />
        </g>
        <circle cx="80" cy="758" r="15" fill="#eef3ff" />
        <circle cx="80" cy="758" r="8.5" fill="none" stroke="#2447d6" stroke-width="2" />
        <path d="M80 752.5 V758 L84 760.5" fill="none" stroke="#2447d6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <text class="rf-node-title" x="104" y="753" text-anchor="start">等待下一轮</text>
        <text class="rf-node-sub" x="104" y="773" text-anchor="start">按调度间隔，到点自动开始</text>
      </svg>
    </div>

    <ul class="rf-points">
      <li v-for="point in points" :key="point.title" class="rf-point">
        <span class="rf-point-dot" :class="point.tone" aria-hidden="true"></span>
        <div>
          <p class="rf-point-title">{{ point.title }}</p>
          <p class="rf-point-desc">{{ point.desc }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
const points = [
  {
    tone: 'is-blue',
    title: '先看有没有号',
    desc: '没有可用账号时不点亮屏幕，直接熄屏等待下一轮。',
  },
  {
    tone: 'is-cyan',
    title: '有号就登录并执行',
    desc: '登录后依次执行该账号已启用的业务模块：生产、统计、出售、购买等。',
  },
  {
    tone: 'is-orange',
    title: '还有号就切号',
    desc: '本轮还有其他可执行账号时保持亮屏，切到下一个账号继续登录执行。',
  },
  {
    tone: 'is-navy',
    title: '跑完熄屏等下一轮',
    desc: '所有账号都跑完（或当前没号）后延迟熄屏，按调度间隔自动开始下一轮。',
  },
]
</script>

<style scoped>
.rf {
  border: 1px solid #dfe7f4;
  border-radius: 28px;
  background:
    radial-gradient(720px 280px at 96% 0%, rgba(36, 71, 214, 0.1), transparent 62%),
    radial-gradient(640px 260px at 4% 100%, rgba(224, 131, 38, 0.08), transparent 60%),
    #ffffff;
  padding: 26px 24px 22px;
  box-shadow: 0 30px 80px -66px rgba(36, 71, 214, 0.4);
}
.rf-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}
.rf-eyebrow {
  color: #2447d6;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
.rf-title {
  margin-top: 8px;
  color: #07152e;
  font-size: 27px;
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.18;
}
.rf-sub {
  margin-top: 8px;
  max-width: 860px;
  color: #5f6c82;
  font-size: 13px;
  line-height: 1.75;
}
.rf-count {
  flex: none;
  border: 1px solid #d7e3f6;
  border-radius: 999px;
  background: #f4f8ff;
  color: #3557b7;
  padding: 7px 13px;
  font-size: 11px;
  font-weight: 650;
}
.rf-board {
  margin-top: 18px;
  border: 1px solid #e2e9f5;
  border-radius: 22px;
  background:
    radial-gradient(520px 240px at 50% 0%, rgba(79, 87, 217, 0.06), transparent 70%),
    linear-gradient(180deg, #fbfdff 0%, #f6faff 100%);
  padding: 10px 10px 6px;
}
.rf-svg {
  display: block;
  width: 100%;
  height: auto;
}
.rf-svg text {
  font-family: inherit;
}
.rf-mobile {
  display: none;
}
.rf-line {
  fill: none;
  stroke: #8aa0c8;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.rf-loop {
  fill: none;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 7 6;
  animation: rf-dash 1.6s linear infinite;
}
.rf-loop-orange {
  stroke: #e08326;
}
.rf-loop-blue {
  stroke: #2447d6;
}
@keyframes rf-dash {
  to {
    stroke-dashoffset: -26;
  }
}
.rf-node-title {
  fill: #0b1b38;
  font-size: 16px;
  font-weight: 700;
}
.rf-node-title.is-light {
  fill: #ffffff;
}
.rf-node-title.is-orange {
  fill: #a85a12;
}
.rf-node-sub {
  fill: #67758d;
  font-size: 11px;
  font-weight: 500;
}
.rf-node-sub.is-light {
  fill: rgba(255, 255, 255, 0.78);
}
.rf-node-sub.is-orange {
  fill: #b0671b;
}
.rf-edge {
  font-size: 11px;
  font-weight: 700;
}
.rf-edge-muted {
  fill: #7f8ea8;
}
.rf-edge-green {
  fill: #12805f;
}
.rf-edge-orange {
  fill: #c06a14;
}
.rf-chip-text {
  fill: #2447d6;
  font-size: 11px;
  font-weight: 700;
  text-anchor: middle;
}
.rf-chip-text.is-orange {
  fill: #a85a12;
}
.rf-points {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-top: 14px;
}
.rf-point {
  display: flex;
  gap: 10px;
  border: 1px solid #e2e9f5;
  border-radius: 14px;
  background: #ffffff;
  padding: 11px 12px;
}
.rf-point-dot {
  width: 9px;
  height: 9px;
  flex: none;
  margin-top: 4px;
  border-radius: 999px;
  background: #2447d6;
}
.rf-point-dot.is-cyan {
  background: #168fc4;
}
.rf-point-dot.is-orange {
  background: #e08326;
}
.rf-point-dot.is-navy {
  background: #172b58;
}
.rf-point-title {
  color: #173154;
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.4;
}
.rf-point-desc {
  margin-top: 3px;
  color: #6a7890;
  font-size: 11.5px;
  line-height: 1.6;
}

@media (max-width: 900px) {
  .rf-points {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 680px) {
  .rf {
    padding: 20px 14px 18px;
  }
  .rf-title {
    font-size: 22px;
  }
  .rf-board {
    padding: 8px 8px 4px;
  }
  .rf-desktop {
    display: none;
  }
  .rf-mobile {
    display: block;
    max-width: 430px;
    margin: 0 auto;
  }
}
@media (prefers-reduced-motion: reduce) {
  .rf-loop {
    animation: none;
  }
}
</style>