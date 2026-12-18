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
  </div>
</template>

<script setup lang="ts">
import PageHero from '@/components/PageHero.vue'
import OnboardingFlow from '@/components/OnboardingFlow.vue'
</script>
