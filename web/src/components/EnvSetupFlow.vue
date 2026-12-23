<template>
  <section class="env-flow">
    <div class="env-head">
      <div>
        <p class="env-eyebrow">子流程 01 · 环境配置</p>
        <h2 class="env-title">先完成手机与脚本平台配置</h2>
        <p class="env-sub">手机配置准备好基础条件，脚本平台配置完成安装、权限与启动设置，最后输入小程序码运行程序。</p>
      </div>
      <span class="env-count">2 个子配置</span>
    </div>

    <div class="env-split">
      <article id="phone-setup" class="env-panel is-phone">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">手机配置</h3>
            <p class="panel-desc">先关闭防护模式，把三角洲放到桌面；不同系统与型号的差异见「脚本使用说明」。</p>
          </div>
          <span class="panel-count">2 步</span>
        </div>

        <div class="panel-visual">
          <svg viewBox="0 0 460 214" role="img" aria-label="手机配置：关闭防护模式并把三角洲放到桌面">
            <defs>
              <linearGradient id="ps-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#eaf9ff" />
                <stop offset="1" stop-color="#e1edff" />
              </linearGradient>
              <linearGradient id="ps-delta" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#ff9b42" />
                <stop offset="1" stop-color="#f26b3a" />
              </linearGradient>
              <linearGradient id="ps-phone" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#162d52" />
                <stop offset="1" stop-color="#091830" />
              </linearGradient>
              <filter id="ps-shadow" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="7" stdDeviation="9" flood-color="#2864a8" flood-opacity=".16" />
              </filter>
            </defs>
            <rect width="460" height="214" rx="18" fill="url(#ps-bg)" />
            <circle cx="404" cy="34" r="82" fill="#8fd8ff" opacity=".24" />
            <circle cx="28" cy="194" r="62" fill="#7e9dff" opacity=".12" />
            <g filter="url(#ps-shadow)">
              <rect x="26" y="16" width="128" height="182" rx="24" fill="url(#ps-phone)" />
              <rect x="34" y="27" width="112" height="160" rx="16" fill="#f3f8ff" />
              <rect x="75" y="32" width="30" height="4" rx="2" fill="#173154" opacity=".6" />
              <rect x="46" y="50" width="22" height="22" rx="7" fill="#dce9f9" />
              <rect x="74" y="50" width="22" height="22" rx="7" fill="#dce9f9" />
              <rect x="102" y="50" width="22" height="22" rx="7" fill="#dce9f9" />
              <rect x="62" y="86" width="56" height="56" rx="15" fill="url(#ps-delta)" stroke="#ffffff" stroke-width="2" />
              <path d="M90 99l16 28h-32l16-28Z" fill="#ffffff" opacity=".96" />
              <path d="M90 111l9 16h-18l9-16Z" fill="#f26b3a" />
              <circle cx="47" cy="100" r="4" fill="#89add6" opacity=".5" />
              <circle cx="119" cy="108" r="4" fill="#a6bfe0" opacity=".55" />
              <circle cx="49" cy="135" r="4" fill="#a6bfe0" opacity=".5" />
              <text x="90" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#22385c">三角洲</text>
              <rect x="67" y="170" width="46" height="5" rx="2.5" fill="#c7d8ee" />
            </g>
            <g filter="url(#ps-shadow)">
              <rect x="184" y="34" width="248" height="76" rx="15" fill="#ffffff" stroke="#d4e2f2" />
              <circle cx="216" cy="72" r="19" fill="#e8f8f1" />
              <path d="M216 59l12 7v9c0 6.8-5 10.8-12 13.2-7-2.4-12-6.4-12-13.2v-9l12-7Z" fill="none" stroke="#1fa97a" stroke-width="2" />
              <path d="M210 72l4 4 8-9" fill="none" stroke="#1fa97a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              <text x="248" y="64" font-size="10.5" fill="#71839f">防护模式</text>
              <text x="248" y="86" font-size="16" font-weight="700" fill="#0d8d66">已关闭</text>
              <rect x="330" y="58" width="82" height="12" rx="6" fill="#edf3fc" />
              <rect x="332" y="60" width="58" height="8" rx="4" fill="#2aa7e8" opacity=".7" />
              <circle cx="152" cy="114" r="14" fill="#ffffff" stroke="#cfe4f2" opacity=".95" />
              <path d="M146 114l4 4 8-8" fill="none" stroke="#168fc4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />

              <rect x="184" y="128" width="248" height="56" rx="14" fill="#ffffff" stroke="#d4e2f2" />
              <rect x="200" y="138" width="36" height="36" rx="10" fill="url(#ps-delta)" />
              <path d="M218 145l10 18h-20l10-18Z" fill="#ffffff" opacity=".96" />
              <text x="248" y="153" font-size="11.5" font-weight="700" fill="#22385c">三角洲放到桌面</text>
              <text x="248" y="168" font-size="9" fill="#8493aa">桌面图标准备完成</text>
              <rect x="354" y="145" width="64" height="22" rx="11" fill="#e3f7ef" />
              <text x="386" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#0d8d68">已完成</text>
            </g>
            <g>
              <rect x="306" y="12" width="134" height="26" rx="13" fill="#0b1730" opacity=".94" />
              <circle cx="322" cy="25" r="4" fill="#5eead4" />
              <text x="331" y="29" font-size="9.5" font-weight="600" fill="#e7f2ff">手机环境就绪</text>
            </g>
          </svg>
        </div>

        <ol class="panel-steps">
          <li v-for="(step, index) in phoneSteps" :key="step" class="panel-step">
            <span class="panel-step-no">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="panel-step-label">{{ step }}</span>
            <span v-if="index < phoneSteps.length - 1" class="panel-step-arrow" aria-hidden="true">→</span>
            <span v-else class="panel-step-done">就绪</span>
          </li>
        </ol>
        <router-link to="/guide" class="panel-more">按小米 / 华为机型查看详细步骤 →</router-link>
      </article>

      <article id="script-platform-setup" class="env-panel is-platform">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">脚本平台配置</h3>
            <p class="panel-desc">下载脚本平台，完成保活与权限设置，再输入小程序码运行程序。</p>
          </div>
          <span class="panel-count">7 步</span>
        </div>

        <div class="panel-visual">
          <svg viewBox="0 0 460 214" role="img" aria-label="脚本平台配置：下载脚本平台、悬浮窗口与自启动、省电策略改为无限制、无障碍权限、图色权限、输入小程序码运行程序">
            <defs>
              <linearGradient id="sp-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#efefff" />
                <stop offset="1" stop-color="#e4e8ff" />
              </linearGradient>
              <linearGradient id="sp-phone" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#152b4e" />
                <stop offset="1" stop-color="#0a1830" />
              </linearGradient>
              <filter id="sp-shadow" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="7" stdDeviation="9" flood-color="#4546b8" flood-opacity=".17" />
              </filter>
            </defs>
            <rect width="460" height="214" rx="18" fill="url(#sp-bg)" />
            <circle cx="414" cy="36" r="84" fill="#a6a0ff" opacity=".24" />
            <circle cx="26" cy="196" r="60" fill="#7b8cff" opacity=".12" />

            <g filter="url(#sp-shadow)">
              <rect x="22" y="14" width="122" height="186" rx="23" fill="url(#sp-phone)" />
              <rect x="30" y="25" width="106" height="164" rx="15" fill="#f4f7ff" />
              <rect x="68" y="30" width="30" height="4" rx="2" fill="#173154" opacity=".6" />
              <rect x="38" y="44" width="90" height="34" rx="9" fill="#ffffff" stroke="#d8e0f6" />
              <circle cx="53" cy="61" r="8" fill="#e8efff" />
              <path d="M50 57.5l6 3.5-6 3.5v-7Z" fill="#4f57d9" />
              <text x="67" y="58" font-size="8.5" font-weight="700" fill="#2d4270">脚本平台</text>
              <text x="67" y="69" font-size="7" fill="#7d8aa2">运行环境</text>

              <rect x="38" y="86" width="90" height="19" rx="6" fill="#ffffff" stroke="#dbe2f5" />
              <circle cx="47" cy="95.5" r="4" fill="#e7f8f1" /><path d="M45.2 95.6l1.4 1.4 2.4-2.8" fill="none" stroke="#1fa97a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
              <text x="56" y="98.5" font-size="7.6" font-weight="600" fill="#3a4c70">自启动/省电</text>
              <rect x="38" y="109" width="90" height="19" rx="6" fill="#ffffff" stroke="#dbe2f5" />
              <circle cx="47" cy="118.5" r="4" fill="#e7f8f1" /><path d="M45.2 118.6l1.4 1.4 2.4-2.8" fill="none" stroke="#1fa97a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
              <text x="56" y="121.5" font-size="7.6" font-weight="600" fill="#3a4c70">无障碍权限</text>
              <rect x="38" y="132" width="90" height="19" rx="6" fill="#ffffff" stroke="#dbe2f5" />
              <circle cx="47" cy="141.5" r="4" fill="#e7f8f1" /><path d="M45.2 141.6l1.4 1.4 2.4-2.8" fill="none" stroke="#1fa97a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
              <text x="56" y="144.5" font-size="7.6" font-weight="600" fill="#3a4c70">图色权限</text>

              <rect x="38" y="157" width="90" height="24" rx="7" fill="#2b3f73" />
              <rect x="45" y="162" width="14" height="14" rx="3" fill="#f4f7ff" />
              <g fill="#263a66">
                <rect x="47.5" y="164.5" width="4" height="4" /><rect x="52.5" y="164.5" width="4" height="4" />
                <rect x="47.5" y="169.5" width="4" height="4" /><rect x="53" y="170" width="3" height="3" />
              </g>
              <text x="65" y="172" font-size="7.6" font-weight="700" fill="#e7efff">输入小程序码</text>
            </g>

            <g filter="url(#sp-shadow)">
              <rect x="164" y="28" width="274" height="48" rx="13" fill="#ffffff" stroke="#d4dbf2" />
              <circle cx="190" cy="52" r="16" fill="#edf0ff" />
              <path d="M190 44v13m0 0l-4.5-4.5m4.5 4.5l4.5-4.5" fill="none" stroke="#4f57d9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              <text x="216" y="49" font-size="11" font-weight="700" fill="#22385c">下载脚本平台</text>
              <text x="216" y="63" font-size="8.5" fill="#8493aa">安装到设备</text>
              <rect x="360" y="41" width="60" height="22" rx="11" fill="#e3f7ef" />
              <text x="390" y="56" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0d8d68">已安装</text>

              <rect x="164" y="86" width="274" height="48" rx="13" fill="#ffffff" stroke="#d4dbf2" />
              <circle cx="190" cy="110" r="16" fill="#e8f8f1" />
              <path d="M183 110l4.5 4.5 8-9" fill="none" stroke="#1fa97a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              <text x="216" y="107" font-size="11" font-weight="700" fill="#22385c">自启动与权限开启</text>
              <text x="216" y="121" font-size="8.5" fill="#8493aa">自启动 · 省电策略 · 无障碍 · 图色</text>
              <rect x="360" y="99" width="60" height="22" rx="11" fill="#e3f7ef" />
              <text x="390" y="114" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0d8d68">已开启</text>

              <rect x="164" y="144" width="274" height="48" rx="13" fill="#f7f6ff" stroke="#bdb9f2" stroke-width="1.3" />
              <rect x="176" y="153" width="30" height="30" rx="6" fill="#ffffff" stroke="#d3d9f0" />
              <g fill="#263a66">
                <rect x="180" y="157" width="6" height="6" rx="1.3" /><rect x="194" y="157" width="6" height="6" rx="1.3" />
                <rect x="180" y="171" width="6" height="6" rx="1.3" /><rect x="189" y="165" width="4.5" height="4.5" rx="1" />
                <rect x="195" y="168" width="4.5" height="4.5" rx="1" /><rect x="188" y="172" width="5" height="5" rx="1" />
              </g>
              <text x="218" y="165" font-size="11" font-weight="700" fill="#22385c">输入小程序码运行程序</text>
              <text x="218" y="179" font-size="8.5" fill="#6f78b8">启动脚本平台</text>
              <circle cx="418" cy="168" r="14" fill="#4f57d9" />
              <path d="M412 168h10m-4-4l4 4-4 4" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </g>

            <g>
              <rect x="302" y="8" width="138" height="26" rx="13" fill="#0b1730" opacity=".94" />
              <circle cx="318" cy="21" r="4" fill="#7dd3fc" />
              <text x="327" y="25" font-size="9.5" font-weight="600" fill="#e7f2ff">脚本平台可运行</text>
            </g>
          </svg>
        </div>

        <ol class="panel-steps">
          <li v-for="(step, index) in platformSteps" :key="step" class="panel-step">
            <span class="panel-step-no">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="panel-step-label">{{ step }}</span>
            <span v-if="index < platformSteps.length - 1" class="panel-step-arrow" aria-hidden="true">→</span>
            <span v-else class="panel-step-done">运行程序</span>
          </li>
        </ol>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
