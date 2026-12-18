<template>
  <div>
    <PageHero
      eyebrow="整体接入流程"
      title="三步接入，让脚本自动跑起来"
      desc="从设备环境准备，到接入管理中台，再到脚本自动运行——先看整体三步流程，具体操作放在下方中台接入详细图解中。"
    >
      <div class="flex flex-wrap gap-2">
        <span class="tag">3 步总览</span>
        <span class="tag">环境配置</span>
        <span class="tag">中台接入</span>
        <span class="tag">脚本运行</span>
        <span class="tag">配置自动同步</span>
      </div>
    </PageHero>

    <div class="wrap py-12 sm:py-14">
      <BigFlow />
      <div class="mt-12 sm:mt-16">
        <OnboardingFlow />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import BigFlow from '@/components/BigFlow.vue'
import PageHero from '@/components/PageHero.vue'
import OnboardingFlow from '@/components/OnboardingFlow.vue'
</script>
