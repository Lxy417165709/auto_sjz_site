<template>
  <section class="subflow-strip" :class="`is-${tone}`">
    <div class="subflow-head">
      <div>
        <p class="subflow-eyebrow">子流程 {{ no }} · {{ name }}</p>
        <h2 class="subflow-title">{{ title }}</h2>
        <p class="subflow-desc">{{ desc }}</p>
      </div>
      <span class="subflow-badge">3 个步骤</span>
    </div>
    <ol class="subflow-steps">
      <li v-for="(step, index) in steps" :key="step" class="subflow-step">
        <span class="step-no">{{ String(index + 1).padStart(2, '0') }}</span>
        <span class="step-label">{{ step }}</span>
        <span v-if="index < steps.length - 1" class="step-arrow" aria-hidden="true">→</span>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  no: string
  name: string
  title: string
  desc: string
  steps: string[]
  tone: 'env' | 'run'
}>()
</script>

<style scoped>
.subflow-strip {
  --sf-accent: #168fc4;
  --sf-soft: #eef9fe;
  --sf-border: #d4eaf5;
  overflow: hidden;
  border: 1px solid #dfe7f4;
  border-radius: 24px;
  background:
    radial-gradient(600px 220px at 100% 0%, color-mix(in srgb, var(--sf-accent) 10%, transparent), transparent 65%),
    #ffffff;
  padding: 24px;
  box-shadow: 0 26px 70px -60px rgba(22, 50, 110, 0.5);
}
.subflow-strip.is-run {
  --sf-accent: #0d8d68;
  --sf-soft: #eaf9f3;
  --sf-border: #cfeade;
}
.subflow-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
}
.subflow-eyebrow {
  color: var(--sf-accent);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.subflow-title {
  margin-top: 8px;
  color: #07152e;
  font-size: 24px;
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.2;
}
.subflow-desc {
  margin-top: 8px;
  max-width: 620px;
  color: #5f6c82;
  font-size: 13px;
  line-height: 1.75;
}
.subflow-badge {
  flex: none;
  border: 1px solid var(--sf-border);
  border-radius: 999px;
  background: var(--sf-soft);
  color: var(--sf-accent);
  padding: 6px 12px;
  font-size: 11px;
  font-weight: 650;
}
.subflow-steps {
  display: flex;
  align-items: stretch;
  gap: 0;
  margin-top: 20px;
}
.subflow-step {
  display: flex;
  min-width: 0;
  flex: 1;
  align-items: center;
  gap: 10px;
  border: 1px solid #e1e8f4;
  border-radius: 14px;
  background: #fbfcff;
  padding: 12px 14px;
}
.subflow-strip.is-run .subflow-step {
  border-color: #d9ebe3;
  background: #fbfefc;
}
.step-no {
  display: inline-flex;
  width: 26px;
  height: 26px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--sf-soft);
  color: var(--sf-accent);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 9.5px;
  font-weight: 700;
}
.step-label {
  color: #173154;
  font-size: 13px;
  font-weight: 650;
}
.step-arrow {
  margin-left: auto;
  color: #a4b4cc;
  font-size: 14px;
}
.subflow-step:last-child .step-arrow {
  display: none;
}
@media (max-width: 760px) {
  .subflow-strip {
    padding: 20px 16px;
  }
  .subflow-title {
    font-size: 21px;
  }
  .subflow-steps {
    flex-direction: column;
    gap: 8px;
  }
  .subflow-step {
    flex: none;
  }
  .step-arrow {
    transform: rotate(90deg);
  }
}
</style>
