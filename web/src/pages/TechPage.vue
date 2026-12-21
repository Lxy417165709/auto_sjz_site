<template>
  <div>
    <PageHero
      eyebrow="技术接入"
      title="部署、数据与令牌，边界一目了然"
      desc="面向技术评估与部署负责人：这里只说明部署形态、系统组成、令牌边界与监控能力，方便判断是否能接入，不展开内部实现细节。"
    >
      <div class="mb-5">
        <TechTabs />
      </div>
      <div class="flex flex-wrap gap-2">
        <span class="tag">独立部署</span>
        <span class="tag">多节点扩展</span>
        <span class="tag">数据自持</span>
        <span class="tag">离线可用</span>
      </div>
    </PageHero>

    <div class="wrap">
      <section class="py-14 sm:py-16">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="eyebrow">系统组成</p>
            <h2 class="h2 mt-2">一套管理台，按规模扩展节点</h2>
          </div>
          <router-link to="/deploy" class="text-sm font-medium text-brand-600 hover:text-brand-700">看部署方式 →</router-link>
        </div>
        <p class="lead mt-4 max-w-3xl">
          管理台统一维护设备、账号与业务配置；设备规模扩大时按区域或批次拆分节点。设备接入后自动同步配置与令牌，并持续上报运行状态。
        </p>
        <ManagerTree class="mt-6" />
      </section>

      <section class="grid gap-4 lg:grid-cols-3">
        <article v-for="item in boundaries" :key="item.title" class="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
          <span class="tag">{{ item.tag }}</span>
          <h3 class="mt-3 text-[15px] font-semibold text-slate-900">{{ item.title }}</h3>
          <p class="mt-2 text-[13px] leading-6 text-slate-500">{{ item.desc }}</p>
        </article>
      </section>

      <section class="mt-4 grid gap-4 py-14 sm:py-16 lg:grid-cols-[1fr_1fr]">
        <div class="rounded-3xl border border-slate-200 p-7">
          <p class="eyebrow">令牌边界</p>
          <h2 class="mt-2 text-xl font-semibold text-slate-900">按账号生效，离线同样遵守到期时间</h2>
          <ol class="mt-5 space-y-4">
            <li v-for="(step, i) in authFlow" :key="step.title" class="flex gap-3">
              <span class="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand-50 font-mono text-[11px] text-brand-600">{{ i + 1 }}</span>
              <div>
                <p class="text-sm font-medium text-slate-900">{{ step.title }}</p>
                <p class="mt-1 text-[13px] leading-6 text-slate-500">{{ step.desc }}</p>
              </div>
            </li>
          </ol>
        </div>

        <div class="rounded-3xl border border-slate-200 bg-ink-900 p-7 text-slate-200">
          <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-400">监控能力</p>
          <h2 class="mt-2 text-xl font-semibold text-white">服务与业务状态集中可见</h2>
          <ul class="mt-5 space-y-3 text-sm">
            <li v-for="item in observability" :key="item.title" class="border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
              <p class="font-medium text-white">{{ item.title }}</p>
              <p class="mt-1 text-[12px] leading-5 text-slate-400">{{ item.desc }}</p>
            </li>
          </ul>
        </div>
      </section>

      <section class="rounded-3xl border border-[#e7e5e2] bg-[#f7f6f3] p-7 sm:p-9">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="eyebrow">下一步</p>
            <h2 class="mt-2 text-xl font-semibold text-slate-900">了解部署方式，或直接沟通接入方案</h2>
            <p class="mt-2 max-w-2xl text-[13px] leading-6 text-slate-500">
              部署由我方协助开通；如果已有服务器规划、网络限制或规模目标，可以直接发给我们评估。
            </p>
          </div>
          <div class="flex flex-wrap gap-3">
            <router-link to="/deploy" class="btn-primary">部署方式</router-link>
            <router-link to="/contact" class="btn-secondary">联系技术同学</router-link>
          </div>
        </div>
      </section>

      <CtaBand
        title="要私有化部署或接口对接，直接聊"
        desc="把设备规模、网络形态和部署要求发给我们，技术同学直接对接。"
        primary-label="联系技术支持"
        primary-to="/contact"
        secondary-label="打开中台演示"
        secondary-to="/console"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import PageHero from '@/components/PageHero.vue'
import TechTabs from '@/components/TechTabs.vue'
import ManagerTree from '@/components/ManagerTree.vue'
import CtaBand from '@/components/CtaBand.vue'

const boundaries = [
  {
    tag: '配置边界',
    title: '管理台是唯一配置来源',
    desc: '设备、账号与业务规则都在管理台维护；设备离线期间保持最近一次同步配置，恢复后自动对齐，避免多点修改导致状态漂移。',
  },
  {
    tag: '令牌边界',
    title: '令牌跟着账号走',
    desc: '每份令牌绑定账号实例并有明确到期时间；到期只停业务执行，不删除账号、不改动配置，令牌续期后即可恢复。',
  },
  {
    tag: '数据边界',
    title: '数据留在自己的部署环境',
    desc: '支持独立部署，账号、设备与业务数据保存在你的环境中，不依赖公共云服务；可按规模拆分节点扩展。',
  },
]

const authFlow = [
  { title: '按账号绑定令牌', desc: '令牌按账号实例开通，设备作为执行载体，开通后绑定到具体账号。' },
  { title: '配置与令牌随设备同步', desc: '设备接入后自动获取该账号对应的配置与令牌信息，不需要逐台配置。' },
  { title: '离线仍按到期时间执行', desc: '到期时间在开通时确定，设备在线、离线或关机都按同一时间点生效。' },
  { title: '到期只停执行', desc: '账号与业务配置保留；令牌续期后恢复执行，无需重建环境或重新登录。' },
]

const observability = [
  { title: '业务状态', desc: '设备在线/离线、账号状态、执行结果与仓库占用集中展示。' },
  { title: '异常通知', desc: '执行异常、账号异常与令牌临期按配置渠道提醒，便于及时处理。' },
  { title: '服务运行监控', desc: '管理台运行状态、请求量与响应耗时可视化，支持接入告警。' },
]
</script>