<template>
  <div>
    <PageHero
      eyebrow="部署方式"
      title="独立部署，按规模扩展"
      desc="支持单机起步，并可在设备规模扩大后按节点扩展。管理台、设备与数据均部署在您的环境中，具体部署与上线由我方协助完成。"
    >
      <div class="mb-5">
        <TechTabs />
      </div>
      <div class="flex flex-wrap gap-2">
        <span class="tag">单机起步</span>
        <span class="tag">多节点扩展</span>
        <span class="tag">数据自持</span>
        <span class="tag">协助开通</span>
      </div>
    </PageHero>

    <div class="wrap">
      <section class="py-14 sm:py-16">
        <p class="eyebrow">接入步骤</p>
        <h2 class="h2 mt-2">四步完成一次上线</h2>
        <div class="mt-8 grid gap-4 sm:grid-cols-2">
          <article v-for="(step, index) in steps" :key="step.title" class="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:pl-20">
            <span class="absolute left-6 top-6 hidden h-9 w-9 items-center justify-center rounded-full bg-ink-900 font-mono text-[12px] text-white sm:flex">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <h3 class="text-sm font-semibold text-slate-900">{{ step.title }}</h3>
            <p class="mt-2 text-[13px] leading-6 text-slate-500">{{ step.desc }}</p>
          </article>
        </div>
      </section>

      <section class="grid gap-4 lg:grid-cols-3">
        <div v-for="mode in modes" :key="mode.title" class="rounded-2xl border border-slate-200 bg-white p-6">
          <span class="tag">{{ mode.badge }}</span>
          <h3 class="mt-3 text-sm font-semibold text-slate-900">{{ mode.title }}</h3>
          <p class="mt-2 text-[13px] leading-6 text-slate-500">{{ mode.desc }}</p>
        </div>
      </section>

      <section class="mt-10 grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div class="rounded-3xl border border-[#e7e5e2] bg-[#f7f6f3] p-7">
          <p class="eyebrow">上线前确认</p>
          <h2 class="mt-2 text-xl font-semibold text-slate-900">准备四件事，上线更顺</h2>
          <ul class="mt-5 space-y-4">
            <li v-for="item in checks" :key="item.title" class="flex gap-3">
              <span class="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-accent-500/10 text-accent-600">
                <svg class="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2 6.5l2.5 2.5 5.5-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              <div>
                <p class="text-sm font-medium text-slate-900">{{ item.title }}</p>
                <p class="mt-1 text-[13px] leading-6 text-slate-500">{{ item.desc }}</p>
              </div>
            </li>
          </ul>
        </div>

        <div class="rounded-3xl border border-slate-200 bg-ink-900 p-7 text-slate-300 sm:p-9">
          <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-400">上线后确认</p>
          <h2 class="mt-2 text-xl font-semibold text-white">设备连不上，先看这三处</h2>
          <div class="mt-5 space-y-4">
            <div v-for="check in troubleshooting" :key="check.title">
              <p class="text-sm font-medium text-white">{{ check.title }}</p>
              <p class="mt-1 text-[13px] leading-6 text-slate-400">{{ check.desc }}</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="获取具体部署方案"
        desc="请提供设备规模、网络环境与上线时间，我们将协助制定部署顺序与接入计划。"
        primary-label="联系技术支持"
        primary-to="/contact"
        secondary-label="返回技术概览"
        secondary-to="/tech"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import PageHero from '@/components/PageHero.vue'
import TechTabs from '@/components/TechTabs.vue'
import CtaBand from '@/components/CtaBand.vue'

const steps = [
  { title: '确认环境', desc: '确认设备数量与分布、设备到管理台的网络，以及账号和令牌数量。' },
  { title: '部署管理台', desc: '协助部署管理台与基础服务，开通登录地址并交付管理员账号。' },
  { title: '接入设备', desc: '设备填写接入地址并启动，接入审核通过后自动同步配置与令牌。' },
  { title: '验证运行', desc: '确认设备在线、业务模块正常执行、状态可查看，随后按分组批量接入。' },
]

const modes = [
  { badge: '起步', title: '单机部署', desc: '管理台与基础服务部署在一台机器，适合试点和小规模设备。' },
  { badge: '扩展', title: '多节点拆分', desc: '设备规模扩大后按门店、批次或区域拆分节点，配置仍在管理台统一维护。' },
  { badge: '自持', title: '独立数据环境', desc: '账号、设备与业务数据保存在自己的部署环境中，支持私有化部署。' },
]

const checks = [
  { title: '设备数量与分布', desc: '准备设备台数、每台账号数和分组方式，便于规划令牌与节点。' },
  { title: '网络连通', desc: '确认设备所在网络可以访问管理台接入地址。' },
  { title: '配置负责人', desc: '明确谁负责在管理台维护设备、账号与业务规则。' },
  { title: '告警接收人', desc: '提前确定在线异常、执行异常和令牌临期通知的接收人。' },
]

const troubleshooting = [
  { title: '设备是否在线', desc: '检查设备网络是否可达接入地址，设备是否完成接入审核。' },
  { title: '账号与令牌状态', desc: '确认账号已启用、令牌未到期，并且所属分组配置正确。' },
  { title: '同步是否成功', desc: '确认设备已同步最新配置；离线设备恢复连接后会自动对齐。' },
]
</script>