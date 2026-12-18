<template>
  <router-link to="/" class="inline-flex items-center gap-2.5" aria-label="AZ 首页">
    <svg class="h-9 w-9 flex-none" viewBox="0 0 64 64" role="img" aria-label="AZ" aria-hidden="true">
      <defs>
        <linearGradient :id="`${uid}-bg`" x1="8" y1="5" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#123a8a" />
          <stop offset=".46" stop-color="#0a2152" />
          <stop offset="1" stop-color="#040d20" />
        </linearGradient>
        <radialGradient :id="`${uid}-glow`" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(14 8) rotate(48) scale(48)">
          <stop offset="0" stop-color="#58c7ff" stop-opacity=".45" />
          <stop offset=".52" stop-color="#3478ff" stop-opacity=".12" />
          <stop offset="1" stop-color="#3478ff" stop-opacity="0" />
        </radialGradient>
        <linearGradient :id="`${uid}-beam`" x1="8" y1="56" x2="56" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#1e5cff" stop-opacity="0" />
          <stop offset=".45" stop-color="#49a9ff" stop-opacity=".22" />
          <stop offset="1" stop-color="#b6f0ff" stop-opacity=".52" />
        </linearGradient>
        <linearGradient :id="`${uid}-rim`" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#d9f5ff" stop-opacity=".85" />
          <stop offset=".32" stop-color="#7bb4ff" stop-opacity=".34" />
          <stop offset=".68" stop-color="#3d6ee0" stop-opacity=".18" />
          <stop offset="1" stop-color="#173b87" stop-opacity=".28" />
        </linearGradient>
        <linearGradient :id="`${uid}-ink`" x1="17" y1="18" x2="37" y2="47" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset=".7" stop-color="#e3f3ff" />
          <stop offset="1" stop-color="#afd8ff" />
        </linearGradient>
        <linearGradient :id="`${uid}-zink`" x1="38" y1="18" x2="53" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#7fd6ff" />
          <stop offset="1" stop-color="#eafaff" />
        </linearGradient>
        <filter :id="`${uid}-shadow`" x="-25%" y="-25%" width="160%" height="170%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1" flood-color="#010713" flood-opacity=".62" />
        </filter>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="17" :fill="`url(#${uid}-bg)`" />
      <rect x="2" y="2" width="60" height="60" rx="17" :fill="`url(#${uid}-glow)`" />
      <path d="M4 51 L49 4 H60 L4 62 Z" :fill="`url(#${uid}-beam)`" opacity=".7" />
      <path d="M4 36 L35 4 H38 L4 40 Z" fill="#d9f6ff" opacity=".07" />
      <rect x="3" y="3" width="58" height="58" rx="16" fill="none" :stroke="`url(#${uid}-rim)`" stroke-width="1.5" />
      <g :filter="`url(#${uid}-shadow)`" transform="translate(32 32) skewX(-6) scale(.92) translate(-32 -32)">
        <path d="M9.8 46 L20.6 18.8 H26.4 L37.2 46 H30.8 L29.1 41 H17.9 L16.2 46 Z M19.5 35.6 H27.5 L23.5 25.4 Z" :fill="`url(#${uid}-ink)`" fill-rule="evenodd" />
        <path d="M38.2 18.8 H52.8 V23.1 L42.4 41.4 H53 V46 H37.5 V41.4 L48 23.1 H38.2 Z" :fill="`url(#${uid}-zink)`" />
      </g>
      <path d="M12.5 13.5 L18.8 9.9" stroke="#ffffff" stroke-opacity=".45" stroke-width="1.2" stroke-linecap="round" />
    </svg>
    <span class="text-[18px] font-bold tracking-[-0.04em]" :class="light ? 'text-white' : 'text-[#07152e]'">AZ</span>
  </router-link>
</template>

<script setup lang="ts">
import { useId } from 'vue'

const uid = useId()

withDefaults(defineProps<{ light?: boolean }>(), { light: false })
</script>