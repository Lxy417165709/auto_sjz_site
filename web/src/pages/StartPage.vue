<template>
  <div>
    <PageHero
      eyebrow="设备接入流程"
      title="扫码接入中台，六步跑起来"
      desc="网页端生成二维码 → 设备端扫码提交 → 网页端审核放行 → 配置账号与业务模块 → 为账号授权令牌 → 设备自动同步并运行。下面用图解把网页端与设备端的配合讲清楚。"
    >
      <div class="flex flex-wrap gap-2">
        <span class="tag">6 步接入</span>
        <span class="tag">扫码接入</span>
        <span class="tag">网页端放行</span>
        <span class="tag">配置自动同步</span>
        <span class="tag">令牌授权</span>
      </div>
    </PageHero>

    <div class="wrap py-12 sm:py-14">
      <OnboardingFlow />
    </div>

    <div class="wrap">
      <section class="border-t border-slate-200 py-12 sm:py-14">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="eyebrow">容易卡住的地方</p>
            <h2 class="mt-2 text-xl font-semibold tracking-tight text-slate-900">提前确认三件事，接入更顺</h2>
          </div>
          <router-link to="/docs#business-quickstart" class="text-sm font-medium text-brand-600 hover:text-brand-700">看图文使用文档 →</router-link>
        </div>
        <div class="mt-6 grid gap-4 md:grid-cols-3">
          <article v-for="item in notes" :key="item.no" class="note-card">
            <span class="note-no">{{ item.no }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </section>

      <section class="border-t border-slate-200 py-12 sm:py-14">
        <div class="prep-strip">
          <div>
            <p class="eyebrow">开始前</p>
            <h2 class="mt-2 text-lg font-semibold tracking-tight text-slate-900">准备这四项，流程会快很多</h2>
          </div>
          <div class="prep-items">
            <span v-for="item in prep" :key="item" class="prep-item">{{ item }}</span>
          </div>
        </div>
        <p class="mt-4 text-[12px] leading-6 text-slate-400">
          流程为通用说明，管理台菜单名称以实际版本为准；设备侧需要先完成运行准备，详见使用文档。
        </p>
      </section>

      <CtaBand
        title="先接通一台，再批量铺开"
        desc="把设备台数、每台账号数和要跑的模块发给我们，我们按这个流程给出接入顺序、令牌数量和配置建议。"
        primary-label="接入咨询"
        primary-to="/contact"
        secondary-label="查看使用文档"
        secondary-to="/docs"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import CtaBand from '@/components/CtaBand.vue'
import PageHero from '@/components/PageHero.vue'
import OnboardingFlow from '@/components/OnboardingFlow.vue'

const notes = [
  {
    no: 'A',
    title: '首次先设接入密码',
    desc: '管理台第一次生成二维码前，需要先设置 6 位接入密码。二维码包含接入信息，请不要公开转发。',
  },
  {
    no: 'B',
    title: '放行后不用重新扫码',
    desc: '设备提交申请后会持续等待审核；网页端放行后设备自动继续接入。开启平台审核时，还需平台终审。',
  },
  {
    no: 'C',
    title: '账号需要授权令牌',
    desc: '账号与模块配置完成后，还需要给账号授权令牌；令牌到期只停执行，保留账号与配置，续期后恢复。',
  },
]

const prep = ['设备台数与分布', '每台账号数量', '6 位接入密码', '可用授权令牌']
</script>

<style scoped>
.note-card {
  position: relative;
  overflow: hidden;
  border: 1px solid #e7e5e2;
  border-radius: 16px;
  background: #fff;
  padding: 22px 22px 20px;
}
.note-no {
  display: inline-flex;
  width: 28px;
  height: 28px;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: #07152e;
  color: #fff;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-weight: 700;
}
.note-card h3 {
  margin-top: 14px;
  color: #07152e;
  font-size: 15px;
  font-weight: 650;
  letter-spacing: -0.01em;
}
.note-card p {
  margin-top: 8px;
  color: #5f6c82;
  font-size: 13px;
  line-height: 1.75;
}
.prep-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  border: 1px solid #dfe6f3;
  border-radius: 18px;
  background: #f7f9fe;
  padding: 20px 22px;
}
.prep-items {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.prep-item {
  border: 1px solid #d5e1f4;
  border-radius: 999px;
  background: #fff;
  padding: 7px 12px;
  color: #52617a;
  font-size: 12px;
  font-weight: 500;
}
.prep-item::before {
  content: '✓';
  margin-right: 5px;
  color: #18a88f;
  font-weight: 700;
}
</style>