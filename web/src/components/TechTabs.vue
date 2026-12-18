<template>
  <nav class="inline-flex rounded-full border border-[#d7e2f5] bg-white p-1 shadow-[0_10px_30px_-24px_rgba(36,71,214,0.45)]" aria-label="技术接入导航">
    <router-link
      to="/tech"
      class="rounded-full px-4 py-2 text-sm font-medium text-[#55647c] transition hover:text-brand-700"
      active-class="bg-brand-600 text-white hover:text-white"
    >
      技术概览
    </router-link>
    <router-link
      to="/deploy"
      class="rounded-full px-4 py-2 text-sm font-medium text-[#55647c] transition hover:text-brand-700"
      active-class="bg-brand-600 text-white hover:text-white"
    >
      部署方式
    </router-link>
  </nav>
</template>