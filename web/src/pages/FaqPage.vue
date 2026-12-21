<template>
  <div class="faq-page">
    <PageHero
      eyebrow="FAQ"
      title="先把令牌、接入与使用三件事问清楚"
      desc="官网只做介绍，账号开通与管理在管理台完成。下面这些回答来自实际接入中最常被问到的点，覆盖令牌、业务模块与部署方式。"
    />

    <nav class="faq-toc" aria-label="目录">
      <div class="faq-toc-head">
        <p class="faq-toc-eyebrow">目录</p>
      </div>
      <ol class="faq-toc-list">
        <li v-for="item in faqToc" :key="item.href" class="faq-toc-item">
          <a
            :href="item.href"
            class="faq-toc-link"
            :class="[`is-${item.tone}`, { 'is-active': activeSection === item.href }]"
            :aria-current="activeSection === item.href ? 'location' : undefined"
          >
            <span class="faq-toc-no">{{ item.no }}</span>
            <span class="faq-toc-copy">
              <span class="faq-toc-title">{{ item.title }}</span>
            </span>
            <span class="faq-toc-arrow" aria-hidden="true">↓</span>
          </a>
        </li>
      </ol>
    </nav>

    <div class="wrap">
      <div v-if="!faq.length" class="py-16">
        <div v-if="siteState.error" class="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          内容加载失败（{{ siteState.error }}）。
          <button class="ml-2 font-medium underline" @click="reload">重新加载</button>
        </div>
        <div v-else class="space-y-3">
          <div v-for="i in 5" :key="i" class="h-16 animate-pulse rounded-xl bg-slate-100"></div>
        </div>
      </div>

      <template v-else>
        <section id="faq-rules" class="faq-section mt-10 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div class="rounded-[24px] border border-[#dbe5f5] bg-[#f8faff] p-6 sm:p-7">
            <p class="eyebrow">令牌规则</p>
            <h2 class="mt-2 text-[22px] font-semibold tracking-[-0.03em] text-[#07152e] sm:text-[26px]">
              令牌跟着账号走，续期全中台完成
            </h2>
            <ul class="mt-5 grid gap-4 sm:grid-cols-3">
              <li v-for="rule in licenseRules" :key="rule.title" class="rounded-2xl border border-[#dfe6f3] bg-white p-4">
                <p class="text-[13px] font-semibold text-[#15213a]">{{ rule.title }}</p>
                <p class="mt-2 text-[12px] leading-5 text-[#6f7d94]">{{ rule.desc }}</p>
              </li>
            </ul>
            <div class="mt-4 flex flex-wrap gap-4 text-[12px] font-medium">
              <router-link to="/console" class="text-brand-600 transition hover:text-brand-700">打开中台演示 →</router-link>
              <router-link to="/docs" class="text-brand-600 transition hover:text-brand-700">查看令牌说明 →</router-link>
            </div>
          </div>

          <div class="rounded-[24px] border border-[#dfe6f3] bg-white p-6 sm:p-7">
            <p class="eyebrow">风险与边界</p>
            <h2 class="mt-2 text-[22px] font-semibold tracking-[-0.03em] text-[#07152e] sm:text-[26px]">
              关于封号风险，先把边界说清楚
            </h2>
            <div class="mt-5 space-y-3">
              <div v-for="item in risks" :key="item.no" class="flex gap-3 rounded-2xl border border-[#e7edf8] bg-[#fbfcff] px-4 py-3">
                <span class="font-mono text-[11px] font-semibold text-[#9aa8bf]">{{ item.no }}</span>
                <div>
                  <p class="text-[13px] font-semibold text-[#15213a]">{{ item.title }}</p>
                  <p class="mt-1 text-[12px] leading-5 text-[#6f7d94]">{{ item.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div class="faq-groups">
          <section
            v-for="group in groupedFaq"
            :id="group.anchor"
            :key="group.name"
            class="faq-section faq-group"
          >
            <div class="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p class="eyebrow">常见问题分类</p>
                <h2 class="mt-2 text-[24px] font-semibold tracking-[-0.03em] text-[#07152e]">{{ group.name }}</h2>
              </div>
              <span class="text-xs text-slate-400">{{ group.items.length }} 个问题</span>
            </div>

            <section class="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              <div v-for="item in group.items" :key="item.id" class="px-5 sm:px-7">
                <button
                  class="flex w-full items-center justify-between gap-4 py-5 text-left"
                  :aria-expanded="openIds.includes(item.id)"
                  @click="toggle(item.id)"
                >
                  <span class="text-sm font-medium text-slate-900">{{ item.question }}</span>
                  <span
                    class="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-slate-200 text-slate-500 transition"
                    :class="openIds.includes(item.id) ? 'rotate-45 border-brand-200 text-brand-600' : ''"
                    aria-hidden="true"
                  >
                    <svg class="h-3 w-3" viewBox="0 0 12 12" fill="none">
                      <path d="M6 2v8M2 6h8" stroke="currentColor" stroke-width="1.4" />
                    </svg>
                  </span>
                </button>
                <div v-show="openIds.includes(item.id)" class="pb-5 text-[13px] leading-7 text-slate-600">
                  {{ item.answer }}
                </div>
              </div>
            </section>
          </section>
        </div>

        <section class="mt-12 grid gap-4 sm:grid-cols-2">
          <div class="rounded-2xl border border-[#e7e5e2] bg-[#f7f6f3] p-6">
            <h2 class="text-sm font-semibold text-slate-900">没找到答案？</h2>
            <p class="mt-2 text-[13px] leading-6 text-slate-500">
              请提供设备数量、单台账号数与当前部署形态，以便快速评估。
            </p>
            <router-link to="/contact" class="btn-primary mt-4">联系与试用</router-link>
          </div>
          <div class="rounded-2xl border border-slate-200 p-6">
            <h2 class="text-sm font-semibold text-slate-900">想先看规则细节</h2>
            <p class="mt-2 text-[13px] leading-6 text-slate-500">
              令牌与到期规则、续期方式、业务模块配置和日常管理，使用文档里有完整说明。
            </p>
            <router-link to="/docs" class="btn-secondary mt-4">打开使用文档</router-link>
          </div>
        </section>

        <CtaBand
          title="仍有疑问，欢迎联系"
          desc="接入与部署问题由方案人员对接说明。"
          primary-label="提交问题"
          primary-to="/contact"
          secondary-label=""
          secondary-to="/docs"
        />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import PageHero from '@/components/PageHero.vue'
import CtaBand from '@/components/CtaBand.vue'
import { loadSite, siteState } from '@/lib/site'

const faq = computed(() => siteState.data?.faq ?? [])

const licenseRules = [
  { title: '令牌跟着账号走', desc: '令牌绑定账号实例，一个号对应一份令牌；增减设备不影响已有账号令牌。' },
  { title: '续期与调整全中台操作', desc: '续期与有效期调整均在管理台完成，无需额外申请或逐台操作。' },
  { title: '到期保留账号与配置', desc: '令牌到期仅停止执行，不删除账号、不退出登录，续期后自动恢复运行。' },
]
const risks = [
  { no: '01', title: '客观风险', desc: '游戏规则与检测策略可能调整，任何自动化工具都无法承诺零封号风险。' },
  { no: '02', title: '使用建议', desc: '建议先小规模验证，合理控制账号使用行为，并遵守游戏服务条款。' },
  { no: '03', title: '责任边界', desc: 'AZ 不承诺解封或赔偿；负责把配置同步、执行稳定与异常提醒做好。' },
]

const groupConfig: Record<string, { anchor: string; tone: string }> = {
  令牌: { anchor: 'faq-token', tone: 'cyan' },
  自动化: { anchor: 'faq-automation', tone: 'violet' },
  管理: { anchor: 'faq-management', tone: 'green' },
  接入: { anchor: 'faq-access', tone: 'blue' },
}
const tones = ['cyan', 'violet', 'green', 'blue']

const groupedFaq = computed(() => {
  const names = Array.from(new Set(faq.value.map((item) => item.group)))
  return names.map((name, index) => ({
    name,
    anchor: groupConfig[name]?.anchor ?? `faq-group-${index + 1}`,
    items: faq.value.filter((item) => item.group === name),
  }))
})

const faqToc = computed(() => [
  { no: '01', tone: 'blue', href: '#faq-rules', title: '规则与边界' },
  ...groupedFaq.value.map((group, index) => ({
    no: String(index + 2).padStart(2, '0'),
    tone: groupConfig[group.name]?.tone ?? tones[index % tones.length],
    href: `#${group.anchor}`,
    title: group.name,
  })),
])

const activeSection = ref('#faq-rules')
let tocTicking = false
const updateActiveSection = () => {
  const offset = 140
  let current = faqToc.value[0]?.href ?? '#faq-rules'
  for (const item of faqToc.value) {
    const el = document.querySelector(item.href)
    if (el && el.getBoundingClientRect().top <= offset) current = item.href
  }
  activeSection.value = current
}
const onFaqScroll = () => {
  if (tocTicking) return
  tocTicking = true
  requestAnimationFrame(() => {
    updateActiveSection()
    tocTicking = false
  })
}
onMounted(() => {
  updateActiveSection()
  window.addEventListener('scroll', onFaqScroll, { passive: true })
  window.addEventListener('resize', onFaqScroll)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onFaqScroll)
  window.removeEventListener('resize', onFaqScroll)
})
watch(() => faqToc.value.length, () => requestAnimationFrame(updateActiveSection))

const openIds = ref<string[]>([])

function toggle(id: string) {
  openIds.value = openIds.value.includes(id) ? openIds.value.filter((x) => x !== id) : [...openIds.value, id]
}

function reload() {
  void loadSite()
}
</script>

<style scoped>
.faq-toc {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 20px;
  width: calc(100% - 40px);
  max-width: 1200px;
  margin: 20px auto 0;
  border: 1px solid #dfe7f4;
  border-radius: 24px;
  background: #ffffff;
  padding: 16px 18px;
  box-shadow: 0 24px 60px -56px rgba(22, 50, 110, 0.5);
}
.faq-toc-head {
  flex: 0 0 auto;
  padding: 2px 10px 2px 4px;
}
.faq-toc-eyebrow {
  color: #2447d6;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
.faq-toc-list {
  display: grid;
  flex: 1 1 560px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.faq-toc-item { min-width: 0; }
.faq-toc-link {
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
.faq-toc-link.is-cyan { --toc-accent: #168fc4; --toc-soft: #e8f7fd; }
.faq-toc-link.is-violet { --toc-accent: #4f57d9; --toc-soft: #eeefff; }
.faq-toc-link.is-green { --toc-accent: #0d8d68; --toc-soft: #e8f8f1; }
.faq-toc-link:hover {
  border-color: color-mix(in srgb, var(--toc-accent) 35%, #ffffff);
  background: var(--toc-soft);
  transform: translateY(-1px);
  box-shadow: 0 14px 28px -24px color-mix(in srgb, var(--toc-accent) 70%, transparent);
}
.faq-toc-no {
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
.faq-toc-copy { display: flex; min-width: 0; flex: 1; flex-direction: column; gap: 3px; }
.faq-toc-title { color: #0b1b38; font-size: 14px; font-weight: 700; line-height: 1.3; }
.faq-toc-arrow {
  flex: none;
  color: color-mix(in srgb, var(--toc-accent) 70%, #ffffff);
  font-size: 14px;
  font-weight: 700;
  transition: transform 0.16s ease;
}
.faq-toc-link:hover .faq-toc-arrow { transform: translateY(2px); }
.faq-section { scroll-margin-top: 92px; }
.faq-groups { margin-top: 36px; }
.faq-group + .faq-group { margin-top: 36px; }

@media (min-width: 1200px) {
  .faq-page :deep(.wrap) {
    width: auto;
    max-width: none;
    margin-left: 232px;
    margin-right: 24px;
    padding-right: 24px;
    padding-left: 24px;
  }
  .faq-toc {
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
  .faq-toc-head {
    padding: 2px 4px 10px;
    margin-bottom: 10px;
    border-bottom: 1px solid #edf1f9;
  }
  .faq-toc-list {
    display: flex;
    flex: none;
    flex-direction: column;
    gap: 8px;
  }
  .faq-toc-link { align-items: center; gap: 10px; padding: 9px 10px; border-radius: 14px; }
  .faq-toc-link.is-active {
    border-color: color-mix(in srgb, var(--toc-accent) 40%, #ffffff);
    background: var(--toc-soft);
    box-shadow: 0 12px 26px -22px color-mix(in srgb, var(--toc-accent) 70%, transparent);
  }
  .faq-toc-no { width: 30px; height: 30px; border-radius: 10px; font-size: 12px; }
  .faq-toc-title { font-size: 13.5px; }
  .faq-toc-arrow { display: none; }
}

@media (max-width: 640px) {
  .faq-toc { width: calc(100% - 32px); margin-top: 16px; padding: 14px; border-radius: 20px; }
  .faq-toc-head { display: flex; align-items: baseline; gap: 10px; padding: 0 2px; }
  .faq-toc-list { flex-basis: 100%; grid-template-columns: minmax(0, 1fr); }
  .faq-section { scroll-margin-top: 76px; }
}
</style>
