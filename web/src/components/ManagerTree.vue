<template>
  <section class="mt-2 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-8">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <span class="eyebrow">系统组成</span>
      <div class="flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
        <span class="inline-flex items-center gap-1.5"><span class="h-px w-4 bg-slate-300"></span>管理关系</span>
        <span class="inline-flex items-center gap-1.5"><span class="h-px w-4 border-t border-dashed border-slate-300"></span>支撑能力</span>
      </div>
    </div>

    <div class="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-2.5 text-[12px] text-slate-600">
      <span class="tag">支撑能力</span>
      <span><span class="font-medium text-slate-900">授权与计费</span>按账号实例开通授权</span>
      <span class="text-slate-300">·</span>
      <span><span class="font-medium text-slate-900">行情与目录</span>提供物品与价格参考</span>
      <span class="text-slate-300">·</span>
      <span><span class="font-medium text-slate-900">监控与告警</span>状态汇总与异常提醒</span>
    </div>

    <div class="mt-6 flex justify-center">
      <div class="w-full max-w-md rounded-2xl bg-ink-900 px-5 py-4 text-white">
        <div class="flex items-start justify-between gap-3">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-400">统一管理</p>
            <h3 class="mt-1 text-sm font-semibold">AZ 管理台</h3>
          </div>
          <span class="rounded-full border border-white/15 px-2 py-0.5 text-[10px] text-slate-300">配置中心</span>
        </div>
        <p class="mt-2 text-[12px] leading-5 text-slate-400">设备、账号与业务配置统一维护，变更按分组自动同步。</p>
      </div>
    </div>

    <div class="mx-auto hidden h-6 w-px bg-slate-300 sm:block"></div>

    <div class="ml-4 mt-4 grid gap-3 border-l border-slate-200 pl-4 sm:ml-0 sm:mt-0 sm:grid-cols-2 sm:gap-0 sm:border-0 sm:pl-0">
      <div v-for="(node, i) in nodes" :key="node.code" class="relative sm:px-3 sm:pt-8">
        <span class="hidden h-8 w-px bg-slate-300 sm:absolute sm:left-1/2 sm:top-0 sm:block"></span>
        <span
          class="hidden h-px bg-slate-300 sm:absolute sm:top-0 sm:block"
          :class="i === 0 ? 'sm:left-1/2 sm:right-0' : 'sm:left-0 sm:right-1/2'"
        ></span>

        <div class="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="text-[11px] font-semibold text-brand-600">区域节点 {{ node.code }}</p>
              <h3 class="mt-0.5 text-sm font-semibold text-slate-900">按规模扩展节点</h3>
            </div>
            <span class="tag">独立扩展</span>
          </div>
          <p class="mt-2 text-[12px] leading-5 text-slate-500">{{ node.group }}</p>

          <div class="mt-3 flex flex-wrap gap-1.5">
            <span
              v-for="device in node.devices"
              :key="device"
              class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-600"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-accent-500"></span>{{ device }}
            </span>
            <span class="inline-flex items-center rounded-lg border border-dashed border-slate-200 px-2 py-1 text-[11px] text-slate-400">按需扩展</span>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-100 pt-4 text-[12px] text-slate-500">
      <span class="font-medium text-slate-700">设备接入路径</span>
      <span>设备启动</span>
      <span class="text-slate-300">→</span>
      <span>自动接入</span>
      <span class="text-slate-300">→</span>
      <span>同步配置与授权</span>
      <span class="text-slate-300">→</span>
      <span>执行业务并上报状态</span>
    </div>
  </section>
</template>

<script setup lang="ts">
const nodes = [
  {
    code: 'A',
    group: '门店或批次 A 的设备与账号，可独立扩展。',
    devices: ['设备 01', '设备 02', '设备 03'],
  },
  {
    code: 'B',
    group: '门店或批次 B 的设备与账号，按规模继续拆分。',
    devices: ['设备 04', '设备 05', '设备 06'],
  },
]
</script>