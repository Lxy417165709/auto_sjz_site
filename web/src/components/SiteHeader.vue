<template>
  <header class="sticky top-0 z-40 border-b border-[#dfe6f3] bg-white/90 backdrop-blur-xl">
    <div class="wrap flex h-16 items-center justify-between gap-4">
      <BrandMark />

      <nav class="hidden items-center gap-0.5 lg:flex" aria-label="业务导航">
        <router-link
          v-for="item in nav"
          :key="item.href"
          :to="item.href"
          class="nav-link"
          active-class="nav-link-active"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <div class="hidden items-center gap-2 lg:flex">
        <router-link
          to="/tech"
          class="inline-flex items-center gap-1.5 rounded-full border border-[#d7e2f5] px-3.5 py-1.5 text-sm font-medium text-[#46597c] transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
          :class="isTech ? 'border-brand-300 bg-brand-50 text-brand-700' : ''"
        >
          <span>技术接入</span>
          <svg class="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </router-link>
        <a :href="managerLink" class="btn-primary" rel="noopener">
          {{ cta.label }}
          <svg class="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8h9M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>

      <button
        class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#cfd9eb] text-[#4c5d78] lg:hidden"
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

    <div v-if="open" id="mobile-nav" class="border-t border-[#dfe6f3] bg-white lg:hidden">
      <div class="wrap flex flex-col gap-1 py-4">
        <p class="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#95a2b8]">业务</p>
        <router-link
          v-for="item in nav"
          :key="item.href"
          :to="item.href"
          class="rounded-xl px-3 py-2.5 text-sm text-[#4c5d78] hover:bg-brand-50"
          active-class="bg-brand-50 text-brand-700"
        >
          {{ item.label }}
        </router-link>
        <router-link
          to="/tech"
          class="mt-2 flex items-center justify-between rounded-xl border border-[#d7e2f5] px-3 py-2.5 text-sm font-medium text-[#46597c]"
          active-class="border-brand-300 bg-brand-50 text-brand-700"
        >
          <span>技术接入</span>
          <span class="text-xs text-[#8490a5]">技术概览 / 部署方式</span>
        </router-link>
        <div class="mt-2 flex flex-col gap-2 border-t border-[#e7edf8] pt-3">
          <router-link :to="secondary.href" class="btn-dark w-full">{{ secondary.label }}</router-link>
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
  { label: '业务能力', href: '/features' },
  { label: '计费方案', href: '/pricing' },
  { label: '接入流程', href: '/start' },
  { label: '使用说明', href: '/guide' },
  { label: '管理台演示', href: '/console' },
  { label: '常见问题', href: '/faq' },
]

const nav = computed<NavItem[]>(() => siteState.data?.site.nav ?? fallbackNav)
const cta = computed<LinkItem>(() => siteState.data?.site.cta ?? { label: '登录 / 购买', href: '' })
const secondary = computed<LinkItem>(() => siteState.data?.site.secondaryCta ?? { label: '管理台演示', href: '/console' })
const managerLink = computed(() => managerEntry())
const isTech = computed(() => route.path === '/tech' || route.path === '/deploy')

watch(() => route.fullPath, () => { open.value = false })
void loadSite()
</script>