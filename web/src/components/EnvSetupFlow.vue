<template>
  <section class="env-flow">
    <div class="env-head">
      <div>
        <p class="env-eyebrow">子流程 01 · 环境配置</p>
        <h2 class="env-title">先把设备环境准备好</h2>
        <p class="env-sub">在设备上完成基础系统准备、脚本平台与权限设置，最后输入小程序码启动程序。</p>
      </div>
      <span class="env-count">7 步准备</span>
    </div>

    <div class="env-body">
      <div class="env-visual">
        <svg viewBox="0 0 560 360" role="img" aria-label="环境配置：关闭防护模式、桌面放置三角洲、下载脚本平台、保活与权限设置、输入小程序码运行">
          <defs>
            <linearGradient id="ef-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#eaf9ff" />
              <stop offset="1" stop-color="#e2ecff" />
            </linearGradient>
            <linearGradient id="ef-delta" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#ff9b42" />
              <stop offset="1" stop-color="#f26b3a" />
            </linearGradient>
            <linearGradient id="ef-phone" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#162d52" />
              <stop offset="1" stop-color="#091830" />
            </linearGradient>
            <filter id="ef-shadow" x="-20%" y="-20%" width="140%" height="150%">
              <feDropShadow dx="0" dy="9" stdDeviation="11" flood-color="#2864a8" flood-opacity=".16" />
            </filter>
          </defs>
          <rect width="560" height="360" rx="22" fill="url(#ef-bg)" />
          <circle cx="492" cy="60" r="122" fill="#8fd8ff" opacity=".24" />
          <circle cx="42" cy="326" r="98" fill="#7e9dff" opacity=".12" />
          <g opacity=".42" fill="#8ab4e6">
            <circle cx="36" cy="42" r="2.2" /><circle cx="50" cy="42" r="2.2" /><circle cx="64" cy="42" r="2.2" />
            <circle cx="36" cy="56" r="2.2" /><circle cx="50" cy="56" r="2.2" /><circle cx="64" cy="56" r="2.2" />
          </g>

          <g filter="url(#ef-shadow)">
            <rect x="34" y="80" width="310" height="212" rx="18" fill="#ffffff" stroke="#cfe0f4" />
            <path d="M34 116H344" stroke="#e1ebf7" />
            <circle cx="54" cy="98" r="4.5" fill="#ff6b6b" />
            <circle cx="69" cy="98" r="4.5" fill="#ffc857" />
            <circle cx="84" cy="98" r="4.5" fill="#45c78b" />
            <text x="103" y="102" font-size="11" font-weight="600" fill="#53658a">设备桌面</text>
            <rect x="52" y="134" width="112" height="78" rx="15" fill="#f5f9ff" stroke="#dbe7f5" />
            <rect x="78" y="145" width="60" height="60" rx="16" fill="url(#ef-delta)" stroke="#ffffff" stroke-width="2" />
            <path d="M108 159l17 30h-34l17-30Z" fill="#ffffff" opacity=".96" />
            <path d="M108 171l10 18h-20l10-18Z" fill="#f26b3a" />
            <text x="108" y="201" text-anchor="middle" font-size="8.5" fill="#7b8da8" opacity="0">三角洲</text>
            <text x="108" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22385c">三角洲</text>
            <text x="72" y="144" font-size="8" fill="#8b9bb3">放到桌面</text>
            <circle cx="70" cy="180" r="2.6" fill="#7ea5d8" opacity=".5" />
            <circle cx="84" cy="190" r="2.6" fill="#7ea5d8" opacity=".4" />
            <rect x="190" y="132" width="132" height="82" rx="14" fill="#ffffff" stroke="#d7e3f4" />
            <circle cx="214" cy="158" r="13" fill="#e8f8f1" />
            <path d="M214 149l8 5v6c0 4.8-3.4 7.8-8 9.4-4.6-1.6-8-4.6-8-9.4v-6l8-5Z" fill="none" stroke="#1fa97a" stroke-width="1.8" />
            <path d="M210 158l2.8 2.8 5.2-5.8" fill="none" stroke="#1fa97a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            <text x="234" y="155" font-size="10" fill="#71839f">防护模式</text>
            <text x="234" y="171" font-size="13" font-weight="700" fill="#0d8d66">已关闭</text>
            <rect x="206" y="188" width="100" height="12" rx="6" fill="#edf3fc" />
            <rect x="208" y="190" width="74" height="8" rx="4" fill="#2aa7e8" opacity=".7" />

            <rect x="190" y="228" width="132" height="46" rx="12" fill="#f8faff" stroke="#d9e3f3" />
            <rect x="203" y="239" width="24" height="24" rx="7" fill="#2447d6" />
            <path d="M215 246v10m0 0l-4-4m4 4l4-4" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            <text x="236" y="249" font-size="9.5" font-weight="700" fill="#29416c">脚本平台</text>
            <text x="236" y="263" font-size="8" fill="#7f8da5">已安装到设备</text>
          </g>

          <g filter="url(#ef-shadow)">
            <rect x="392" y="46" width="138" height="268" rx="25" fill="url(#ef-phone)" />
            <rect x="400" y="58" width="122" height="244" rx="17" fill="#f2f7ff" />
            <rect x="446" y="64" width="30" height="4.5" rx="2.25" fill="#173154" opacity=".62" />
            <text x="418" y="88" font-size="10" font-weight="700" fill="#25416c">脚本平台</text>
            <rect x="410" y="96" width="102" height="38" rx="9" fill="#ffffff" stroke="#d7e2f4" />
            <circle cx="426" cy="115" r="8" fill="#e8f8f1" />
            <path d="M423 111.5l6 3.5-6 3.5v-7Z" fill="#1fa97a" />
            <text x="439" y="112" font-size="8.5" font-weight="600" fill="#31476f">保活设置</text>
            <text x="439" y="124" font-size="7.5" fill="#168f6d">已开启</text>

            <rect x="410" y="141" width="102" height="31" rx="8" fill="#ffffff" stroke="#d7e2f4" />
            <circle cx="421" cy="156.5" r="6.5" fill="#e8f1ff" />
            <path d="M418 156.5l2.2 2.2 4-4.4" fill="none" stroke="#2447d6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <text x="433" y="160" font-size="8.5" font-weight="600" fill="#31476f">无障碍权限</text>
            <text x="495" y="160" font-size="7" font-weight="600" fill="#1fa97a" text-anchor="end">已开启</text>

            <rect x="410" y="179" width="102" height="31" rx="8" fill="#ffffff" stroke="#d7e2f4" />
            <circle cx="421" cy="194.5" r="6.5" fill="#e8f8f1" />
            <path d="M418 194.5l2.2 2.2 4-4.4" fill="none" stroke="#1fa97a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <text x="433" y="198" font-size="8.5" font-weight="600" fill="#31476f">截屏权限</text>
            <text x="495" y="198" font-size="7" font-weight="600" fill="#1fa97a" text-anchor="end">已开启</text>

            <rect x="410" y="220" width="102" height="68" rx="10" fill="#ffffff" stroke="#cad8ef" />
            <rect x="419" y="231" width="44" height="44" rx="6" fill="#f5f8ff" stroke="#d6e0f2" />
            <g fill="#183153">
              <rect x="424" y="236" width="9" height="9" rx="2" /><rect x="449" y="236" width="9" height="9" rx="2" />
              <rect x="424" y="261" width="9" height="9" rx="2" /><rect x="438" y="248" width="6" height="6" rx="1.5" />
              <rect x="447" y="251" width="6" height="6" rx="1.5" /><rect x="435" y="258" width="6" height="6" rx="1.5" />
              <rect x="446" y="261" width="7" height="7" rx="1.5" /><rect x="451" y="247" width="6" height="6" rx="1.5" />
            </g>
            <text x="470" y="244" font-size="8.2" font-weight="700" fill="#29416c">输入</text>
            <text x="470" y="256" font-size="8.2" font-weight="700" fill="#29416c">小程序码</text>
            <text x="470" y="269" font-size="7.4" fill="#4f66c8">运行程序 →</text>
          </g>

          <g>
            <rect x="208" y="24" width="146" height="30" rx="15" fill="#0b1730" opacity=".94" />
            <circle cx="227" cy="39" r="4.5" fill="#5eead4" />
            <text x="237" y="43" font-size="10.5" font-weight="600" fill="#e7f2ff">环境配置完成</text>
          </g>
          <g>
            <circle cx="366" cy="186" r="17" fill="#ffffff" opacity=".94" />
            <path d="M359 186l5 5 9-10" fill="none" stroke="#1fa97a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </g>
        </svg>
      </div>

      <ol class="env-steps">
        <li v-for="(step, index) in steps" :key="step.title" class="env-step" :class="{ 'is-last': index === steps.length - 1 }">
          <span class="env-step-no">{{ step.no }}</span>
          <div class="env-step-copy">
            <p class="env-step-title">{{ step.title }}</p>
            <p class="env-step-kind">{{ step.kind }}</p>
          </div>
          <span v-if="index < steps.length - 1" class="env-step-arrow" aria-hidden="true">→</span>
          <span v-else class="env-step-done">开始运行</span>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  { no: '01', title: '关闭防护模式', kind: '系统准备' },
  { no: '02', title: '三角洲放到桌面', kind: '系统准备' },
  { no: '03', title: '下载脚本平台', kind: '脚本平台' },
  { no: '04', title: '保活设置', kind: '脚本平台' },
  { no: '05', title: '开启无障碍权限', kind: '权限设置' },
  { no: '06', title: '开启截屏权限', kind: '权限设置' },
  { no: '07', title: '输入小程序码运行程序', kind: '启动程序' },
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
  max-width: 660px;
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
.env-body {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  align-items: center;
  gap: 22px;
  margin-top: 20px;
}
.env-visual {
  line-height: 0;
}
.env-visual svg {
  display: block;
  width: 100%;
  height: auto;
}
.env-steps {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.env-step {
  position: relative;
  display: flex;
  align-items: center;
  gap: 11px;
  border: 1px solid #dce8f4;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.88);
  padding: 8px 12px 8px 9px;
  box-shadow: 0 8px 20px -18px rgba(22, 50, 110, 0.45);
}
.env-step.is-last {
  border-color: #bfe4d7;
  background: #f3fcf8;
}
.env-step-no {
  display: inline-flex;
  width: 29px;
  height: 29px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: #e5f5fc;
  color: #1484b3;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 9.5px;
  font-weight: 700;
}
.env-step.is-last .env-step-no {
  background: #d8f3e8;
  color: #0d8d68;
}
.env-step-copy {
  min-width: 0;
}
.env-step-title {
  color: #173154;
  font-size: 13px;
  font-weight: 650;
  line-height: 1.3;
}
.env-step-kind {
  margin-top: 1px;
  color: #8c99ad;
  font-size: 9.5px;
  line-height: 1.35;
}
.env-step-arrow {
  margin-left: auto;
  color: #9fb3ce;
  font-size: 14px;
}
.env-step-done {
  margin-left: auto;
  border-radius: 999px;
  background: #dff5ec;
  color: #0d7f65;
  padding: 3px 8px;
  font-size: 9.5px;
  font-weight: 700;
  white-space: nowrap;
}
@media (max-width: 900px) {
  .env-body {
    grid-template-columns: minmax(0, 1fr);
  }
  .env-visual {
    max-width: 560px;
    margin: 0 auto;
  }
}
@media (max-width: 600px) {
  .env-flow {
    padding: 20px 16px;
  }
  .env-title {
    font-size: 22px;
  }
  .env-step {
    padding: 9px 11px 9px 8px;
  }
}
</style>
