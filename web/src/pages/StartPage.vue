<template>
  <div>
    <PageHero
      eyebrow="整体接入流程"
      title="三步接入，让脚本自动跑起来"
      desc="从设备环境准备，到接入管理中台，再到脚本自动运行——先看整体三步流程，再按导航查看各子流程。"
    >
      <div class="flex flex-wrap gap-2">
        <span class="tag">3 步总览</span>
        <span class="tag">环境配置</span>
        <span class="tag">中台接入</span>
        <span class="tag">脚本运行</span>
        <span class="tag">配置自动同步</span>
      </div>
    </PageHero>

    <div class="start-layout">
      <aside class="flow-nav" aria-label="流程导航">
        <p class="flow-nav-title">流程导航</p>
        <nav class="flow-nav-list">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            class="flow-nav-link"
            :class="[`is-${item.tone}`, { 'is-active': isNavActive(item), 'is-child': item.child }]"
            :aria-current="activeId === item.id ? 'location' : undefined"
            @click="selectNav(item, $event)"
          >
            <span v-if="item.child" class="flow-nav-bullet" aria-hidden="true"></span>
            <span v-else class="flow-nav-mark">{{ item.no }}</span>
            <span class="flow-nav-copy">
              <span class="flow-nav-label">{{ item.label }}</span>
              <span class="flow-nav-sub">{{ item.sub }}</span>
            </span>
          </a>
        </nav>
        <p class="flow-nav-foot">点击跳转到对应流程</p>
      </aside>

      <div class="start-main">
        <section id="overall-flow" class="start-section">
          <BigFlow />
        </section>

        <section id="env-flow" class="start-section">
          <EnvSetupFlow />
        </section>

        <section id="middle-platform-flow" class="start-section">
          <OnboardingFlow />
        </section>

        <section id="script-flow" class="start-section">
          <SubFlowStrip
            no="03"
            name="脚本运行"
            title="配置下发后，脚本自动跑起来"
            desc="中台配置同步到设备后自动启动脚本执行，运行状态与异常持续回传。"
            :steps="['配置自动同步', '脚本自动执行', '状态与异常回传']"
            tone="run"
          />
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BigFlow from '@/components/BigFlow.vue'
import EnvSetupFlow from '@/components/EnvSetupFlow.vue'
import OnboardingFlow from '@/components/OnboardingFlow.vue'
import PageHero from '@/components/PageHero.vue'
import SubFlowStrip from '@/components/SubFlowStrip.vue'

const navItems = [
  { id: 'overall-flow', no: '总', label: '整体流程', sub: '三步总览', tone: 'all' },
  { id: 'env-flow', no: '01', label: '环境配置', sub: '手机与脚本平台', tone: 'env' },
  { id: 'phone-setup', no: '', label: '手机配置', sub: '2 步准备', tone: 'env', child: true },
  { id: 'script-platform-setup', no: '', label: '脚本平台配置', sub: '5 步配置', tone: 'env', child: true },
  { id: 'middle-platform-flow', no: '02', label: '中台接入', sub: '六步详细流程', tone: 'hub' },
  { id: 'script-flow', no: '03', label: '脚本运行', sub: '执行与状态回传', tone: 'run' },
]

const activeId = ref('overall-flow')
const envChildId = ref('')

const isNavActive = (item: (typeof navItems)[number]) => {
  if (item.id === 'env-flow') {
    return ['env-flow', 'phone-setup', 'script-platform-setup'].includes(activeId.value)
  }
  return activeId.value === item.id
}

let navLocked = false
let unlockNav: (() => void) | undefined
let lockTimer: number | undefined

const getScrollOffset = () => (window.innerWidth <= 1120 ? 132 : 92)

const selectNav = (item: (typeof navItems)[number], event: MouseEvent) => {
  event.preventDefault()
  const target = document.getElementById(item.id)
  if (!target) return

  if (item.child) {
    envChildId.value = item.id
  } else {
    envChildId.value = ''
  }
  activeId.value = item.id

  unlockNav?.()
  navLocked = true
  const unlock = () => {
    navLocked = false
    unlockNav = undefined
    window.clearTimeout(lockTimer)
    lockTimer = undefined
    window.removeEventListener('scrollend', unlock)
  }
  unlockNav = unlock
  window.addEventListener('scrollend', unlock)
  lockTimer = window.setTimeout(unlock, 1000)

  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - getScrollOffset())
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' })
  history.replaceState(null, '', `#${item.id}`)
}

onMounted(() => {
  const topLevelIds = ['overall-flow', 'env-flow', 'middle-platform-flow', 'script-flow']
  const sections = topLevelIds
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el))

  const updateActive = () => {
    if (navLocked) return
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    if (atBottom) {
      activeId.value = topLevelIds[topLevelIds.length - 1]
      return
    }
    const offset = window.innerWidth <= 1120 ? 140 : 105
    let current = topLevelIds[0]
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) current = section.id
    }
    activeId.value = current === 'env-flow' && envChildId.value ? envChildId.value : current
  }

  updateActive()
  window.addEventListener('scroll', updateActive, { passive: true })
  window.addEventListener('resize', updateActive)
  onBeforeUnmount(() => {
    unlockNav?.()
    window.clearTimeout(lockTimer)
    window.removeEventListener('scroll', updateActive)
    window.removeEventListener('resize', updateActive)
  })
})
</script>