const phoneSteps = ['关闭防护模式', '三角洲放到桌面']

const platformSteps = [
  '下载脚本平台',
  '开启悬浮窗口权限',
  '开启自启动',
  '省电策略改为无限制',
  '开启无障碍权限',
  '开启图色权限',
  '输入小程序码运行程序',
]
</script>

<style scoped>
.env-flow {
  border: 1px solid #d8eaf4;
  border-radius: 28px;
  background:
    radial-gradient(680px 280px at 0% 0%, rgba(42, 167, 232, 0.13), transparent 62%),
    linear-gradient(180deg, #f8fdff 0%, #eef8ff 100%);
  padding: 24px;
  box-shadow: 0 30px 80px -66px rgba(20, 88, 136, 0.45);
}
.env-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}
.env-eyebrow {
  color: #168fc4;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.env-title {
  margin-top: 8px;
  color: #07152e;
  font-size: 26px;
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.18;
}
.env-sub {
  margin-top: 8px;
  max-width: 700px;
  color: #5f6c82;
  font-size: 13px;
  line-height: 1.75;
}
.env-count {
  flex: none;
  border: 1px solid #cfe8f4;
  border-radius: 999px;
  background: #edf9ff;
  color: #127eae;
  padding: 6px 12px;
  font-size: 11px;
  font-weight: 650;
}
.env-split {
  display: grid;
  grid-template-columns: minmax(0, 0.86fr) minmax(0, 1.14fr);
  align-items: start;
  gap: 18px;
  margin-top: 20px;
}
.env-panel {
  min-width: 0;
  scroll-margin-top: 100px;
  border: 1px solid #dce8f4;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.86);
  padding: 18px;
  box-shadow: 0 18px 44px -42px rgba(22, 50, 110, 0.45);
}
.env-panel.is-platform {
  border-color: #dcdcf6;
  background: rgba(255, 255, 255, 0.88);
}
.panel-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.panel-title {
  color: #07152e;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.3;
}
.panel-desc {
  margin-top: 5px;
  color: #6b788f;
  font-size: 12px;
  line-height: 1.65;
}
.panel-count {
  flex: none;
  border: 1px solid #d3e8f4;
  border-radius: 999px;
  background: #eef9ff;
  color: #1484b3;
  padding: 4px 9px;
  font-size: 10px;
  font-weight: 700;
}
.env-panel.is-platform .panel-count {
  border-color: #d9d9f4;
  background: #f2f2ff;
  color: #4f57d9;
}
.panel-visual {
  margin-top: 14px;
  line-height: 0;
}
.panel-visual svg {
  display: block;
  width: 100%;
  height: auto;
}
.panel-steps {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 14px;
}
.panel-step {
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid #e0e9f5;
  border-radius: 12px;
  background: #fbfdff;
  padding: 8px 11px 8px 8px;
}
.env-panel.is-platform .panel-step {
  border-color: #e1e2f6;
  background: #fdfdff;
}
.panel-more {
  display: inline-flex;
  margin-top: 12px;
  color: #168fc4;
  font-size: 12px;
  font-weight: 650;
  text-decoration: none;
}
.panel-more:hover {
  text-decoration: underline;
}
.panel-step-no {
  display: inline-flex;
  width: 27px;
  height: 27px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: #e5f5fc;
  color: #1484b3;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 9px;
  font-weight: 700;
}
.env-panel.is-platform .panel-step-no {
  background: #ececff;
  color: #4f57d9;
}
.panel-step-label {
  color: #173154;
  font-size: 13px;
  font-weight: 650;
  line-height: 1.35;
}
.panel-step-arrow {
  margin-left: auto;
  color: #a4b4cc;
  font-size: 13px;
}
.panel-step-done {
  margin-left: auto;
  border-radius: 999px;
  background: #dff5ec;
  color: #0d7f65;
  padding: 3px 8px;
  font-size: 9px;
  font-weight: 700;
  white-space: nowrap;
}
.env-panel.is-phone .panel-step-done {
  background: #e3f4fc;
  color: #1484b3;
}
@media (max-width: 1080px) {
  .env-split {
    grid-template-columns: minmax(0, 1fr);
  }
  .env-panel {
    scroll-margin-top: 136px;
  }
}
@media (max-width: 600px) {
  .env-flow {
    padding: 20px 16px;
  }
  .env-title {
    font-size: 22px;
  }
  .env-panel {
    padding: 15px;
  }
}
</style>
