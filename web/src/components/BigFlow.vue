<template>
  <section class="bigflow" aria-labelledby="bigflow-title">
    <div class="bigflow-head">
      <div>
        <p class="bigflow-eyebrow">整体流程</p>
        <h2 id="bigflow-title" class="bigflow-title">从环境准备到脚本运行，三步走完</h2>
        <p class="bigflow-sub">先准备设备运行环境，再把设备接入管理中台，最后让脚本自动跑起来。具体操作放在下方各子流程中查看。</p>
      </div>
      <span class="bigflow-count">3 个阶段</span>
    </div>

    <div class="stage-grid">
      <article class="stage-card is-env">
        <div class="stage-visual">
          <span class="stage-badge"><b>01</b>环境配置</span>
          <svg viewBox="0 0 360 220" role="img" aria-label="设备环境配置：关闭防护模式并把三角洲放到桌面">
            <defs>
              <linearGradient id="bf1-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#eaf9ff" />
                <stop offset="1" stop-color="#e1ecff" />
              </linearGradient>
              <linearGradient id="bf1-delta" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#ff9b42" />
                <stop offset="1" stop-color="#f26b3a" />
              </linearGradient>
              <linearGradient id="bf1-desk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#f7fbff" />
                <stop offset="1" stop-color="#e8f1ff" />
              </linearGradient>
              <filter id="bf1-shadow" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#2864a8" flood-opacity=".16" />
              </filter>
            </defs>
            <rect width="360" height="220" rx="18" fill="url(#bf1-bg)" />
            <circle cx="318" cy="34" r="74" fill="#8fd8ff" opacity=".24" />
            <circle cx="26" cy="196" r="62" fill="#7e9dff" opacity=".12" />
            <g opacity=".45" fill="#8ab4e6">
              <circle cx="28" cy="34" r="2" /><circle cx="40" cy="34" r="2" /><circle cx="52" cy="34" r="2" />
              <circle cx="28" cy="46" r="2" /><circle cx="40" cy="46" r="2" /><circle cx="52" cy="46" r="2" />
            </g>
            <g filter="url(#bf1-shadow)">
              <rect x="30" y="42" width="300" height="150" rx="16" fill="#ffffff" stroke="#cfe0f4" />
              <path d="M30 74H330" stroke="#e1ebf7" />
              <circle cx="50" cy="58" r="4.2" fill="#ff6b6b" />
              <circle cx="64" cy="58" r="4.2" fill="#ffc857" />
              <circle cx="78" cy="58" r="4.2" fill="#45c78b" />
              <text x="96" y="62" font-size="10.5" font-weight="600" fill="#53658a">设备桌面</text>
              <rect x="30" y="74" width="300" height="118" fill="url(#bf1-desk)" />
              <path d="M30 74h300v118a16 16 0 0 1-16 16H46a16 16 0 0 1-16-16V74Z" fill="url(#bf1-desk)" opacity=".55" />
              <rect x="46" y="92" width="46" height="46" rx="12" fill="#ffffff" stroke="#d4e1f0" />
              <circle cx="59" cy="105" r="3" fill="#7ea5d8" opacity=".55" />
              <circle cx="68" cy="113" r="3" fill="#7ea5d8" opacity=".4" />
              <rect x="78" y="102" width="12" height="12" rx="3" fill="#a9c4e6" opacity=".5" />
              <text x="69" y="153" text-anchor="middle" font-size="8" fill="#8395b1">桌面</text>
              <rect x="132" y="98" width="62" height="62" rx="16" fill="url(#bf1-delta)" stroke="#ffffff" stroke-width="2" />
              <path d="M163 113l18 31h-36l18-31Z" fill="#ffffff" opacity=".95" />
              <path d="M163 126l10 18h-20l10-18Z" fill="#f26b3a" />
              <text x="163" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#22385c">三角洲</text>
              <rect x="220" y="96" width="92" height="72" rx="13" fill="#ffffff" stroke="#d7e3f4" />
              <circle cx="240" cy="118" r="10" fill="#e8f8f1" />
              <path d="M240 111l7 4v5c0 4-3 6.5-7 8-4-1.5-7-4-7-8v-5l7-4Z" fill="none" stroke="#1fa97a" stroke-width="1.6" />
              <path d="M236.5 121l2.4 2.4 4.4-4.8" fill="none" stroke="#1fa97a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              <text x="256" y="115" font-size="9" fill="#71839f">防护模式</text>
              <text x="256" y="129" font-size="11" font-weight="700" fill="#0d8d66">已关闭</text>
              <rect x="234" y="144" width="64" height="12" rx="6" fill="#edf3fc" />
              <rect x="236" y="146" width="48" height="8" rx="4" fill="#2aa7e8" opacity=".75" />
            </g>
            <g>
              <rect x="228" y="16" width="112" height="26" rx="13" fill="#0b1730" opacity=".94" />
              <circle cx="244" cy="29" r="4" fill="#5eead4" />
              <text x="253" y="33" font-size="9.5" font-weight="600" fill="#e7f2ff">设备环境就绪</text>
            </g>
          </svg>
        </div>
        <div class="stage-body">
          <h3 class="stage-title">{{ stages[0].title }}</h3>
          <p class="stage-desc">{{ stages[0].desc }}</p>
          <div class="stage-chips">
            <span v-for="item in stages[0].items" :key="item">{{ item }}</span>
          </div>
          <div class="stage-foot">设备端准备</div>
        </div>
      </article>

      <div class="stage-arrow" aria-hidden="true">→</div>

      <article class="stage-card is-hub">
        <div class="stage-visual">
          <span class="stage-badge"><b>02</b>中台接入</span>
          <svg viewBox="0 0 360 220" role="img" aria-label="中台接入：设备扫码连接管理中台并完成放行与授权">
            <defs>
              <linearGradient id="bf2-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#efefff" />
                <stop offset="1" stop-color="#e3e7ff" />
              </linearGradient>
              <linearGradient id="bf2-phone" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#152b4e" />
                <stop offset="1" stop-color="#0a1830" />
              </linearGradient>
              <filter id="bf2-shadow" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#4546b8" flood-opacity=".18" />
              </filter>
            </defs>
            <rect width="360" height="220" rx="18" fill="url(#bf2-bg)" />
            <circle cx="326" cy="42" r="78" fill="#a6a0ff" opacity=".24" />
            <circle cx="28" cy="196" r="58" fill="#7b8cff" opacity=".13" />
            <g filter="url(#bf2-shadow)">
              <rect x="112" y="44" width="216" height="142" rx="16" fill="#ffffff" stroke="#cfd6f3" />
              <path d="M112 76H328" stroke="#e0e5f8" />
              <circle cx="130" cy="60" r="4.2" fill="#ff6b6b" />
              <circle cx="144" cy="60" r="4.2" fill="#ffc857" />
              <circle cx="158" cy="60" r="4.2" fill="#45c78b" />
              <text x="174" y="64" font-size="10.5" font-weight="600" fill="#4f5e86">管理中台</text>
              <rect x="128" y="90" width="76" height="76" rx="13" fill="#f2f5ff" stroke="#dce3f8" />
              <circle cx="166" cy="118" r="15" fill="#2447d6" />
              <path d="M158.5 118l5 5 10-11" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
              <text x="166" y="149" text-anchor="middle" font-size="9.5" font-weight="700" fill="#31446f">设备已接入</text>
              <rect x="218" y="92" width="94" height="14" rx="7" fill="#e9eeff" />
              <rect x="218" y="114" width="74" height="14" rx="7" fill="#edf2ff" />
              <rect x="218" y="136" width="88" height="14" rx="7" fill="#e8f8f1" />
              <rect x="218" y="154" width="50" height="10" rx="5" fill="#d6e0fa" />
              <rect x="284" y="150" width="28" height="16" rx="8" fill="#dff6ec" />
              <circle cx="293" cy="158" r="3" fill="#1fa97a" />
              <text x="299" y="161" font-size="6.5" font-weight="700" fill="#0d8d66">有效</text>
            </g>
            <g filter="url(#bf2-shadow)">
              <rect x="32" y="70" width="88" height="128" rx="17" fill="url(#bf2-phone)" />
              <rect x="38" y="76" width="76" height="116" rx="12" fill="#eef5ff" />
              <rect x="67" y="80" width="18" height="4" rx="2" fill="#173154" opacity=".65" />
              <rect x="52" y="97" width="48" height="48" rx="7" fill="#ffffff" stroke="#cbd8ee" />
              <g fill="#183153">
                <rect x="57" y="102" width="10" height="10" rx="2" /><rect x="85" y="102" width="10" height="10" rx="2" />
                <rect x="57" y="130" width="10" height="10" rx="2" /><rect x="70" y="114" width="7" height="7" rx="1.5" />
                <rect x="79" y="117" width="6" height="6" rx="1.5" /><rect x="66" y="124" width="6" height="6" rx="1.5" />
                <rect x="77" y="127" width="7" height="7" rx="1.5" /><rect x="84" y="122" width="7" height="7" rx="1.5" />
                <rect x="86" y="132" width="6" height="6" rx="1.5" /><rect x="70" y="135" width="5" height="5" rx="1" />
              </g>
              <path d="M52 156h48" stroke="#2aa7e8" stroke-width="3" stroke-linecap="round" opacity=".55" />
              <rect x="52" y="165" width="34" height="8" rx="4" fill="#cfdcf1" />
              <rect x="52" y="177" width="48" height="8" rx="4" fill="#e3ebf8" />
            </g>
            <path d="M124 140c18-2 26-10 36-22" fill="none" stroke="#5f6ff0" stroke-width="2.2" stroke-dasharray="5 5" stroke-linecap="round" />
            <circle cx="124" cy="140" r="4.5" fill="#5f6ff0" />
            <circle cx="124" cy="140" r="9" fill="#5f6ff0" opacity=".18" />
            <g>
              <rect x="238" y="16" width="102" height="26" rx="13" fill="#0b1730" opacity=".94" />
              <circle cx="254" cy="29" r="4" fill="#7dd3fc" />
              <text x="263" y="33" font-size="9.5" font-weight="600" fill="#e7f2ff">扫码接入中台</text>
            </g>
          </svg>
        </div>
        <div class="stage-body">
          <h3 class="stage-title">{{ stages[1].title }}</h3>
          <p class="stage-desc">{{ stages[1].desc }}</p>
          <div class="stage-chips">
            <span v-for="item in stages[1].items" :key="item">{{ item }}</span>
          </div>
          <div class="stage-foot">
            <a :href="detailLink">查看中台接入详细流程 ↓</a>
          </div>
        </div>
      </article>

      <div class="stage-arrow" aria-hidden="true">→</div>

      <article class="stage-card is-run">
        <div class="stage-visual">
          <span class="stage-badge"><b>03</b>脚本运行</span>
          <svg viewBox="0 0 360 220" role="img" aria-label="脚本运行：配置下发后脚本自动执行并回传状态">
            <defs>
              <linearGradient id="bf3-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#0b1830" />
                <stop offset="1" stop-color="#102c50" />
              </linearGradient>
              <linearGradient id="bf3-card" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#122b4a" />
                <stop offset="1" stop-color="#0c203a" />
              </linearGradient>
              <filter id="bf3-shadow" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#020b18" flood-opacity=".45" />
              </filter>
            </defs>
            <rect width="360" height="220" rx="18" fill="url(#bf3-bg)" />
            <circle cx="318" cy="40" r="78" fill="#2aa7e8" opacity=".16" />
            <circle cx="28" cy="198" r="62" fill="#35d0a0" opacity=".12" />
            <g opacity=".35" stroke="#5f83ac" stroke-width="1">
              <path d="M22 58h26M22 74h18M22 90h26" />
              <path d="M320 150h18M320 164h12M320 178h18" />
            </g>
            <g filter="url(#bf3-shadow)">
              <rect x="28" y="48" width="244" height="138" rx="15" fill="url(#bf3-card)" stroke="#294b73" />
              <path d="M28 80H272" stroke="#254568" />
              <circle cx="46" cy="64" r="4" fill="#ff6b6b" />
              <circle cx="60" cy="64" r="4" fill="#ffc857" />
              <circle cx="74" cy="64" r="4" fill="#45c78b" />
              <text x="92" y="68" font-size="10" font-weight="600" fill="#a9c6e8">脚本运行</text>
              <circle cx="248" cy="64" r="12" fill="#1fa97a" opacity=".2" />
              <circle cx="248" cy="64" r="8" fill="#27c38c" />
              <path d="M245.5 60.8l6.2 3.2-6.2 3.2v-6.4Z" fill="#ffffff" />
              <rect x="46" y="96" width="44" height="8" rx="4" fill="#6b8fb8" opacity=".65" />
              <rect x="98" y="96" width="72" height="8" rx="4" fill="#5eead4" opacity=".8" />
              <rect x="58" y="112" width="58" height="8" rx="4" fill="#f6c453" opacity=".75" />
              <rect x="124" y="112" width="42" height="8" rx="4" fill="#6b8fb8" opacity=".55" />
              <rect x="58" y="128" width="84" height="8" rx="4" fill="#7dd3fc" opacity=".7" />
              <rect x="46" y="144" width="30" height="8" rx="4" fill="#6b8fb8" opacity=".55" />
              <rect x="84" y="144" width="98" height="8" rx="4" fill="#27c38c" opacity=".75" />
              <rect x="46" y="164" width="176" height="7" rx="3.5" fill="#234361" />
              <rect x="46" y="164" width="118" height="7" rx="3.5" fill="#35d0a0" />
              <text x="228" y="170" text-anchor="end" font-size="8" font-weight="600" fill="#8fe8c8">运行中</text>
            </g>
            <g filter="url(#bf3-shadow)">
              <rect x="284" y="76" width="54" height="108" rx="13" fill="#102641" stroke="#2b4d74" />
              <text x="311" y="96" text-anchor="middle" font-size="8.5" fill="#9bb8d8">状态回传</text>
              <circle cx="297" cy="114" r="3.5" fill="#35d0a0" />
              <rect x="306" y="110" width="20" height="7" rx="3.5" fill="#355b83" />
              <circle cx="297" cy="132" r="3.5" fill="#7dd3fc" />
              <rect x="306" y="128" width="16" height="7" rx="3.5" fill="#355b83" />
              <circle cx="297" cy="150" r="3.5" fill="#f6c453" />
              <rect x="306" y="146" width="18" height="7" rx="3.5" fill="#355b83" />
              <rect x="296" y="164" width="30" height="7" rx="3.5" fill="#27c38c" opacity=".75" />
            </g>
            <g>
              <rect x="220" y="16" width="118" height="26" rx="13" fill="#e8f8f1" opacity=".96" />
              <circle cx="236" cy="29" r="4" fill="#1fa97a" />
              <text x="245" y="33" font-size="9.5" font-weight="700" fill="#0b6b50">脚本自动运行中</text>
            </g>
          </svg>
        </div>
        <div class="stage-body">
          <h3 class="stage-title">{{ stages[2].title }}</h3>
          <p class="stage-desc">{{ stages[2].desc }}</p>
          <div class="stage-chips">
            <span v-for="item in stages[2].items" :key="item">{{ item }}</span>
          </div>
          <div class="stage-foot">设备端执行 · 中台可见</div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ detailLink?: string }>(), {
  detailLink: '#middle-platform-flow',
})

