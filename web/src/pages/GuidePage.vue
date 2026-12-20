<template>
  <div>
    <PageHero
      eyebrow="脚本使用说明"
      title="按系统和型号，照着步骤跑起来"
      desc="顶部是整条使用流程的大图，下方按小米、华为以及具体型号拆开说明。找到自己的手机型号照着做即可，没有列出的型号使用同系统的默认步骤。"
    >
      <div class="flex flex-wrap gap-2">
        <span class="tag">整体大流程</span>
        <span class="tag">运行流程</span>
        <span class="tag">小米 · 分型号</span>
        <span class="tag">华为 · 分型号</span>
        <span class="tag">其他机型默认</span>
      </div>
    </PageHero>

    <div class="guide-wrap">
      <section id="guide-flow" class="guide-section">
        <BigFlow detail-link="/start#middle-platform-flow" />
      </section>

      <section id="run-flow" class="guide-section">
        <RunFlowDiagram />
      </section>

      <section id="model-guide" class="guide-section">
        <ScriptGuide />
      </section>

      <CtaBand
        eyebrow="下一步"
        title="环境准备好后，接着把设备接入中台"
        desc="扫码接入、网页端放行、添加账号与模块、授权令牌；完整步骤在「接入流程」里。"
        primary-label="查看接入流程"
        primary-to="/start"
        secondary-label="查看常见问题"
        secondary-to="/faq"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import PageHero from '@/components/PageHero.vue'
import BigFlow from '@/components/BigFlow.vue'
import RunFlowDiagram from '@/components/RunFlowDiagram.vue'
import ScriptGuide from '@/components/ScriptGuide.vue'
import CtaBand from '@/components/CtaBand.vue'
</script>

<style scoped>
.guide-wrap {
  width: 100%;
  max-width: 1480px;
  margin: 0 auto;
  padding: 40px 24px 56px;
}
.guide-section {
  scroll-margin-top: 92px;
}
.guide-section + .guide-section {
  margin-top: 24px;
}
@media (max-width: 640px) {
  .guide-wrap {
    padding: 22px 16px 44px;
  }
  .guide-section {
    scroll-margin-top: 76px;
  }
}
</style>