<style scoped>
.start-layout {
  display: grid;
  grid-template-columns: 196px minmax(0, 1fr);
  align-items: start;
  gap: 24px;
  width: 100%;
  max-width: 1480px;
  margin: 0 auto;
  padding: 48px 24px 56px;
}
.flow-nav {
  position: sticky;
  top: 88px;
  border: 1px solid #dfe7f4;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.92);
  padding: 14px 12px 12px;
  box-shadow: 0 20px 50px -42px rgba(22, 50, 110, 0.5);
  backdrop-filter: blur(12px);
}
.flow-nav-title {
  padding: 2px 8px 10px;
  color: #8491a8;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.flow-nav-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.flow-nav-link {
  --nav-accent: #2447d6;
  --nav-soft: #eef3ff;
  display: flex;
  align-items: center;
  gap: 9px;
  border: 1px solid transparent;
  border-radius: 12px;
  padding: 9px 8px;
  color: #33445f;
  text-decoration: none;
  transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease;
}
.flow-nav-link:hover {
  background: #f6f8fd;
}
.flow-nav-link.is-env {
  --nav-accent: #168fc4;
  --nav-soft: #e8f7fd;
}
.flow-nav-link.is-hub {
  --nav-accent: #4f57d9;
  --nav-soft: #eeefff;
}
.flow-nav-link.is-run {
  --nav-accent: #0d8d68;
  --nav-soft: #e8f8f1;
}
.flow-nav-link.is-active {
  border-color: color-mix(in srgb, var(--nav-accent) 24%, #ffffff);
  background: var(--nav-soft);
  color: color-mix(in srgb, var(--nav-accent) 78%, #07152e);
}
.flow-nav-link.is-child {
  padding: 6px 8px 6px 26px;
  border-radius: 10px;
}
.flow-nav-link.is-child .flow-nav-label {
  font-size: 12px;
  font-weight: 650;
}
.flow-nav-link.is-child .flow-nav-sub {
  display: none;
}
.flow-nav-link.is-child.is-active {
  background: #f4f8ff;
  border-color: #dae7fb;
  color: #1c63a8;
}
.flow-nav-bullet {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: #b3c1d6;
}
.flow-nav-link.is-child.is-active .flow-nav-bullet {
  background: var(--nav-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--nav-accent) 16%, transparent);
}
.flow-nav-mark {
  display: inline-flex;
  width: 27px;
  height: 27px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: #f1f4fa;
  color: #71809a;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 9px;
  font-weight: 700;
}
.flow-nav-link.is-active .flow-nav-mark {
  background: var(--nav-accent);
  color: #ffffff;
}
.flow-nav-copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
}
.flow-nav-label {
  font-size: 13px;
  font-weight: 700;
  line-height: 1.25;
}
.flow-nav-sub {
  color: #8a96aa;
  font-size: 10px;
  line-height: 1.3;
}
.flow-nav-link.is-active .flow-nav-sub {
  color: color-mix(in srgb, var(--nav-accent) 64%, #6b7890);
}
.flow-nav-foot {
  margin-top: 10px;
  border-top: 1px solid #edf1f8;
  padding: 10px 8px 2px;
  color: #9aa6b8;
  font-size: 10px;
  line-height: 1.5;
}
.start-main {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 24px;
}
.start-section {
  scroll-margin-top: 92px;
}
@media (max-width: 1120px) {
  .start-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    padding: 22px 16px 44px;
  }
  .flow-nav {
    top: 72px;
    z-index: 30;
    display: flex;
    align-items: center;
    gap: 10px;
    overflow-x: auto;
    border-radius: 16px;
    padding: 7px 8px;
    scrollbar-width: none;
  }
  .flow-nav::-webkit-scrollbar {
    display: none;
  }
  .flow-nav-title,
  .flow-nav-foot {
    display: none;
  }
  .flow-nav-list {
    flex-direction: row;
    gap: 5px;
  }
  .flow-nav-link {
    flex: none;
    gap: 6px;
    padding: 6px 9px 6px 6px;
    white-space: nowrap;
  }
  .flow-nav-link.is-child {
    padding: 6px 10px;
  }
  .flow-nav-bullet {
    display: none;
  }
  .flow-nav-mark {
    width: 24px;
    height: 24px;
    border-radius: 8px;
  }
  .flow-nav-copy {
    flex-direction: row;
    align-items: center;
  }
  .flow-nav-label {
    font-size: 12px;
  }
  .flow-nav-sub {
    display: none;
  }
  .start-section {
    scroll-margin-top: 132px;
  }
}
</style>
