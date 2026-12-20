<template>
  <div class="guide-page">
    <PageHero
      eyebrow="脚本使用说明"
      title="按系统和型号，照着步骤跑起来"
      desc="从整体操作流程、脚本运行流程，到分机型脚本配置流程与中台接入流程，按顺序照着做即可。"
    >
      <div class="flex flex-wrap gap-2">
        <span class="tag">整体操作流程</span>
        <span class="tag">脚本运行流程</span>
        <span class="tag">脚本配置流程</span>
        <span class="tag">中台接入流程</span>
      </div>
    </PageHero>

    <div class="guide-wrap">
      <nav class="guide-toc" aria-label="本页目录">
        <div class="guide-toc-head">
          <p class="guide-toc-eyebrow">目录</p>
        </div>
        <ol class="guide-toc-list">
          <li v-for="item in toc" :key="item.href" class="guide-toc-item">
            <a
              :href="item.href"
              class="guide-toc-link"
              :class="[`is-${item.tone}`, { 'is-active': activeHref === item.href }]"
              :aria-current="activeHref === item.href ? 'location' : undefined"
            >
              <span class="guide-toc-no">{{ item.no }}</span>
              <span class="guide-toc-copy">
                <span class="guide-toc-title">{{ item.title }}</span>
              </span>
              <span class="guide-toc-arrow" aria-hidden="true">↓</span>
            </a>
          </li>
        </ol>
      </nav>

      <section id="guide-flow" class="guide-section">
        <BigFlow detail-link="#middle-platform-flow" />
      </section>

      <section id="run-flow" class="guide-section">
        <RunFlowDiagram />
      </section>

      <section id="model-guide" class="guide-section">
        <ScriptGuide />
      </section>

      <section id="middle-platform-flow" class="guide-section">
        <OnboardingFlow />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import PageHero from '@/components/PageHero.vue'
import BigFlow from '@/components/BigFlow.vue'
import RunFlowDiagram from '@/components/RunFlowDiagram.vue'
import ScriptGuide from '@/components/ScriptGuide.vue'
import OnboardingFlow from '@/components/OnboardingFlow.vue'

const toc = [
  { no: '01', tone: 'blue', href: '#guide-flow', title: '整体操作流程' },
  { no: '02', tone: 'cyan', href: '#run-flow', title: '脚本运行流程' },
  { no: '03', tone: 'violet', href: '#model-guide', title: '脚本配置流程' },
  { no: '04', tone: 'green', href: '#middle-platform-flow', title: '中台接入流程' },
]

const activeHref = ref(toc[0].href)
let ticking = false

const updateActive = () => {
  const offset = 140
  let current = toc[0].href
  for (const item of toc) {
    const el = document.querySelector(item.href)
    if (el && el.getBoundingClientRect().top <= offset) current = item.href
  }
  activeHref.value = current
}

const onScroll = () => {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    updateActive()
    ticking = false
  })
}

onMounted(() => {
  updateActive()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  if (window.location.hash) {
    requestAnimationFrame(() => {
      document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<style scoped>
.guide-wrap {
  width: 100%;
  max-width: 1480px;
  margin: 0 auto;
  padding: 40px 24px 56px;
}
.guide-toc {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 20px;
  margin-bottom: 24px;
  border: 1px solid #dfe7f4;
  border-radius: 24px;
  background: #ffffff;
  padding: 16px 18px;
  box-shadow: 0 24px 60px -56px rgba(22, 50, 110, 0.5);
}
.guide-toc-head {
  flex: 0 0 auto;
  padding: 2px 10px 2px 4px;
}
.guide-toc-eyebrow {
  color: #2447d6;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
.guide-toc-list {
  display: grid;
  flex: 1 1 560px;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.guide-toc-item {
  min-width: 0;
}
.guide-toc-link {
  --toc-accent: #2447d6;
  --toc-soft: #eef3ff;
  display: flex;
  height: 100%;
  align-items: center;
  gap: 11px;
  border: 1px solid #e2e9f5;
  border-radius: 16px;
  background: #fbfdff;
  padding: 10px 12px;
  text-decoration: none;
  transition: border-color 0.16s ease, background 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;
}
.guide-toc-link.is-cyan {
  --toc-accent: #168fc4;
  --toc-soft: #e8f7fd;
}
.guide-toc-link.is-violet {
  --toc-accent: #4f57d9;
  --toc-soft: #eeefff;
}
.guide-toc-link.is-green {
  --toc-accent: #0d8d68;
  --toc-soft: #e8f8f1;
}
.guide-toc-link:hover {
  border-color: color-mix(in srgb, var(--toc-accent) 35%, #ffffff);
  background: var(--toc-soft);
  transform: translateY(-1px);
  box-shadow: 0 14px 28px -24px color-mix(in srgb, var(--toc-accent) 70%, transparent);
}
.guide-toc-no {
  display: inline-flex;
  width: 36px;
  height: 36px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: var(--toc-accent);
  color: #ffffff;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.guide-toc-copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 3px;
}
.guide-toc-title {
  color: #0b1b38;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.3;
}
.guide-toc-arrow {
  flex: none;
  color: color-mix(in srgb, var(--toc-accent) 70%, #ffffff);
  font-size: 14px;
  font-weight: 700;
  transition: transform 0.16s ease;
}
.guide-toc-link:hover .guide-toc-arrow {
  transform: translateY(2px);
}
.guide-section {
  scroll-margin-top: 92px;
}
.guide-section + .guide-section {
  margin-top: 24px;
}

/* 宽屏：目录固定在浏览器左侧悬浮，正文右侧留出位置 */
@media (min-width: 1200px) {
  .guide-wrap {
    padding-left: 232px;
  }
  /* 顶部 Hero 与正文左边线对齐，给左侧悬浮目录让出位置 */
  .guide-page :deep(.wrap) {
    max-width: none;
    margin-left: 232px;
    margin-right: 24px;
    padding-right: 24px;
    padding-left: 24px;
  }
  .guide-toc {
    position: fixed;
    top: 96px;
    left: 18px;
    z-index: 20;
    display: block;
    width: 194px;
    margin: 0;
    padding: 14px 12px;
    border-radius: 20px;
    box-shadow: 0 26px 60px -30px rgba(22, 50, 110, 0.45);
  }
  .guide-toc-head {
    padding: 2px 4px 10px;
    margin-bottom: 10px;
    border-bottom: 1px solid #edf1f9;
  }
  .guide-toc-list {
    display: flex;
    flex: none;
    flex-direction: column;
    gap: 8px;
  }
  .guide-toc-link {
    align-items: center;
    gap: 10px;
    padding: 9px 10px;
    border-radius: 14px;
  }
  .guide-toc-link.is-active {
    border-color: color-mix(in srgb, var(--toc-accent) 40%, #ffffff);
    background: var(--toc-soft);
    box-shadow: 0 12px 26px -22px color-mix(in srgb, var(--toc-accent) 70%, transparent);
  }
  .guide-toc-no {
    width: 30px;
    height: 30px;
    border-radius: 10px;
    font-size: 12px;
  }
  .guide-toc-title {
    font-size: 13.5px;
  }
  .guide-toc-arrow {
    display: none;
  }
}

@media (max-width: 640px) {
  .guide-wrap {
    padding: 22px 16px 44px;
  }
  .guide-section {
    scroll-margin-top: 76px;
  }
  .guide-toc {
    padding: 14px;
    border-radius: 20px;
  }
  .guide-toc-head {
    display: flex;
    align-items: baseline;
    gap: 10px;
    padding: 0 2px;
  }
  .guide-toc-list {
    flex-basis: 100%;
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>