<template>
  <section class="sg" aria-labelledby="sg-title">
    <header class="sg-head">
      <div>
        <p class="sg-eyebrow">分机型说明</p>
        <h2 id="sg-title" class="sg-title">选择系统与型号，按步骤完成配置</h2>
        <p class="sg-sub">目前支持小米与华为两个系统：华为按型号拆到 Mate20、nova 6，小米按型号拆到 小米8、小米11、红米Note11TPro。没有单独列出的同系统机型，统一使用「默认」步骤。</p>
      </div>
      <span class="sg-count">2 个系统 · {{ totalModels }} 个型号分组</span>
    </header>

    <div class="sg-body">
      <aside class="sg-side" aria-label="手机品牌">
        <p class="sg-side-label">手机品牌</p>
        <div class="sg-system-tabs" role="tablist" aria-label="手机系统" aria-orientation="vertical">
          <button
            v-for="sys in systems"
            :key="sys.key"
            type="button"
            role="tab"
            class="sg-system-tab"
            :class="[`is-${sys.key}`, { 'is-active': systemKey === sys.key }]"
            :aria-selected="systemKey === sys.key"
            @click="selectSystem(sys.key)"
          >
            <span class="sg-system-mark" aria-hidden="true">{{ sys.mark }}</span>
            <span class="sg-system-copy">
              <span class="sg-system-name">{{ sys.label }}</span>
              <span class="sg-system-hint">{{ sys.hint }} · {{ sys.models.length }} 个型号</span>
            </span>
            <span class="sg-system-arrow" aria-hidden="true">›</span>
          </button>
        </div>
        <p class="sg-side-note">选好品牌后，在右侧再选具体型号。</p>
      </aside>

      <div class="sg-main">
        <div class="sg-model-tabs" role="tablist" :aria-label="`${activeSystem.label}型号`">
          <button
            v-for="model in activeSystem.models"
            :key="model.key"
            type="button"
            role="tab"
            class="sg-model-tab"
            :class="{ 'is-active': activeModel.key === model.key, 'is-default': model.isDefault }"
            :aria-selected="activeModel.key === model.key"
            @click="modelKey = model.key"
          >
            <span>{{ model.label }}</span>
            <span v-if="model.isDefault" class="sg-model-tag">默认</span>
          </button>
        </div>

        <article class="sg-panel" role="tabpanel" :aria-label="`${activeSystem.label} ${activeModel.label}`">
          <header class="sg-panel-head">
            <div class="sg-panel-id">
              <div class="sg-badges">
                <span class="sg-badge is-system" :class="`is-${activeSystem.key}`">{{ activeSystem.label }}</span>
                <span class="sg-badge" :class="activeModel.isDefault ? 'is-default' : 'is-ready'">
                  {{ activeModel.isDefault ? '默认步骤' : '已适配' }}
                </span>
              </div>
              <h3 class="sg-model-title">{{ activeModel.label }}</h3>
              <p class="sg-model-desc">{{ activeModel.summary }}</p>
            </div>
          </header>

          <div class="sg-grid">
            <section class="sg-card is-phone">
              <div class="sg-card-head">
                <span class="sg-card-no">01</span>
                <div class="sg-card-heading">
                  <h4 class="sg-card-title">手机配置</h4>
                  <p class="sg-card-desc">先把系统开关和桌面准备好。</p>
                </div>
                <span class="sg-card-count">{{ activeModel.phoneSteps.length }} 步</span>
              </div>
              <ol class="sg-steps">
                <li v-for="(step, index) in activeModel.phoneSteps" :key="step.title" class="sg-step">
                  <span class="sg-step-no">{{ String(index + 1).padStart(2, '0') }}</span>
                  <div class="sg-step-body">
                    <p class="sg-step-title">{{ step.title }}</p>
                    <p class="sg-step-detail">
                      {{ step.detail }}
                      <a v-if="step.href" class="sg-step-link" :href="step.href" target="_blank" rel="noopener">{{ step.linkLabel || '打开链接' }} ↗</a>
                    </p>
                  </div>
                </li>
              </ol>
            </section>

            <section class="sg-card is-platform">
              <div class="sg-card-head">
                <span class="sg-card-no">02</span>
                <div class="sg-card-heading">
                  <h4 class="sg-card-title">脚本平台配置</h4>
                  <p class="sg-card-desc">装好脚本平台，完成保活与权限，再输入小程序码运行。</p>
                </div>
                <span class="sg-card-count">{{ activeModel.platformSteps.length }} 步</span>
              </div>
              <ol class="sg-steps">
                <li v-for="(step, index) in activeModel.platformSteps" :key="step.title" class="sg-step">
                  <span class="sg-step-no">{{ String(index + 1).padStart(2, '0') }}</span>
                  <div class="sg-step-body">
                    <p class="sg-step-title">{{ step.title }}</p>
                    <p class="sg-step-detail">
                      {{ step.detail }}
                      <a v-if="step.href" class="sg-step-link" :href="step.href" target="_blank" rel="noopener">{{ step.linkLabel || '打开链接' }} ↗</a>
                    </p>
                  </div>
                </li>
              </ol>
            </section>
          </div>

          <div v-if="activeModel.notes.length" class="sg-notes">
            <p class="sg-notes-title">注意事项</p>
            <ul class="sg-notes-list">
              <li v-for="note in activeModel.notes" :key="note">{{ note }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>

    <p class="sg-foot">同系统内没有单独列出的型号统一走「默认」步骤；后续新增适配机型会在这里补充对应说明。</p>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

interface GuideStep {
  title: string
  detail: string
  href?: string
  linkLabel?: string
}

interface GuideModel {
  key: string
  label: string
  isDefault?: boolean
  summary: string
  phoneSteps: GuideStep[]
  platformSteps: GuideStep[]
  notes: string[]
}

interface GuideSystem {
  key: 'xiaomi' | 'huawei'
  label: string
  mark: string
  hint: string
  models: GuideModel[]
}

const platformCommonSteps = (): GuideStep[] => [
  {
    title: '下载脚本平台',
    detail: '使用管理员提供的安装包，安装到这台手机。',
    href: 'https://www.ascript.cn/docs/android/download/',
    linkLabel: '打开下载页',
  },
  { title: '开启悬浮窗口权限', detail: '按提示开启悬浮窗口权限，确认状态显示「已开启」。' },
  { title: '保活设置', detail: '依照平台提示完成保活设置。' },
  { title: '开启无障碍权限', detail: '按提示开启无障碍权限，确认状态显示「已开启」。' },
  { title: '开启图色权限', detail: '按提示开启图色权限，确认状态显示「已开启」。' },
  { title: '输入小程序码运行程序', detail: '输入管理员提供的小程序码，脚本即开始运行。' },
]

const chargeStep: GuideStep = {
  title: '保持充电',
  detail: '运行期间保持手机连接电源充电，避免熄屏后因低电量被系统限制运行。',
}

const xiaomiPhoneSteps: GuideStep[] = [
  {
    title: '关闭防护模式',
    detail: '打开「设置」，在顶部搜索「电诈防护」→ 进入「屏幕共享防护」，保持总开关关闭；如未找到该入口，可跳过该项。',
  },
  {
    title: '三角洲放到桌面',
    detail: '把「三角洲行动」图标放到桌面第一页可见位置，不要放进文件夹，也不要放到第二页及以后。',
  },
  chargeStep,
]

const xiaomiPlatformSteps = platformCommonSteps()

const huaweiPhoneSteps: GuideStep[] = [
  {
    title: '应用启动管理改为「手动管理」',
    detail: '设置 → 电池 → 应用启动管理 → 找到脚本平台，关闭「自动管理」，改为「手动管理」，并把自启动、关联启动、后台活动全部允许。',
  },
  {
    title: '打开休眠保持网络连接',
    detail: '设置 → 电池 → 更多电池设置 → 打开「休眠时始终保持网络连接」。华为熄屏后会断网，不打开会导致脚本离线。',
  },
  {
    title: '三角洲放到桌面',
    detail: '把「三角洲行动」图标放到桌面第一页可见位置，不要放进文件夹，也不要放到第二页及以后。华为系统没有小米的「电诈防护」，无需处理。',
  },
  chargeStep,
]

const huaweiPlatformSteps = platformCommonSteps()

const newAccountNote =
  '脚本暂未兼容新账号首次进入游戏时可能出现的回归页面，如遇该页面需手动完成一次，后续进入游戏时不再弹出。'

const systems: GuideSystem[] = [
  {
    key: 'xiaomi',
    label: '小米',
    mark: 'MI',
    hint: '小米 · 红米',
    models: [
      {
        key: 'mi8',
        label: '小米8',
        summary: '较早的 MIUI 机型，按小米默认步骤配置即可。',
        phoneSteps: xiaomiPhoneSteps,
        platformSteps: xiaomiPlatformSteps,
        notes: ['MIUI 旧版本可能没有「电诈防护」入口，如未找到该入口可跳过，不影响脚本运行。', newAccountNote],
      },
      {
        key: 'mi11',
        label: '小米11',
        summary: '主流小米机型，按小米默认步骤配置即可。',
        phoneSteps: xiaomiPhoneSteps,
        platformSteps: xiaomiPlatformSteps,
        notes: ['系统升级到 HyperOS 后，应用管理入口仍在「设置 → 应用设置 → 应用管理」。', newAccountNote],
      },
      {
        key: 'note11tpro',
        label: '红米Note11TPro',
        summary: '已完成完整适配的机型，按下面步骤配置即可。',
        phoneSteps: xiaomiPhoneSteps,
        platformSteps: xiaomiPlatformSteps,
        notes: ['该机型已完成完整适配，按下方手机配置与脚本平台配置步骤操作即可。', newAccountNote],
      },
      {
        key: 'xiaomi-default',
        label: '其他小米机型',
        isDefault: true,
        summary: '没有单独列出的小米机型，按默认步骤操作即可。',
        phoneSteps: xiaomiPhoneSteps,
        platformSteps: xiaomiPlatformSteps,
        notes: ['其他未列出的同系统机型统一使用这组默认步骤；入口名称略有不同时，以系统设置为准。', newAccountNote],
      },
    ],
  },
  {
    key: 'huawei',
    label: '华为',
    mark: 'HW',
    hint: '华为 · 荣耀',
    models: [
      {
        key: 'mate20',
        label: 'Mate20',
        summary: '华为 Mate20 已适配，重点是应用启动管理与熄屏网络。',
        phoneSteps: huaweiPhoneSteps,
        platformSteps: huaweiPlatformSteps,
        notes: [
          '息屏会断网：务必打开「休眠时始终保持网络连接」，并把应用启动管理改为「手动管理」。',
          newAccountNote,
        ],
      },
      {
        key: 'nova6',
        label: 'nova 6',
        summary: '华为 nova 6 已适配，按华为默认步骤配置即可，重点是应用启动管理与熄屏网络。',
        phoneSteps: huaweiPhoneSteps,
        platformSteps: huaweiPlatformSteps,
        notes: [
          '息屏会断网：务必打开「休眠时始终保持网络连接」，并把应用启动管理改为「手动管理」。',
          newAccountNote,
        ],
      },
      {
        key: 'huawei-default',
        label: '其他华为机型',
        isDefault: true,
        summary: '其他未列出的华为机型，按默认步骤操作即可。',
        phoneSteps: huaweiPhoneSteps,
        platformSteps: huaweiPlatformSteps,
        notes: ['核心是「应用启动管理 → 手动管理」与「休眠时始终保持网络连接」两项，其余按步骤配置。', newAccountNote],
      },
    ],
  },
]

const systemKey = ref<GuideSystem['key']>('xiaomi')
const modelKey = ref('mi8')

const activeSystem = computed<GuideSystem>(() => systems.find((sys) => sys.key === systemKey.value) ?? systems[0])
const activeModel = computed<GuideModel>(
  () => activeSystem.value.models.find((model) => model.key === modelKey.value) ?? activeSystem.value.models[0],
)
const totalModels = computed(() => systems.reduce((sum, sys) => sum + sys.models.length, 0))

const selectSystem = (key: GuideSystem['key']) => {
  systemKey.value = key
  const next = systems.find((sys) => sys.key === key)
  if (next?.models.length) modelKey.value = next.models[0].key
}
</script>

<style scoped>
.sg {
  border: 1px solid #dfe7f4;
  border-radius: 28px;
  background:
    radial-gradient(720px 280px at 100% 0%, rgba(79, 87, 217, 0.1), transparent 62%),
    radial-gradient(640px 260px at 0% 100%, rgba(42, 167, 232, 0.1), transparent 60%),
    #ffffff;
  padding: 26px 24px 22px;
  box-shadow: 0 30px 80px -66px rgba(36, 71, 214, 0.4);
}
.sg-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}
.sg-eyebrow {
  color: #2447d6;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
.sg-title {
  margin-top: 8px;
  color: #07152e;
  font-size: 27px;
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.18;
}
.sg-sub {
  margin-top: 8px;
  max-width: 760px;
  color: #5f6c82;
  font-size: 13px;
  line-height: 1.75;
}
.sg-count {
  flex: none;
  border: 1px solid #d7e3f6;
  border-radius: 999px;
  background: #f4f8ff;
  color: #3557b7;
  padding: 7px 13px;
  font-size: 11px;
  font-weight: 650;
}

/* 布局：左侧纵向品牌 tab + 右侧内容 */
.sg-body {
  display: grid;
  grid-template-columns: 236px minmax(0, 1fr);
  align-items: start;
  gap: 18px;
  margin-top: 22px;
}
.sg-side {
  position: sticky;
  top: 92px;
  min-width: 0;
}
.sg-side-label {
  margin: 0 0 8px 4px;
  color: #7b89a1;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.12em;
}
.sg-side-note {
  margin: 10px 4px 0;
  color: #8b97aa;
  font-size: 11px;
  line-height: 1.6;
}
.sg-main {
  min-width: 0;
}

/* 系统 tab（纵向） */
.sg-system-tabs {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sg-system-tab {
  --sys-accent: #2447d6;
  --sys-soft: #eef3ff;
  --sys-border: #d5e0f8;
  position: relative;
  display: flex;
  width: 100%;
  align-items: center;
  gap: 12px;
  border: 1px solid #dfe6f3;
  border-radius: 18px;
  background: #fbfdff;
  padding: 13px 12px 13px 14px;
  text-align: left;
  transition: border-color 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;
  cursor: pointer;
}
.sg-system-tab::before {
  content: '';
  position: absolute;
  top: 14px;
  bottom: 14px;
  left: -1px;
  width: 4px;
  border-radius: 0 4px 4px 0;
  background: var(--sys-accent);
  opacity: 0;
  transition: opacity 0.16s ease;
}
.sg-system-tab.is-xiaomi {
  --sys-accent: #e0661c;
  --sys-soft: #fff3e8;
  --sys-border: #f6d8bf;
}
.sg-system-tab.is-huawei {
  --sys-accent: #c0392b;
  --sys-soft: #fff0ee;
  --sys-border: #f3cfc8;
}
.sg-system-tab:hover {
  border-color: var(--sys-border);
  background: #ffffff;
}
.sg-system-tab.is-active {
  border-color: var(--sys-border);
  background: var(--sys-soft);
  box-shadow: 0 16px 36px -30px color-mix(in srgb, var(--sys-accent) 50%, transparent);
}
.sg-system-tab.is-active::before {
  opacity: 1;
}
.sg-system-mark {
  display: inline-flex;
  width: 40px;
  height: 40px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 13px;
  background: #eef2fa;
  color: #6c7c96;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  transition: background 0.16s ease, color 0.16s ease;
}
.sg-system-tab.is-active .sg-system-mark {
  background: var(--sys-accent);
  color: #ffffff;
}
.sg-system-copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 3px;
}
.sg-system-name {
  color: #0b1b38;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.2;
}
.sg-system-tab.is-active .sg-system-name {
  color: color-mix(in srgb, var(--sys-accent) 72%, #07152e);
}
.sg-system-hint {
  color: #8491a8;
  font-size: 11px;
  line-height: 1.35;
}
.sg-system-arrow {
  flex: none;
  color: #a6b3c9;
  font-size: 20px;
  font-weight: 600;
  line-height: 1;
  transition: transform 0.16s ease, color 0.16s ease;
}
.sg-system-tab.is-active .sg-system-arrow {
  color: var(--sys-accent);
  transform: translateX(2px);
}

/* 型号 tab */
.sg-model-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.sg-model-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid #dbe4f3;
  border-radius: 999px;
  background: #ffffff;
  padding: 7px 14px;
  color: #46597c;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.3;
  transition: border-color 0.16s ease, background 0.16s ease, color 0.16s ease;
  cursor: pointer;
}
.sg-model-tab:hover {
  border-color: #b9caf0;
  color: #1d3fae;
}
.sg-model-tab.is-active {
  border-color: #2447d6;
  background: #2447d6;
  color: #ffffff;
  box-shadow: 0 10px 24px -16px rgba(36, 71, 214, 0.7);
}
.sg-model-tab.is-default {
  border-style: dashed;
}
.sg-model-tab.is-default.is-active {
  border-style: solid;
}
.sg-model-tag {
  border-radius: 999px;
  background: #eef2fa;
  color: #74839d;
  padding: 1px 6px;
  font-size: 9.5px;
  font-weight: 700;
}
.sg-model-tab.is-active .sg-model-tag {
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
}

/* 面板 */
.sg-panel {
  margin-top: 12px;
  border: 1px solid #dfe7f4;
  border-radius: 22px;
  background: #ffffff;
  padding: 20px;
  box-shadow: 0 20px 50px -46px rgba(22, 50, 110, 0.5);
}
.sg-panel-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.sg-panel-id {
  min-width: 0;
  flex: 1 1 320px;
}
.sg-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.sg-badge {
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1.5;
}
.sg-badge.is-system.is-xiaomi {
  background: #fff3e8;
  color: #c05a17;
}
.sg-badge.is-system.is-huawei {
  background: #fff0ee;
  color: #b03528;
}
.sg-badge.is-ready {
  background: #e6f8f0;
  color: #0d7f65;
}
.sg-badge.is-default {
  background: #eef2fa;
  color: #64738d;
}
.sg-model-title {
  margin-top: 10px;
  color: #07152e;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.25;
}
.sg-model-desc {
  margin-top: 6px;
  color: #5f6c82;
  font-size: 13px;
  line-height: 1.7;
}
.sg-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: start;
  gap: 16px;
  margin-top: 18px;
}
.sg-card {
  min-width: 0;
  border: 1px solid #dce8f4;
  border-radius: 18px;
  background: #f7fcff;
  padding: 16px;
}
.sg-card.is-platform {
  border-color: #dcdef6;
  background: #fafaff;
}
.sg-card-head {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.sg-card-no {
  display: inline-flex;
  width: 30px;
  height: 30px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: #168fc4;
  color: #ffffff;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
}
.sg-card.is-platform .sg-card-no {
  background: #4f57d9;
}
.sg-card-heading {
  min-width: 0;
  flex: 1;
}
.sg-card-title {
  color: #07152e;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.3;
}
.sg-card-desc {
  margin-top: 3px;
  color: #6f7d94;
  font-size: 11.5px;
  line-height: 1.55;
}
.sg-card-count {
  flex: none;
  border-radius: 999px;
  background: #e3f4fc;
  color: #1484b3;
  padding: 3px 9px;
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
}
.sg-card.is-platform .sg-card-count {
  background: #ececff;
  color: #4f57d9;
}
.sg-steps {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 14px;
}
.sg-step {
  display: flex;
  gap: 10px;
  border: 1px solid #dfe9f5;
  border-radius: 13px;
  background: #ffffff;
  padding: 11px 12px;
}
.sg-card.is-platform .sg-step {
  border-color: #e2e3f6;
}
.sg-step-no {
  display: inline-flex;
  width: 26px;
  height: 26px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: #e5f5fc;
  color: #1484b3;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 9.5px;
  font-weight: 700;
}
.sg-card.is-platform .sg-step-no {
  background: #ececff;
  color: #4f57d9;
}
.sg-step-body {
  min-width: 0;
}
.sg-step-title {
  color: #173154;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.4;
}
.sg-step-detail {
  margin-top: 4px;
  color: #5f6c82;
  font-size: 12px;
  line-height: 1.7;
}

.sg-step-link {
  color: #2447d6;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.sg-step-link:hover {
  text-decoration: underline;
}
.sg-notes {
  margin-top: 16px;
  border: 1px solid #f0e2c8;
  border-radius: 16px;
  background: #fffaf0;
  padding: 13px 16px;
}
.sg-notes-title {
  color: #9a6416;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
}
.sg-notes-list {
  display: grid;
  gap: 4px;
  margin-top: 6px;
  padding-left: 16px;
  list-style: disc;
  color: #6b5a3c;
  font-size: 12.5px;
  line-height: 1.7;
}
.sg-foot {
  margin-top: 14px;
  color: #8b97aa;
  font-size: 11.5px;
  line-height: 1.6;
}

@media (max-width: 900px) {
  .sg-body {
    grid-template-columns: minmax(0, 1fr);
  }
  .sg-side {
    position: static;
  }
  .sg-system-tabs {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .sg-side-note {
    display: none;
  }
  .sg-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 640px) {
  .sg {
    padding: 20px 14px 18px;
  }
  .sg-title {
    font-size: 22px;
  }
  .sg-system-tabs {
    grid-template-columns: minmax(0, 1fr);
  }
  .sg-panel {
    padding: 14px;
  }
  .sg-model-title {
    font-size: 19px;
  }
}
</style>