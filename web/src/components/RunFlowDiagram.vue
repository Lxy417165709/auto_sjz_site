<template>
  <section class="rf" aria-labelledby="rf-title">
    <header class="rf-head">
      <div>
        <p class="rf-eyebrow">脚本运行流程</p>
        <h2 id="rf-title" class="rf-title">脚本整体运行流程：有号开屏干活，没号熄屏等下一轮</h2>
        <p class="rf-sub">脚本开启后按轮次循环：每轮只判断一次「还有没有可用账号」——有号就开屏解锁、登录账号并执行该账号的业务模块，本轮还有号就切号接着跑；没有号（或所有号都跑完）就熄屏，等待下一轮自动开始。</p>
      </div>
      <span class="rf-count">1 个判断 · 有号开屏 · 没号熄屏</span>
    </header>

    <div class="rf-board">
      <!-- 桌面端：横向流程图 -->
      <svg
        class="rf-svg rf-desktop"
        viewBox="0 0 1240 620"
        role="img"
        ariaLabel="脚本整体运行流程图：开启脚本后判断还有可用账号，有号则开屏、登录账号、执行模块，还有号就切号回到判断，没有号就熄屏等待下一轮"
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
          <linearGradient id="rfD-warm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fffdf7" />
            <stop offset="100%" stop-color="#fff3dc" />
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
        </defs>

        <!-- 主链路箭头 -->
        <path class="rf-line" d="M200 164 H252" marker-end="url(#rfD-arrow)" />
        <path class="rf-line" d="M484 164 H532" marker-end="url(#rfD-arrow)" />
        <text class="rf-edge rf-edge-green" x="508" y="150" text-anchor="middle">有号</text>
        <path class="rf-line" d="M696 164 H722" marker-end="url(#rfD-arrow)" />
        <path class="rf-line" d="M898 164 H928" marker-end="url(#rfD-arrow)" />

        <!-- 判断：没有号 → 熄屏 -->
        <path class="rf-line rf-corner" d="M372 222 V392 H892" marker-end="url(#rfD-arrow)" />
        <text class="rf-edge rf-edge-muted" x="384" y="248">没有号</text>

        <!-- 熄屏 → 等待下一轮 -->
        <path class="rf-line" d="M988 434 V464" marker-end="url(#rfD-arrow)" />

        <!-- 切号回路：执行模块 → 还有号就切号 → 回到判断 -->
        <path class="rf-loop rf-loop-orange" d="M1044 120 V56 H372 V98" marker-end="url(#rfD-arrow-orange)" />
        <g filter="url(#rfD-shadow)">
          <rect x="660" y="38" width="180" height="36" rx="18" fill="#fff6ea" stroke="#f2c58c" stroke-width="1.5" />
        </g>
        <path d="M680 52 H698 M692 47 L698 52 L692 57" fill="none" stroke="#d97a1c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M698 60 H680 M686 55 L680 60 L686 65" fill="none" stroke="#d97a1c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <text class="rf-pill-text is-orange" x="708" y="61.5" text-anchor="start">切号 · 还有号</text>

        <!-- 下一轮回路：等待下一轮 → 回到判断 -->
        <path class="rf-loop rf-loop-blue" d="M988 552 V598 H238 V164" />
        <circle cx="238" cy="164" r="4.5" fill="#2447d6" />
        <rect x="526" y="584" width="148" height="28" rx="14" fill="#eef4ff" stroke="#c9dbf7" />
        <text class="rf-chip-text" x="600" y="602">开始下一轮</text>

        <!-- N1 开启脚本 -->
        <g filter="url(#rfD-shadow)">
          <rect x="36" y="120" width="164" height="88" rx="20" fill="url(#rfD-entry)" />
        </g>
        <circle cx="74" cy="164" r="17" fill="rgba(255,255,255,0.16)" />
        <path d="M69 155 L84 164 L69 173 Z" fill="#ffffff" />
        <text class="rf-node-title is-light" x="102" y="160" text-anchor="start">开启脚本</text>
        <text class="rf-node-sub is-light" x="102" y="180" text-anchor="start">启动脚本平台</text>

        <!-- D 还有可用账号？ -->
        <polygon points="372,106 484,164 372,222 260,164" fill="#f2f5ff" stroke="#9aa6f0" stroke-width="1.6" />
        <text class="rf-node-title is-sm" x="372" y="159" text-anchor="middle">还有可用账号？</text>
        <text class="rf-node-sub" x="372" y="178" text-anchor="middle">启用且已授权</text>

        <!-- N2 开屏 -->
        <g filter="url(#rfD-shadow)">
          <rect x="540" y="120" width="156" height="88" rx="20" fill="url(#rfD-warm)" stroke="#f3d9a8" stroke-width="1.5" />
        </g>
        <circle cx="576" cy="164" r="17" fill="#fff1d6" />
        <g transform="translate(576 164)" fill="none" stroke="#e08a1e" stroke-width="2" stroke-linecap="round">
          <circle r="4.5" />
          <path d="M7.5 0 H10.5 M5.3 5.3 L7.4 7.4 M0 7.5 V10.5 M-5.3 5.3 L-7.4 7.4 M-7.5 0 H-10.5 M-5.3 -5.3 L-7.4 -7.4 M0 -7.5 V-10.5 M5.3 -5.3 L7.4 -7.4" />
        </g>
        <text class="rf-node-title" x="604" y="160" text-anchor="start">开屏</text>
        <text class="rf-node-sub" x="604" y="180" text-anchor="start">点亮并解锁屏幕</text>

        <!-- N3 登录账号 -->
        <g filter="url(#rfD-shadow)">
          <rect x="730" y="120" width="168" height="88" rx="20" fill="url(#rfD-soft)" stroke="#cfe2f7" stroke-width="1.5" />
        </g>
        <circle cx="766" cy="164" r="17" fill="#e0f2fb" />
        <circle cx="766" cy="159" r="5" fill="none" stroke="#168fc4" stroke-width="2" />
        <path d="M758 172 C758 166.5 762 164.5 766 164.5 C770 164.5 774 166.5 774 172" fill="none" stroke="#168fc4" stroke-width="2" stroke-linecap="round" />
        <text class="rf-node-title" x="794" y="160" text-anchor="start">登录账号</text>
        <text class="rf-node-sub" x="794" y="180" text-anchor="start">进入游戏登录页</text>

        <!-- N4 执行模块 -->
        <g filter="url(#rfD-shadow)">
          <rect x="936" y="120" width="216" height="88" rx="20" fill="url(#rfD-soft)" stroke="#cfe2f7" stroke-width="1.5" />
        </g>
        <circle cx="974" cy="164" r="17" fill="#e0f2fb" />
        <rect x="965" y="155" width="7.5" height="7.5" rx="2" fill="#168fc4" />
        <rect x="975.5" y="155" width="7.5" height="7.5" rx="2" fill="#168fc4" opacity="0.55" />
        <rect x="965" y="165.5" width="7.5" height="7.5" rx="2" fill="#168fc4" opacity="0.55" />
        <rect x="975.5" y="165.5" width="7.5" height="7.5" rx="2" fill="#168fc4" />
        <text class="rf-node-title" x="1002" y="160" text-anchor="start">执行模块</text>
        <text class="rf-node-sub" x="1002" y="180" text-anchor="start">生产 / 统计 / 出售…</text>

        <!-- N5 熄屏 -->
        <g filter="url(#rfD-shadow)">
          <rect x="900" y="350" width="176" height="84" rx="20" fill="url(#rfD-night)" />
        </g>
        <g transform="translate(-84 52)">
          <path d="M1017 330 A14 14 0 1 0 1031 350 A11 11 0 1 1 1017 330 Z" fill="#ffd88a" />
        </g>
        <text class="rf-node-title is-light" x="964" y="388" text-anchor="start">熄屏</text>
        <text class="rf-node-sub is-light" x="964" y="408" text-anchor="start">锁屏，不点亮</text>

        <!-- N6 等待下一轮 -->
        <g filter="url(#rfD-shadow)">
          <rect x="874" y="472" width="228" height="80" rx="20" fill="#ffffff" stroke="#c9d6ee" stroke-width="1.5" />
        </g>
        <g transform="translate(-84 44)">
          <circle cx="1000" cy="468" r="16" fill="#eef3ff" />
          <circle cx="1000" cy="468" r="9" fill="none" stroke="#2447d6" stroke-width="2" />
          <path d="M1000 462 V468 L1004.5 471" fill="none" stroke="#2447d6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </g>
        <text class="rf-node-title" x="944" y="507" text-anchor="start">等待下一轮</text>
        <text class="rf-node-sub" x="944" y="527" text-anchor="start">到点自动开始</text>
      </svg>

      <!-- 移动端：纵向流程图 -->
      <svg
        class="rf-svg rf-mobile"
        viewBox="0 0 400 830"
        role="img"
        ariaLabel="脚本整体运行流程图：开启脚本后判断还有可用账号，有号则开屏、登录账号、执行模块，还有号就切号回到判断，没有号就熄屏等待下一轮"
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
          <linearGradient id="rfM-warm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fffdf7" />
            <stop offset="100%" stop-color="#fff3dc" />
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
        </defs>

        <!-- 主链路箭头 -->
        <path class="rf-line" d="M170 90 V104" marker-end="url(#rfM-arrow)" />
        <path class="rf-line" d="M170 222 V246" marker-end="url(#rfM-arrow)" />
        <text class="rf-edge rf-edge-green" x="182" y="240">有号</text>
        <path class="rf-line" d="M170 326 V342" marker-end="url(#rfM-arrow)" />
        <path class="rf-line" d="M170 422 V438" marker-end="url(#rfM-arrow)" />
        <circle cx="170" cy="100" r="4.5" fill="#2447d6" />

        <!-- 判断：没有号 → 熄屏（左侧车道） -->
        <path class="rf-line rf-corner" d="M56 166 H20 V608 H50" marker-end="url(#rfM-arrow)" />
        <text class="rf-edge rf-edge-muted" x="22" y="156">没有号</text>

        <!-- 熄屏 → 等待下一轮 -->
        <path class="rf-line" d="M170 646 V666" marker-end="url(#rfM-arrow)" />

        <!-- 切号回路：执行模块 → 还有号就切号 → 回到判断（右侧内车道） -->
        <path class="rf-loop rf-loop-orange" d="M298 486 H330 V166 H290" marker-end="url(#rfM-arrow-orange)" />
        <rect x="292" y="352" width="92" height="26" rx="13" fill="#fff6ea" stroke="#f2c58c" />
        <text class="rf-chip-text is-orange" x="338" y="369">切号·还有号</text>

        <!-- 下一轮回路：等待下一轮 → 回到判断（右侧外车道） -->
        <path class="rf-loop rf-loop-blue" d="M170 754 V796 H386 V100 H170" />
        <rect x="214" y="782" width="136" height="28" rx="14" fill="#eef4ff" stroke="#c9dbf7" />
        <text class="rf-chip-text" x="282" y="800">开始下一轮</text>

        <!-- N1 开启脚本 -->
        <g filter="url(#rfM-shadow)">
          <rect x="56" y="16" width="228" height="74" rx="20" fill="url(#rfM-entry)" />
        </g>
        <circle cx="92" cy="53" r="15" fill="rgba(255,255,255,0.16)" />
        <path d="M88 45 L101 53 L88 61 Z" fill="#ffffff" />
        <text class="rf-node-title is-light" x="116" y="49" text-anchor="start">开启脚本</text>
        <text class="rf-node-sub is-light" x="116" y="69" text-anchor="start">启动脚本平台</text>

        <!-- D 还有可用账号？ -->
        <polygon points="170,110 284,166 170,222 56,166" fill="#f2f5ff" stroke="#9aa6f0" stroke-width="1.6" />
        <text class="rf-node-title is-sm" x="170" y="162" text-anchor="middle">还有可用账号？</text>
        <text class="rf-node-sub" x="170" y="181" text-anchor="middle">启用且已授权</text>

        <!-- N2 开屏 -->
        <g filter="url(#rfM-shadow)">
          <rect x="56" y="252" width="228" height="74" rx="20" fill="url(#rfM-warm)" stroke="#f3d9a8" stroke-width="1.5" />
        </g>
        <circle cx="94" cy="289" r="15" fill="#fff1d6" />
        <g transform="translate(94 289)" fill="none" stroke="#e08a1e" stroke-width="2" stroke-linecap="round">
          <circle r="4.2" />
          <path d="M7 0 H9.8 M4.9 4.9 L6.9 6.9 M0 7 V9.8 M-4.9 4.9 L-6.9 6.9 M-7 0 H-9.8 M-4.9 -4.9 L-6.9 -6.9 M0 -7 V-9.8 M4.9 -4.9 L6.9 -6.9" />
        </g>
        <text class="rf-node-title" x="118" y="285" text-anchor="start">开屏</text>
        <text class="rf-node-sub" x="118" y="305" text-anchor="start">点亮并解锁屏幕</text>

        <!-- N3 登录账号 -->
        <g filter="url(#rfM-shadow)">
          <rect x="56" y="348" width="228" height="74" rx="20" fill="url(#rfM-soft)" stroke="#cfe2f7" stroke-width="1.5" />
        </g>
        <circle cx="94" cy="385" r="15" fill="#e0f2fb" />
        <circle cx="94" cy="381" r="4.5" fill="none" stroke="#168fc4" stroke-width="2" />
        <path d="M87 393 C87 388 90.5 386.5 94 386.5 C97.5 386.5 101 388 101 393" fill="none" stroke="#168fc4" stroke-width="2" stroke-linecap="round" />
        <text class="rf-node-title" x="118" y="381" text-anchor="start">登录账号</text>
        <text class="rf-node-sub" x="118" y="401" text-anchor="start">进入游戏登录页</text>

        <!-- N4 执行模块 -->
        <g filter="url(#rfM-shadow)">
          <rect x="42" y="444" width="256" height="84" rx="20" fill="url(#rfM-soft)" stroke="#cfe2f7" stroke-width="1.5" />
        </g>
        <circle cx="80" cy="486" r="15" fill="#e0f2fb" />
        <rect x="72.5" y="478.5" width="6.5" height="6.5" rx="1.8" fill="#168fc4" />
        <rect x="81.5" y="478.5" width="6.5" height="6.5" rx="1.8" fill="#168fc4" opacity="0.55" />
        <rect x="72.5" y="487.5" width="6.5" height="6.5" rx="1.8" fill="#168fc4" opacity="0.55" />
        <rect x="81.5" y="487.5" width="6.5" height="6.5" rx="1.8" fill="#168fc4" />
        <text class="rf-node-title" x="104" y="481" text-anchor="start">执行模块</text>
        <text class="rf-node-sub" x="104" y="501" text-anchor="start">生产 / 统计 / 出售…</text>

        <!-- N5 熄屏 -->
        <g filter="url(#rfM-shadow)">
          <rect x="56" y="570" width="228" height="76" rx="20" fill="url(#rfM-night)" />
        </g>
        <g transform="translate(-2 -37)">
          <path d="M91 636 A12 12 0 1 0 103 654 A9.5 9.5 0 1 1 91 636 Z" fill="#ffd88a" />
        </g>
        <text class="rf-node-title is-light" x="118" y="607" text-anchor="start">熄屏</text>
        <text class="rf-node-sub is-light" x="118" y="627" text-anchor="start">锁屏，不点亮屏幕</text>

        <!-- N6 等待下一轮 -->
        <g filter="url(#rfM-shadow)">
          <rect x="42" y="672" width="256" height="82" rx="20" fill="#ffffff" stroke="#c9d6ee" stroke-width="1.5" />
        </g>
        <g transform="translate(0 -46)">
          <circle cx="80" cy="758" r="15" fill="#eef3ff" />
          <circle cx="80" cy="758" r="8.5" fill="none" stroke="#2447d6" stroke-width="2" />
          <path d="M80 752.5 V758 L84 760.5" fill="none" stroke="#2447d6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </g>
        <text class="rf-node-title" x="104" y="707" text-anchor="start">等待下一轮</text>
        <text class="rf-node-sub" x="104" y="727" text-anchor="start">按调度间隔，到点自动开始</text>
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
    title: '先看还有没有号',
    desc: '开启脚本和每轮开始时只判断一次：当前没有可用账号就不点亮屏幕，直接熄屏等下一轮。',
  },
  {
    tone: 'is-gold',
    title: '有号先开屏再登录',
    desc: '只有选中了账号才点亮并解锁屏幕，进入游戏登录页登录该账号。',
  },
  {
    tone: 'is-cyan',
    title: '执行模块',
    desc: '依次执行该账号已启用的业务模块：生产、统计、出售、购买等。',
  },
  {
    tone: 'is-orange',
    title: '还有号就切号',
    desc: '一个号跑完回到同一个判断：本轮还有号就切到下一个账号继续，期间保持亮屏。',
  },
  {
    tone: 'is-navy',
    title: '没号就熄屏等下一轮',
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
  max-width: 900px;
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
.rf-node-title.is-sm {
  font-size: 15px;
}
.rf-node-title.is-light {
  fill: #ffffff;
}
.rf-node-sub {
  fill: #67758d;
  font-size: 11px;
  font-weight: 500;
}
.rf-node-sub.is-light {
  fill: rgba(255, 255, 255, 0.78);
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
.rf-pill-text {
  font-size: 12.5px;
  font-weight: 700;
}
.rf-pill-text.is-orange {
  fill: #a85a12;
}
.rf-chip-text {
  fill: #2447d6;
  font-size: 11px;
  font-weight: 700;
  text-anchor: middle;
}
.rf-chip-text.is-orange {
  fill: #a85a12;
  font-size: 10.5px;
}
.rf-points {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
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
.rf-point-dot.is-gold {
  background: #d9a520;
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

@media (max-width: 1180px) {
  .rf-points {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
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