const stages = [
  {
    title: '准备好设备环境',
    desc: '先在手机上关闭防护模式、把三角洲放到桌面，再配置脚本平台与权限，最后输入小程序码启动程序。',
    items: ['手机配置', '三角洲放到桌面', '脚本平台配置', '小程序码启动'],
  },
  {
    title: '把设备接入中台',
    desc: '通过扫码把设备接入管理中台，在网页端完成放行与账号授权。',
    items: ['扫码接入', '网页端放行', '账号授权令牌'],
  },
  {
    title: '配置下发，脚本运行',
    desc: '中台配置自动同步到设备，脚本开始执行，运行状态与异常持续回传。',
    items: ['配置自动同步', '脚本自动执行', '状态与异常回传'],
  },
]
</script>

<style scoped>
.bigflow {
  border: 1px solid #e1e8f4;
  border-radius: 28px;
  background:
    radial-gradient(760px 280px at 8% 0%, rgba(42, 167, 232, 0.11), transparent 62%),
    radial-gradient(720px 300px at 96% 100%, rgba(108, 98, 226, 0.1), transparent 60%),
    #ffffff;
  padding: 26px 24px 24px;
  box-shadow: 0 30px 80px -66px rgba(36, 71, 214, 0.45);
}
.bigflow-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 22px;
}
.bigflow-eyebrow {
  color: #2447d6;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
.bigflow-title {
  margin-top: 8px;
  color: #07152e;
  font-size: 27px;
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.18;
}
.bigflow-sub {
  margin-top: 8px;
  max-width: 660px;
  color: #5f6c82;
  font-size: 13px;
  line-height: 1.75;
}
.bigflow-count {
  flex: none;
  border: 1px solid #d7e3f6;
  border-radius: 999px;
  background: #f4f8ff;
  color: #3557b7;
  padding: 7px 13px;
  font-size: 11px;
  font-weight: 650;
}
.stage-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr) 28px minmax(0, 1fr);
  align-items: stretch;
}
.stage-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8ea6cf;
  font-size: 22px;
  font-weight: 600;
  padding-bottom: 46px;
}
.stage-card {
  --stage-accent: #2447d6;
  --stage-soft: #eef3ff;
  display: flex;
  min-width: 0;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #dfe7f4;
  border-radius: 22px;
  background: #ffffff;
  box-shadow: 0 22px 56px -46px rgba(22, 50, 110, 0.55);
}
.stage-card.is-env {
  --stage-accent: #168fc4;
  --stage-soft: #e8f7fd;
}
.stage-card.is-hub {
  --stage-accent: #4f57d9;
  --stage-soft: #eeefff;
}
.stage-card.is-run {
  --stage-accent: #0d7f65;
  --stage-soft: #e8f8f1;
}
.stage-visual {
  position: relative;
  border-bottom: 1px solid #e9eef8;
  background: #f4f8ff;
  line-height: 0;
}
.stage-visual svg {
  display: block;
  width: 100%;
  height: auto;
}
.stage-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.93);
  color: #122340;
  padding: 5px 16px 5px 5px;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.01em;
  backdrop-filter: blur(8px);
  box-shadow: 0 10px 24px -14px rgba(20, 42, 86, 0.55);
}
.stage-badge b {
  display: inline-flex;
  width: 34px;
  height: 34px;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--stage-accent);
  color: #ffffff;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0;
}
.stage-card.is-run .stage-badge {
  border-color: rgba(255, 255, 255, 0.16);
  background: rgba(8, 22, 43, 0.78);
  color: #e7f2ff;
}
.stage-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 18px 18px 16px;
}
.stage-title {
  color: #07152e;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.3;
}
.stage-desc {
  margin-top: 8px;
  color: #5f6c82;
  font-size: 12.5px;
  line-height: 1.75;
}
.stage-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 14px;
}
.stage-chips span {
  border: 1px solid color-mix(in srgb, var(--stage-accent) 22%, #ffffff);
  border-radius: 999px;
  background: var(--stage-soft);
  color: color-mix(in srgb, var(--stage-accent) 82%, #07152e);
  padding: 4px 9px;
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1.35;
}
.stage-foot {
  margin-top: auto;
  padding-top: 16px;
  color: #8a95a8;
  font-size: 11px;
  font-weight: 600;
}
.stage-foot a {
  color: var(--stage-accent);
  text-decoration: none;
}
.stage-foot a:hover {
  text-decoration: underline;
}
@media (max-width: 960px) {
  .bigflow {
    padding: 20px 16px 18px;
  }
  .bigflow-title {
    font-size: 23px;
  }
  .stage-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .stage-arrow {
    padding: 6px 0;
    font-size: 18px;
    transform: rotate(90deg);
  }
}
</style>
