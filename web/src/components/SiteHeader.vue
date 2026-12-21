<template>
  <header class="site-topbar sticky top-0 z-40 border-b border-[#e5eaf2]">
    <div class="wrap relative flex h-16 items-center justify-between gap-4">
      <router-link to="/" class="brand-ad" aria-label="返回业务介绍">
        <BrandMark />
        <div class="hidden min-w-0 flex-col leading-tight sm:flex">
          <span class="brand-ad-title">三角洲自动化</span>
          <span class="brand-ad-slogan">用户至上 · 收益至上 · 交互至上</span>
        </div>
        <span class="brand-ad-pill hidden xl:inline-flex">AZ 中台官网</span>
      </router-link>

      <nav class="hidden items-center gap-0.5 lg:absolute lg:left-1/2 lg:top-1/2 lg:flex lg:-translate-x-1/2 lg:-translate-y-1/2" aria-label="业务导航">
        <router-link
          v-for="item in nav"
          :key="item.href"
          :to="item.href"
          class="nav-link"
          :class="{ 'nav-link-active': isActive(item.href) }"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <div class="ml-auto flex items-center gap-2 lg:ml-0">
        <router-link :to="secondary.href" class="demo-cta hidden sm:inline-flex" aria-label="打开中台演示">
          <span class="demo-cta-icon" aria-hidden="true">
            <svg viewBox="0 0 12 12" fill="none"><path d="M4.1 2.7 9 6l-4.9 3.3V2.7Z" fill="currentColor" /></svg>
          </span>
          <span>{{ secondary.label }}</span>
          <svg class="demo-cta-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3.5 8h9M8.8 4.2 12.6 8l-3.8 3.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </router-link>

        <button
          class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d8e2f0] bg-white/70 text-[#4b5563] transition hover:border-brand-300 hover:text-brand-700 lg:hidden"
          :aria-expanded="open"
          aria-controls="mobile-nav"
          aria-label="打开菜单"
          @click="open = !open"
        >
          <svg v-if="!open" class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
          <svg v-else class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="open" id="mobile-nav" class="border-t border-[#e5eaf2] bg-white/95 backdrop-blur-xl lg:hidden">
      <div class="wrap flex flex-col gap-1 py-4">
        <p class="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#95a2b8]">业务</p>
        <router-link
          v-for="item in nav"
          :key="item.href"
          :to="item.href"
          class="rounded-xl px-3 py-2.5 text-sm text-[#4c5d78] hover:bg-[#eef5ff]"
          :class="{ 'bg-[#eaf3ff] font-medium text-brand-700': isActive(item.href) }"
        >
          {{ item.label }}
        </router-link>
        <router-link
          to="/tech"
          class="mt-2 flex items-center justify-between rounded-xl border border-[#d7e2f5] px-3 py-2.5 text-sm font-medium text-[#46597c]"
          active-class="border-brand-300 bg-[#eaf3ff] text-brand-700"
        >
          <span>技术接入</span>
          <span class="text-xs text-[#8490a5]">技术概览 / 部署方式</span>
        </router-link>
        <div class="mt-2 flex flex-col gap-2 border-t border-[#e7edf8] pt-3">
          <router-link :to="secondary.href" class="demo-cta justify-center">
            <span class="demo-cta-icon" aria-hidden="true">
              <svg viewBox="0 0 12 12" fill="none"><path d="M4.1 2.7 9 6l-4.9 3.3V2.7Z" fill="currentColor" /></svg>
            </span>
            <span>{{ secondary.label }}</span>
            <svg class="demo-cta-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3.5 8h9M8.8 4.2 12.6 8l-3.8 3.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </router-link>
          <a :href="managerLink" class="btn-primary w-full" rel="noopener">{{ cta.label }}</a>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import BrandMark from './BrandMark.vue'
import { loadSite, managerEntry, siteState } from '@/lib/site'
import type { NavItem, LinkItem } from '@/lib/types'

const route = useRoute()
const open = ref(false)

const fallbackNav: NavItem[] = [
  { label: '业务介绍', href: '/' },
  { label: '开始使用', href: '/guide' },
  { label: '常见问题', href: '/faq' },
]

const nav = computed<NavItem[]>(() => siteState.data?.site.nav ?? fallbackNav)
const cta = computed<LinkItem>(() => siteState.data?.site.cta ?? { label: '登录管理台', href: '' })
const secondary = computed<LinkItem>(() => siteState.data?.site.secondaryCta ?? { label: '中台演示', href: '/console' })
const managerLink = computed(() => managerEntry())

// 首页 tab 需要精确匹配，避免访问其他页面时也高亮「业务介绍」
function isActive(href: string): boolean {
  return route.path === href.split('#')[0] && (href.includes('#') ? route.hash === '#' + href.split('#')[1] : true)
}

watch(() => route.fullPath, () => { open.value = false })
void loadSite()
</script>

<style scoped>
.site-topbar {
  background-color: rgba(255, 255, 255, 0.86);
  background-image:
    radial-gradient(640px 160px at 0% 0%, rgba(99, 102, 241, 0.12), transparent 66%),
    linear-gradient(rgba(15, 23, 42, 0.018) 1px, transparent 1px),
    linear-gradient(90deg, rgba(15, 23, 42, 0.018) 1px, transparent 1px);
  background-size: auto, 24px 24px, 24px 24px;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.75) inset, 0 8px 24px -22px rgba(30, 64, 175, 0.3);
  backdrop-filter: blur(18px);
}
.site-topbar::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.42) 50%, transparent 65%);
  transform: translateX(-100%);
  animation: topbar-sheen 14s ease-in-out infinite;
}
.brand-ad {
  display: inline-flex;
  text-decoration: none;
  align-items: center;
  gap: 9px;
  min-width: 0;
  padding: 3px 11px 3px 5px;
  border: 1px solid rgba(56, 121, 255, 0.2);
  border-radius: 12px;
  background: linear-gradient(90deg, rgba(56, 121, 255, 0.11), rgba(26, 168, 138, 0.06));
}
.brand-ad :deep(svg) {
  height: 36px;
  width: 36px;
}
.brand-ad-title {
  background: linear-gradient(92deg, #143a86 10%, #2f6bff 72%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.01em;
}
.brand-ad-slogan {
  margin-top: 2px;
  color: #65748b;
  font-size: 10px;
  line-height: 1.2;
}
.brand-ad-pill {
  align-items: center;
  height: 22px;
  padding: 0 8px;
  border: 1px solid rgba(56, 121, 255, 0.26);
  border-radius: 999px;
  background: rgba(56, 121, 255, 0.1);
  color: #1d5fd8;
  font-size: 10px;
  font-weight: 600;
  white-space: nowrap;
}
.demo-cta {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 38px;
  padding: 0 15px 0 12px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 999px;
  background: linear-gradient(103deg, #1d5fd8 0%, #2f6bff 42%, #3b8cff 72%, #1aa88a 132%);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.01em;
  white-space: nowrap;
  box-shadow: 0 9px 22px -12px rgba(47, 107, 255, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.26);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}
.demo-cta::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 28%, rgba(255, 255, 255, 0.26) 48%, transparent 68%);
  transform: translateX(-110%);
  transition: transform 0.55s ease;
}
.demo-cta:hover {
  transform: translateY(-1px);
  filter: saturate(1.08) brightness(1.03);
  box-shadow: 0 13px 26px -12px rgba(47, 107, 255, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.3);
}
.demo-cta:hover::before { transform: translateX(110%); }
.demo-cta:focus-visible {
  outline: 2px solid #79bbff;
  outline-offset: 2px;
}
.demo-cta-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);
}
.demo-cta-icon svg { width: 10px; height: 10px; margin-left: 1px; }
.demo-cta-arrow {
  width: 14px;
  height: 14px;
  opacity: 0.86;
  transition: transform 0.2s ease;
}
.demo-cta:hover .demo-cta-arrow { transform: translateX(2px); }
@media (max-width: 420px) {
  .brand-ad { padding-right: 5px; }
}

@keyframes topbar-sheen {
  0%, 62% { transform: translateX(-100%); }
  82%, 100% { transform: translateX(100%); }
}
@media (prefers-reduced-motion: reduce) {
  .site-topbar::after { animation: none; display: none; }
}
</style>
