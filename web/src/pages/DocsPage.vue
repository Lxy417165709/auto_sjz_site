<template>
  <div>
    <PageHero
      eyebrow="使用文档"
      title="业务上手，从这里开始"
      desc="面向业务配置与日常运营：设备准备、接入、账号令牌、业务模块与监控通知。部署与技术评估单独放在「技术接入」，不混在业务文档里。"
    >
      <div class="flex flex-wrap gap-2">
        <span class="tag">业务快速开始</span>
        <span class="tag">业务模块</span>
        <span class="tag">令牌管理</span>
        <span class="tag">配置同步</span>
        <span class="tag">监控与通知</span>
      </div>
    </PageHero>

    <div class="wrap">
      <div v-if="!docs.length" class="py-16">
        <div v-if="siteState.error" class="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          文档加载失败（{{ siteState.error }}）。
          <button class="ml-2 font-medium underline" @click="reload">重新加载</button>
        </div>
        <div v-else class="grid gap-4 sm:grid-cols-2">
          <div v-for="i in 4" :key="i" class="h-28 animate-pulse rounded-2xl bg-slate-100"></div>
        </div>
      </div>

      <div v-else class="grid gap-10 py-14 sm:py-16 lg:grid-cols-[210px_1fr]">
        <aside class="lg:sticky lg:top-24 lg:h-fit">
          <p class="eyebrow">目录</p>
          <nav class="mt-4 space-y-1" aria-label="使用文档目录">
            <a
              v-for="doc in docs"
              :key="doc.slug"
              :href="`#${doc.slug}`"
              class="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            >
              {{ doc.title }}
            </a>
          </nav>
          <div class="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[12px] leading-5 text-slate-500">
            文档随版本更新。需要部署或技术评估，请前往「技术接入」。
            <router-link to="/tech" class="mt-2 block font-medium text-brand-600 hover:text-brand-700">查看技术接入 →</router-link>
          </div>
        </aside>

        <div class="space-y-8">
          <article
            v-for="(doc, index) in docs"
            :id="doc.slug"
            :key="doc.slug"
            class="scroll-mt-24 rounded-2xl border border-[#dfe6f3] bg-white p-6 sm:p-8"
          >
            <div class="flex flex-wrap items-center gap-3">
              <span class="font-mono text-[11px] text-slate-400">DOC {{ String(index + 1).padStart(2, '0') }}</span>
              <span class="tag">业务</span>
              <span v-if="doc.updated" class="text-[11px] text-slate-400">更新于 {{ doc.updated }}</span>
            </div>
            <h2 class="mt-2 text-[22px] font-semibold tracking-[-0.025em] text-[#07152e]">{{ doc.title }}</h2>
            <p class="mt-2 text-sm leading-6 text-slate-500">{{ doc.summary }}</p>

            <div v-for="section in doc.sections" :key="section.heading" class="mt-6">
              <h3 class="text-sm font-semibold text-[#07152e]">{{ section.heading }}</h3>
              <div class="prose-doc mt-2">
                <p v-for="p in section.paragraphs" :key="p"><UiKeyText :text="p" /></p>
                <ul v-if="section.bullets?.length">
                  <li v-for="b in section.bullets" :key="b"><UiKeyText :text="b" /></li>
                </ul>
              </div>
              <ol v-if="section.steps?.length" class="doc-steps">
                <li v-for="(step, stepIndex) in section.steps" :key="step.title" class="doc-step">
                  <span class="doc-step-no">{{ stepIndex + 1 }}</span>
                  <div class="min-w-0">
                    <p class="doc-step-title"><UiKeyText :text="step.title" /></p>
                    <ul class="doc-step-items">
                      <li v-for="item in step.items" :key="item.text">
                        <UiKeyText :text="item.text" />
                        <a v-if="item.href" :href="item.href" target="_blank" rel="noopener" class="doc-step-link">
                          {{ item.linkLabel || '打开链接' }} ↗
                        </a>
                      </li>
                    </ul>
                  </div>
                </li>
              </ol>
              <div v-if="section.figures?.length" class="doc-figures">
                <figure v-for="fig in section.figures" :key="fig.src" class="doc-figure">
                  <a :href="fig.src" target="_blank" rel="noopener" :title="fig.alt">
                    <img :src="fig.src" :alt="fig.alt" :width="fig.width" :height="fig.height" decoding="async" />
                  </a>
                  <figcaption><UiKeyText :text="fig.caption" /></figcaption>
                </figure>
              </div>
            </div>
          </article>
        </div>
      </div>

      <CtaBand
        title="文档未覆盖的问题，欢迎咨询"
        desc="如涉及接入配置、令牌到期行为或业务规则设置，请提供环境信息，我们将协助排查。"
        primary-label="联系技术支持"
        primary-to="/contact"
        secondary-label="查看常见问题"
        secondary-to="/faq"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import PageHero from '@/components/PageHero.vue'
import CtaBand from '@/components/CtaBand.vue'
import UiKeyText from '@/components/UiKeyText.vue'
import { loadSite, siteState } from '@/lib/site'

const docs = computed(() => siteState.data?.docs ?? [])

function reload() {
  void loadSite()
}
</script>

<style scoped>
.doc-steps {
  display: grid;
  gap: 10px;
  margin-top: 14px;
}
.doc-step {
  display: flex;
  gap: 12px;
  border: 1px solid #dfe6f3;
  border-radius: 14px;
  background: #f8faff;
  padding: 14px 16px;
}
.doc-step-no {
  display: inline-flex;
  width: 26px;
  height: 26px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: #eef3ff;
  color: #2447d6;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-weight: 700;
}
.doc-step-title {
  color: #07152e;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
}
.doc-step-items {
  margin-top: 5px;
  display: grid;
  gap: 4px;
  color: #5f6c82;
  font-size: 13px;
  line-height: 1.7;
}
.doc-step-items li {
  position: relative;
  padding-left: 13px;
}
.doc-step-items li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.72em;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #8fb0ff;
}
.doc-step-link {
  margin-left: 6px;
  color: #2447d6;
  font-weight: 500;
  text-underline-offset: 3px;
}
.doc-step-link:hover {
  text-decoration: underline;
}
.doc-figures {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: 12px;
  margin-top: 16px;
}
.doc-figure {
  overflow: hidden;
  border: 1px solid #dfe6f3;
  border-radius: 14px;
  background: #f8faff;
}
.doc-figure a {
  display: block;
  background: #edf2fa;
}
.doc-figure img {
  display: block;
  width: 100%;
  height: auto;
}
.doc-figure figcaption {
  border-top: 1px solid #e7edf8;
  padding: 10px 12px 11px;
  color: #5f6c82;
  font-size: 12px;
  line-height: 1.65;
}
@media (max-width: 640px) {
  .doc-figures {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>