<template>
  <div class="home-page">
    <nav class="home-toc" aria-label="目录">
      <div class="home-toc-head">
        <p class="home-toc-eyebrow">目录</p>
      </div>
      <ol class="home-toc-list">
        <li v-for="item in homeToc" :key="item.href" class="home-toc-item">
          <a
            :href="item.href"
            class="home-toc-link"
            :class="[`is-${item.tone}`, { 'is-active': activeHomeHref === item.href }]"
            :aria-current="activeHomeHref === item.href ? 'location' : undefined"
          >
            <span class="home-toc-no">{{ item.no }}</span>
            <span class="home-toc-copy">
              <span class="home-toc-title">{{ item.title }}</span>
            </span>
            <span class="home-toc-arrow" aria-hidden="true">↓</span>
          </a>
        </li>
      </ol>
    </nav>

    <!-- 四大核心优势：业务介绍开篇 -->
    <section id="home-advantages" class="home-section border-b border-[#dfe6f3] bg-white py-14 sm:py-16">
      <div class="wrap">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div class="max-w-3xl">
            <p class="eyebrow">四大核心优势</p>
            <h2 class="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#07152e] sm:text-[38px]">
              先看优势：<span class="text-brand-600">更稳、能扩、可闭环</span>
            </h2>
            <p class="mt-4 max-w-2xl text-[14px] leading-7 text-[#5f6c82] sm:text-[15px]">
              从行为风控、架构扩展、产币闭环到令牌续期，选择 AZ 的四个直接理由。
            </p>
          </div>
          <router-link to="/console" class="shrink-0 text-sm font-medium text-brand-600 transition hover:text-brand-700">打开中台演示 →</router-link>
        </div>

        <div class="mt-8 grid gap-4 md:grid-cols-2">
          <article
            v-for="item in advantages"
            :key="item.title"
            class="group relative overflow-hidden rounded-[20px] border border-[#dfe6f3] bg-[#fbfcff] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-white hover:shadow-[0_24px_50px_-32px_rgba(36,71,214,0.35)] sm:p-6"
          >
            <div class="flex items-start gap-3.5">
              <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                <span v-html="item.icon" class="[&>svg]:h-5 [&>svg]:w-5"></span>
              </div>
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="text-[16px] font-semibold tracking-[-0.02em] text-[#07152e]">{{ item.title }}</h3>
                  <span v-if="item.tag" class="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-medium text-brand-600">{{ item.tag }}</span>
                </div>
                <p class="mt-2 text-[13px] leading-6 text-[#5f6c82]">{{ item.desc }}</p>
                <p v-if="item.highlight" class="mt-3 rounded-lg border border-accent-500/25 bg-accent-500/10 px-3 py-2 text-[11px] font-medium leading-5 text-[#0d7661]">
                  {{ item.highlight }}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>


    <!-- Stats -->
    <section class="border-y border-[#dfe6f3] bg-white">
      <div class="wrap grid grid-cols-2 sm:grid-cols-4">
        <div
          v-for="(stat, index) in stats"
          :key="stat.label"
          class="py-6 sm:py-7"
          :class="[
            index > 0 ? 'sm:border-l sm:border-[#dfe6f3] sm:pl-8' : '',
            index % 2 === 1 ? 'border-l border-[#dfe6f3] pl-5 sm:pl-8' : '',
          ]"
        >
          <p class="text-[15px] font-semibold leading-snug tracking-[-0.02em] text-[#07152e] sm:text-[17px]">{{ stat.label }}</p>
          <p class="mt-2.5 inline-flex w-fit items-center rounded-md bg-brand-50 px-2 py-1 text-[13px] font-bold leading-none text-brand-700 sm:text-[14px]">{{ stat.value }}</p>
        </div>
      </div>
    </section>

    <!-- Hero -->
    <section class="hero-bg relative overflow-hidden">
      <div class="hero-grid" aria-hidden="true"></div>
      <div class="hero-beam hero-beam-a" aria-hidden="true"></div>
      <div class="hero-beam hero-beam-b" aria-hidden="true"></div>

      <div class="wrap relative pb-16 pt-14 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
        <div class="grid items-center gap-12 lg:grid-cols-[0.98fr_1.02fr] lg:gap-12">
          <div class="text-center lg:text-left">
            <div class="inline-flex items-center gap-2 rounded-full border border-[#c9d8ff] bg-white/85 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.1em] text-brand-700 shadow-[0_8px_24px_-18px_rgba(36,71,214,0.45)] backdrop-blur">
              <span class="h-1.5 w-1.5 rounded-full bg-brand-500 shadow-[0_0_10px_rgba(55,99,245,0.65)]"></span>
              三角洲业务自动化 · 工程化中台
            </div>

            <h1 class="mx-auto mt-6 max-w-[600px] text-[38px] font-semibold leading-[1.08] tracking-[-0.045em] text-[#07152e] sm:text-[52px] lg:mx-0 lg:text-[56px]">
              多设备多账号<br />
              <span class="hero-title-fire">一个中台管住</span>
            </h1>

            <p class="mx-auto mt-5 max-w-[560px] text-[14px] leading-7 text-[#5f6c82] sm:text-[15px] lg:mx-0">
              AZ 把设备、账号与业务规则收进同一套中台，纯页面操作不读内存，自动完成信息、生产、出售与仓库统计；支持水平扩展，断连仍可运行，中台一键续期。
            </p>

            <div class="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <router-link :to="{ path: '/guide' }" class="btn-primary h-11 px-6 text-[15px]">查看接入流程</router-link>
              <router-link to="/console" class="btn-secondary h-11 px-5 text-[15px]">打开中台演示 →</router-link>
            </div>

            <div class="mx-auto mt-7 grid max-w-[500px] grid-cols-1 gap-x-5 gap-y-2.5 text-left text-[12px] text-[#5f6c82] sm:grid-cols-2 lg:mx-0">
              <p v-for="item in heroPoints" :key="item" class="flex items-center gap-2">
                <svg class="h-4 w-4 shrink-0 text-accent-500" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="7" fill="currentColor" fill-opacity="0.12" />
                  <path d="m5 8.2 2 2 4-4.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <span>{{ item }}</span>
              </p>
            </div>
          </div>

          <div class="relative mx-auto w-full max-w-[600px]">
            <div class="pointer-events-none absolute inset-x-10 -bottom-8 h-24 rounded-full bg-[#5c86ff]/25 blur-3xl" aria-hidden="true"></div>
            <div class="relative overflow-hidden rounded-[20px] border border-[#d7e2f5] bg-white shadow-[0_40px_90px_-42px_rgba(36,71,214,0.42)]">
              <div class="flex h-10 items-center justify-between border-b border-[#e7edf8] bg-[#fbfcff] px-4">
                <div class="flex items-center gap-1.5" aria-hidden="true">
                  <span class="h-2 w-2 rounded-full bg-[#c8d4e7]"></span>
                  <span class="h-2 w-2 rounded-full bg-[#cfd9eb]"></span>
                  <span class="h-2 w-2 rounded-full bg-[#e3e9f3]"></span>
                </div>
                <p class="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8490a5]">AZ 中台 / 业务状态</p>
                <span class="inline-flex items-center gap-1.5 text-[10px] text-[#70809a]">
                  <span class="h-1.5 w-1.5 rounded-full bg-brand-500"></span>
                  演示数据
                </span>
              </div>
              <img
                src="/console-preview-blue.png"
                alt="AZ 中台业务状态界面，按设备聚合账号数据"
                class="block w-full"
                width="1136"
                height="568"
              />
            </div>

            <div class="absolute -left-3 top-16 hidden items-start gap-2.5 rounded-2xl border border-white/70 bg-white/95 px-3.5 py-3 shadow-[0_20px_45px_-24px_rgba(15,23,42,0.4)] backdrop-blur sm:flex">
              <span class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-500/10 text-accent-600">
                <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4.2 6.5a3.8 3.8 0 0 1 7.3-1.2A2.8 2.8 0 0 1 11 10.6H5.1a2.1 2.1 0 0 1-.9-4.1Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
                  <path d="m6.2 12.6 3.6-3.6m0 0H7.1m2.7 0v2.7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              <div>
                <p class="text-[12px] font-semibold text-[#07152e]">断连仍执行</p>
                <p class="mt-0.5 text-[10px] text-[#77839a]">本地配置持续运行</p>
              </div>
            </div>

            <div class="absolute -bottom-5 right-2 hidden items-center gap-2 rounded-full border border-white/70 bg-white/95 px-4 py-2.5 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.38)] backdrop-blur sm:flex">
              <span class="h-2 w-2 rounded-full bg-accent-500 shadow-[0_0_8px_rgba(18,184,146,0.8)]"></span>
              <span class="text-[11px] font-medium text-[#15213a]">配置已同步</span>
              <span class="text-[10px] text-[#8490a5]">一次修改 · 全设备生效</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Real interface -->
    <section id="home-interface" class="home-section border-y border-[#dfe6f3] bg-[#f8faff] py-20 sm:py-24">
      <div class="wrap">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div class="max-w-2xl">
            <p class="eyebrow">中台实景</p>
            <h2 class="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#07152e] sm:text-[40px]">
              真实界面，<span class="text-brand-600">不是概念图</span>
            </h2>
            <p class="mt-4 text-[15px] leading-7 text-[#5f6c82]">
              从业务配置、业务状态到令牌管理，日常操作都在同一套中台完成。
            </p>
          </div>
          <router-link to="/console" class="shrink-0 text-sm font-medium text-brand-600 transition hover:text-brand-700">打开可交互演示 →</router-link>
        </div>

        <div class="mt-10 grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div class="space-y-3">
            <button
              v-for="(shot, index) in interfaceShots"
              :key="shot.label"
              type="button"
              class="w-full rounded-[18px] border px-4 py-4 text-left transition duration-200"
              :class="activeShot === index ? 'border-brand-300 bg-white shadow-[0_18px_40px_-32px_rgba(36,71,214,0.45)]' : 'border-[#dfe6f3] bg-white/65 hover:border-brand-200 hover:bg-white'"
              @click="activeShot = index"
            >
              <div class="flex items-start gap-3">
                <span class="mt-0.5 font-mono text-[11px] font-semibold" :class="activeShot === index ? 'text-brand-600' : 'text-[#9aa8bf]'">0{{ index + 1 }}</span>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center justify-between gap-3">
                    <p class="text-[14px] font-semibold text-[#07152e]">{{ shot.label }}</p>
                    <span v-if="activeShot === index" class="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-medium text-brand-600">当前查看</span>
                  </div>
                  <p class="mt-1 text-[12px] leading-5 text-[#77839a]">{{ shot.desc }}</p>
                  <ul v-if="activeShot === index" class="mt-3 space-y-2 border-t border-[#e7edf8] pt-3">
                    <li v-for="point in shot.points" :key="point" class="flex gap-2 text-[12px] leading-5 text-[#5f6c82]">
                      <span class="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-400"></span>
                      <span>{{ point }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </button>
          </div>

          <div>
            <div class="overflow-hidden rounded-[20px] border border-[#d7e2f5] bg-white shadow-[0_34px_80px_-48px_rgba(36,71,214,0.42)]">
              <div class="flex h-10 items-center justify-between border-b border-[#e7edf8] bg-[#fbfcff] px-4">
                <div class="flex items-center gap-1.5" aria-hidden="true">
                  <span class="h-2 w-2 rounded-full bg-[#c8d4e7]"></span>
                  <span class="h-2 w-2 rounded-full bg-[#cfd9eb]"></span>
                  <span class="h-2 w-2 rounded-full bg-[#e3e9f3]"></span>
                </div>
                <p class="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8490a5]">AZ 中台 / {{ interfaceShots[activeShot].label }}</p>
                <span class="inline-flex items-center gap-1.5 text-[10px] text-[#70809a]">
                  <span class="h-1.5 w-1.5 rounded-full bg-brand-500"></span>
                  演示数据
                </span>
              </div>
              <img :src="interfaceShots[activeShot].image" :alt="interfaceShots[activeShot].alt" class="block w-full bg-white" />
            </div>
            <p class="mt-3 text-center text-[11px] text-[#8490a5]">截图来自中台演示，账号与数值均为演示数据</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core modules -->
    <section id="home-modules" class="home-section bg-white py-20 sm:py-24">
      <div class="wrap">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div class="max-w-2xl">
            <p class="eyebrow">四类业务模块</p>
            <h2 class="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#07152e] sm:text-[40px]">
              信息、生产、出售、仓库
            </h2>
            <p class="mt-4 text-[15px] leading-7 text-[#5f6c82]">
              模块按账号启用，规则在中台统一维护并自动同步；模块可按账号按需配置。
            </p>
          </div>
        </div>

        <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="item in coreModules"
            :key="item.name"
            class="group relative flex flex-col rounded-[22px] border border-[#dfe6f3] bg-[#fbfcff] p-6 transition duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-white hover:shadow-[0_24px_50px_-32px_rgba(36,71,214,0.35)]"
          >
            <div class="flex items-center justify-between">
              <span class="font-mono text-[11px] font-semibold text-[#9aa8bf]">{{ item.no }}</span>
              <span v-html="item.icon" class="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white [&>svg]:h-5 [&>svg]:w-5"></span>
            </div>
            <h3 class="mt-5 text-[22px] font-semibold tracking-[-0.03em] text-[#07152e]">{{ item.name }}</h3>
            <p class="mt-2 text-[12px] leading-6 text-[#6f7d94]">{{ item.desc }}</p>
            <ul class="mt-5 space-y-2.5 border-t border-[#e7edf8] pt-4 text-[12px] leading-5 text-[#5f6c82]">
              <li v-for="point in item.points" :key="point" class="flex gap-2">
                <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-400"></span>
                <span>{{ point }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section id="home-flow" class="home-section border-y border-[#dfe6f3] bg-[#f3f7ff] py-20 sm:py-24">
      <div class="wrap">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div class="max-w-2xl">
            <p class="eyebrow">运行机制</p>
            <h2 class="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#07152e] sm:text-[40px]">
              配置在中台，<span class="text-brand-600">执行在设备</span>
            </h2>
            <p class="mt-4 text-[15px] leading-7 text-[#5f6c82]">
              中台负责管理与同步，设备端负责持续执行。不依赖某台电脑或某个脚本文件在线。
            </p>
          </div>
          <router-link to="/guide" class="shrink-0 text-sm font-medium text-brand-600 transition hover:text-brand-700">查看完整接入流程 →</router-link>
        </div>

        <div class="relative mt-11">
          <div class="pointer-events-none absolute left-[12%] right-[12%] top-[25px] hidden h-px bg-gradient-to-r from-transparent via-[#b9cdf1] to-transparent lg:block" aria-hidden="true"></div>
          <div class="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div
              v-for="step in flowSteps"
              :key="step.no"
              class="rounded-[20px] border border-[#dbe5f5] bg-white p-6 shadow-[0_16px_36px_-30px_rgba(36,71,214,0.35)]"
            >
              <div class="flex items-center justify-between">
                <span class="flex h-10 w-10 items-center justify-center rounded-full border border-brand-100 bg-brand-50 font-mono text-[12px] font-semibold text-brand-700">{{ step.no }}</span>
                <span v-html="step.icon" class="text-[#9aa8bf] [&>svg]:h-5 [&>svg]:w-5"></span>
              </div>
              <h3 class="mt-5 text-[16px] font-semibold tracking-[-0.01em] text-[#15213a]">{{ step.title }}</h3>
              <p class="mt-2 text-[12px] leading-6 text-[#6f7d94]">{{ step.desc }}</p>
            </div>
          </div>
        </div>

        <div class="mt-6 flex flex-col gap-3 rounded-[20px] border border-accent-500/20 bg-white/85 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div class="flex items-start gap-3">
            <span class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-500/10 text-accent-600">
              <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 1.8 13 3.7v3.6c0 3-1.9 5.3-5 6.9-3.1-1.6-5-3.9-5-6.9V3.7L8 1.8Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
                <path d="m5.7 8 1.5 1.5 3.1-3.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <div class="max-w-3xl">
              <p class="text-[13px] font-semibold text-[#15213a]">断连容错：中控不可达，也不影响已下发的任务</p>
              <p class="mt-1 text-[12px] leading-6 text-[#6f7d94]">设备按本地缓存的配置继续执行；恢复联网后自动同步最新配置与运行状态。</p>
            </div>
          </div>
          <span class="shrink-0 self-start rounded-full bg-accent-500/10 px-3 py-1 text-[11px] font-medium text-accent-600 sm:self-center">本地执行</span>
        </div>
      </div>
    </section>

    <!-- Architecture -->
    <section id="home-tech" class="home-section bg-white py-20 sm:py-24">
      <div class="wrap">
        <div class="max-w-3xl">
          <p class="eyebrow">技术架构</p>
          <h2 class="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#07152e] sm:text-[40px]">
            成熟技术栈，<span class="text-brand-600">工程化交付</span>
          </h2>
          <p class="mt-4 max-w-2xl text-[15px] leading-7 text-[#5f6c82]">
            不是一次性脚本拼凑。中台、服务、数据与设备执行层清晰分层，由成熟技术栈保障稳定性和扩展性。
          </p>
        </div>

        <div class="mt-10 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <div class="relative flex flex-col overflow-hidden rounded-[24px] border border-[#dbe5f5] bg-[#f8faff] p-5 sm:p-7">
            <div class="flex items-center justify-between">
              <p class="font-mono text-[10px] uppercase tracking-[0.16em] text-[#77839a]">AZ Architecture</p>
              <span class="inline-flex items-center gap-1.5 text-[10px] text-[#77839a]">
                <span class="h-1.5 w-1.5 rounded-full bg-accent-500"></span>
                清晰分层
              </span>
            </div>

            <div class="mt-5">
              <div class="arch-node">
                <div class="flex items-center gap-3">
                  <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-[#42b883]/10 text-[#2d8f67]">
                    <svg class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M2.5 4h15L10 16 2.5 4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" /><path d="M6.2 4 10 10.4 13.8 4" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" /></svg>
                  </span>
                  <div>
                    <p class="text-[13px] font-semibold text-[#07152e]">Vue 3 管理台</p>
                    <p class="text-[11px] text-[#77839a]">设备 · 账号 · 业务规则 · 令牌管理</p>
                  </div>
                </div>
                <span class="rounded-full border border-[#dfe6f3] bg-white px-2 py-0.5 font-mono text-[9px] text-[#8490a5]">WEB</span>
              </div>

              <div class="arch-link"><span>配置下发 / 状态查看</span></div>

              <div class="arch-node border-brand-200 bg-white shadow-[0_16px_35px_-26px_rgba(36,71,214,0.45)]">
                <div class="flex items-center gap-3">
                  <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <svg class="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 6.5h10.5M11.5 3.5l3 3-3 3M16 13.5H5.5M8.5 10.5l-3 3 3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
                  </span>
                  <div>
                    <p class="text-[13px] font-semibold text-[#07152e]">Go 中控与接入服务</p>
                    <p class="text-[11px] text-[#77839a]">账号管理 · 配置同步 · 状态采集 · 异常通知</p>
                  </div>
                </div>
                <span class="rounded-full bg-brand-50 px-2 py-0.5 font-mono text-[9px] text-brand-600">CORE</span>
              </div>

              <div class="grid gap-3 pt-3 sm:grid-cols-2">
                <div class="arch-leaf">
                  <div class="flex items-center gap-2.5">
                    <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f1f5fb] text-[#5b6f91]">
                      <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true"><ellipse cx="10" cy="5" rx="6" ry="2.5" stroke="currentColor" stroke-width="1.4"/><path d="M4 5v10c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V5" stroke="currentColor" stroke-width="1.4"/><path d="M4 10c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5" stroke="currentColor" stroke-width="1.4"/></svg>
                    </span>
                    <div>
                      <p class="text-[12px] font-semibold text-[#15213a]">MySQL</p>
                      <p class="text-[10px] text-[#77839a]">账号 / 配置 / 令牌数据</p>
                    </div>
                  </div>
                </div>
                <div class="arch-leaf">
                  <div class="flex items-center gap-2.5">
                    <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-500/10 text-accent-600">
                      <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="3" y="4" width="14" height="9" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M7 16h6M10 13v3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="m8 8-1.5 1.5L8 11m4-3 1.5 1.5L12 11" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </span>
                    <div>
                      <p class="text-[12px] font-semibold text-[#15213a]">Python 执行节点</p>
                      <p class="text-[10px] text-[#77839a]">设备端自动执行 · 本地缓存</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-5 grid gap-2 border-t border-[#dbe5f5] pt-4 sm:grid-cols-3 lg:mt-auto">
              <div v-for="note in architectureNotes" :key="note.title" class="rounded-xl bg-white/75 px-3 py-2.5">
                <p class="text-[11px] font-semibold text-[#15213a]">{{ note.title }}</p>
                <p class="mt-0.5 text-[10px] text-[#77839a]">{{ note.desc }}</p>
              </div>
            </div>
          </div>

          <div>
            <div class="grid grid-cols-2 gap-3">
              <div v-for="tech in stack" :key="tech.name" class="rounded-[18px] border border-[#dfe6f3] bg-white p-4 sm:p-5">
                <div class="flex items-center justify-between">
                  <span class="font-mono text-[16px] font-semibold tracking-[-0.02em] text-[#07152e]">{{ tech.name }}</span>
                  <span class="h-1.5 w-1.5 rounded-full" :class="tech.dot"></span>
                </div>
                <p class="mt-2 text-[12px] font-medium text-[#3e4d66]">{{ tech.role }}</p>
                <p class="mt-1 text-[11px] leading-5 text-[#8490a5]">{{ tech.desc }}</p>
              </div>
            </div>

            <div class="mt-4 rounded-[18px] border border-[#dfe6f3] bg-[#fbfcff] p-5">
              <p class="text-[12px] font-semibold text-[#15213a]">工程化能力</p>
              <ul class="mt-3 space-y-2.5">
                <li v-for="point in engineeringPoints" :key="point" class="flex items-center gap-2 text-[12px] text-[#5f6c82]">
                  <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"></span>
                  {{ point }}
                </li>
              </ul>
              <div class="mt-4 flex flex-wrap gap-4 border-t border-[#e7edf8] pt-4 text-[12px] font-medium">
                <router-link to="/tech" class="text-brand-600 transition hover:text-brand-700">了解技术接入 →</router-link>
                <router-link to="/deploy" class="text-brand-600 transition hover:text-brand-700">查看部署方式 →</router-link>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="eyebrow">工程化对比</p>
            <h3 class="mt-2 text-[24px] font-semibold tracking-[-0.03em] text-[#07152e]">单机脚本 vs AZ 中台</h3>
          </div>
          <p class="text-[12px] leading-6 text-[#77839a]">不是换个界面，是从配置、执行到令牌都按中台方式组织。</p>
        </div>
        <div class="mt-4 overflow-x-auto rounded-[22px] border border-[#dfe6f3]">
          <table class="w-full min-w-[640px] border-collapse text-left text-[13px]">
            <thead class="bg-[#f8faff] text-[11px] uppercase tracking-[0.12em] text-[#77839a]">
              <tr>
                <th class="w-[20%] px-5 py-3 font-medium">对比项</th>
                <th class="w-[38%] px-5 py-3 font-medium">单机脚本</th>
                <th class="w-[42%] bg-brand-50/70 px-5 py-3 font-medium text-brand-700">AZ 中台</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#e7edf8] bg-white">
              <tr v-for="row in compareRows" :key="row.item">
                <td class="px-5 py-3.5 font-medium text-[#15213a]">{{ row.item }}</td>
                <td class="px-5 py-3.5 text-[#77839a]">{{ row.script }}</td>
                <td class="bg-brand-50/40 px-5 py-3.5 font-medium text-brand-700">{{ row.platform }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Licensing & renewal -->
    <section id="home-license" class="home-section relative overflow-hidden bg-[#07152e] py-20 text-white sm:py-24">
      <div class="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-brand-500/25 blur-3xl" aria-hidden="true"></div>
      <div class="pointer-events-none absolute -bottom-32 left-1/4 h-[360px] w-[520px] rounded-full bg-accent-500/10 blur-3xl" aria-hidden="true"></div>
      <div class="wrap relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-300">令牌管理</p>
          <h2 class="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.035em] sm:text-[40px]">
            令牌续期无需额外申请，<br /><span class="text-accent-300">全程在中台完成</span>
          </h2>
          <p class="mt-4 max-w-xl text-[15px] leading-7 text-white/65">
            令牌按账号和时长管理，到期只停业务执行，不删号、不登出。令牌续期后自动恢复，无需重新接入。
          </p>

          <ul class="mt-7 grid gap-3 sm:grid-cols-2">
            <li v-for="item in renewalPoints" :key="item" class="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3">
              <svg class="mt-0.5 h-4 w-4 shrink-0 text-accent-300" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="7" fill="currentColor" fill-opacity="0.14" />
                <path d="m5 8.2 2 2 4-4.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span class="text-[12px] leading-5 text-white/80">{{ item }}</span>
            </li>
          </ul>

          <div class="mt-8 flex flex-wrap gap-3">
            <router-link to="/docs" class="btn-light">查看令牌说明</router-link>
            <router-link to="/console" class="btn-dark">打开中台演示 →</router-link>
          </div>
        </div>

        <div class="rounded-[24px] border border-white/10 bg-white/[0.06] p-5 backdrop-blur sm:p-7">
          <div class="flex items-center justify-between">
            <p class="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">Authorization lifecycle</p>
            <span class="rounded-full border border-accent-300/25 bg-accent-300/10 px-2.5 py-0.5 text-[10px] text-accent-300">中台统一管理</span>
          </div>

          <div class="mt-5 space-y-0">
            <div v-for="(row, index) in lifecycle" :key="row.title" class="relative flex gap-4 pb-5 last:pb-0">
              <div class="relative flex w-5 shrink-0 justify-center">
                <span class="mt-1.5 h-2.5 w-2.5 rounded-full ring-4" :class="row.dot"></span>
                <span v-if="index < lifecycle.length - 1" class="absolute bottom-[-6px] top-4 w-px bg-white/12"></span>
              </div>
              <div class="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#0b1e3f]/65 px-4 py-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <p class="text-[13px] font-semibold text-white">{{ row.title }}</p>
                  <span class="text-[10px]" :class="row.badge">{{ row.tag }}</span>
                </div>
                <p class="mt-1 text-[11px] leading-5 text-white/55">{{ row.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Risk & boundary -->
    <section id="home-risk" class="home-section bg-[#f8faff] py-20 sm:py-24">
      <div class="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p class="eyebrow">风险与边界</p>
          <h2 class="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#07152e] sm:text-[38px]">
            关于封号风险，<br class="hidden sm:block" />先把边界说清楚
          </h2>
          <p class="mt-4 max-w-md text-[14px] leading-7 text-[#5f6c82]">
            自动化工具无法承诺零风险。我们选择把能力、限制与责任边界讲明白，而不是用“绝对安全”做承诺。
          </p>
        </div>

        <div class="space-y-3">
          <div v-for="item in risks" :key="item.no" class="flex gap-4 rounded-[20px] border border-[#dfe6f3] bg-white p-5 sm:p-6">
            <span class="font-mono text-[11px] font-semibold text-[#9aa8bf]">{{ item.no }}</span>
            <div>
              <h3 class="text-[15px] font-semibold tracking-[-0.01em] text-[#15213a]">{{ item.title }}</h3>
              <p class="mt-1.5 text-[13px] leading-6 text-[#5f6c82]">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Scale & license -->
    <section class="bg-white py-20 sm:py-24">
      <div class="wrap">
        <div class="overflow-hidden rounded-[28px] border border-[#dfe6f3] bg-white shadow-[0_30px_80px_-56px_rgba(36,71,214,0.4)] lg:grid lg:grid-cols-[1.08fr_0.92fr]">
          <div class="relative overflow-hidden bg-[#eef3ff] p-8 text-[#07152e] sm:p-12">
            <div class="pointer-events-none absolute -bottom-40 -left-20 h-[420px] w-[420px] rounded-full bg-[#5c86ff]/30 blur-3xl" aria-hidden="true"></div>
            <div class="relative">
              <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-600">规模化示例</p>
              <h2 class="mt-4 max-w-md text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[34px]">10 台设备、每台 5 个号，一个中台统一管理</h2>
              <p class="mt-10 font-mono text-[11px] tracking-wide text-[#8490a5]">10 台设备 × 5 个号</p>
              <div class="mt-3 flex items-end gap-2">
                <span class="text-[60px] font-semibold leading-none tracking-[-0.05em] text-brand-700 sm:text-[72px]">50</span>
                <span class="mb-2 text-[13px] text-[#5f6c82]">个账号实例</span>
              </div>
              <div class="mt-7 space-y-2 border-t border-[#cfd9e8] pt-5 text-[12px] text-[#5f6c82]">
                <div class="flex items-center justify-between"><span>设备管理</span><span class="font-mono text-[#07152e]">统一中台</span></div>
                <div class="flex items-center justify-between"><span>配置同步</span><span class="font-medium text-accent-600">自动下发</span></div>
                <div class="flex items-center justify-between"><span>令牌续期方式</span><span class="font-medium text-accent-600">中台直接操作</span></div>
              </div>
              <router-link to="/console" class="mt-7 inline-flex items-center gap-1 text-sm font-medium text-brand-600 transition hover:text-brand-700">打开中台演示 →</router-link>
            </div>
          </div>

          <div class="p-8 sm:p-12">
            <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-[#77839a]">令牌规则</p>
            <ul class="mt-6 divide-y divide-[#dfe6f3]">
              <li v-for="rule in licenseRules" :key="rule.title" class="py-5 first:pt-0 last:pb-0">
                <p class="text-[15px] font-semibold tracking-[-0.01em] text-[#07152e]">{{ rule.title }}</p>
                <p class="mt-1.5 text-[13px] leading-6 text-[#5f6c82]">{{ rule.desc }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Quick FAQ -->
    <section id="home-faq" class="home-section border-t border-[#dfe6f3] bg-[#f8faff] py-16 sm:py-20">
      <div class="wrap">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="eyebrow">快速答疑</p>
            <h2 class="mt-3 text-[26px] font-semibold tracking-[-0.03em] text-[#07152e] sm:text-[32px]">几个最常被问到的问题</h2>
          </div>
          <router-link to="/faq" class="shrink-0 text-sm font-medium text-brand-600 transition hover:text-brand-700">查看全部常见问题 →</router-link>
        </div>
        <div class="mt-8 grid gap-3 md:grid-cols-2">
          <article v-for="faq in quickFaqs" :key="faq.q" class="rounded-[18px] border border-[#dfe6f3] bg-white p-5">
            <h3 class="flex gap-2 text-[14px] font-semibold text-[#15213a]">
              <span class="font-mono text-[12px] font-semibold text-brand-500">Q</span>
              <span>{{ faq.q }}</span>
            </h3>
            <p class="mt-2 text-[12px] leading-6 text-[#6f7d94]">{{ faq.a }}</p>
          </article>
        </div>
      </div>
    </section>

    <div class="wrap">
      <CtaBand
        title="先小规模验证，再逐步扩容"
        desc="告诉我们设备台数与每台账号数，我们给出接入建议与部署方案。官网仅作产品介绍，令牌配置与续期都在管理台完成。"
        primary-label="申请试用"
        primary-to="/contact"
        secondary-label="查看接入流程"
        secondary-to="/guide"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import CtaBand from '@/components/CtaBand.vue'

const homeToc = [
  { no: '01', tone: 'blue', href: '#home-advantages', title: '核心优势' },
  { no: '02', tone: 'cyan', href: '#home-interface', title: '中台实景' },
  { no: '03', tone: 'violet', href: '#home-modules', title: '业务模块' },
  { no: '04', tone: 'green', href: '#home-flow', title: '运行流程' },
  { no: '05', tone: 'blue', href: '#home-tech', title: '技术架构' },
  { no: '06', tone: 'cyan', href: '#home-license', title: '令牌规则' },
  { no: '07', tone: 'violet', href: '#home-risk', title: '风险边界' },
  { no: '08', tone: 'green', href: '#home-faq', title: '快速答疑' },
]
const activeHomeHref = ref(homeToc[0].href)
let homeTocTicking = false
const updateHomeToc = () => {
  const offset = 140
  let current = homeToc[0].href
  for (const item of homeToc) {
    const el = document.querySelector(item.href)
    if (el && el.getBoundingClientRect().top <= offset) current = item.href
  }
  activeHomeHref.value = current
}
const onHomeScroll = () => {
  if (homeTocTicking) return
  homeTocTicking = true
  requestAnimationFrame(() => {
    updateHomeToc()
    homeTocTicking = false
  })
}
onMounted(() => {
  updateHomeToc()
  window.addEventListener('scroll', onHomeScroll, { passive: true })
  window.addEventListener('resize', onHomeScroll)
  if (window.location.hash) {
    requestAnimationFrame(() => {
      document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onHomeScroll)
  window.removeEventListener('resize', onHomeScroll)
})

const activeShot = ref(0)

const interfaceShots = [
  {
    label: '业务配置',
    desc: '设备 → 账号 → 模块，配置一次统一下发',
    image: '/console-config.png',
    alt: 'AZ 中台业务配置界面',
    points: [
      '账号、模块开关与执行规则集中维护',
      '支持单账号同步与按分组批量同步',
      '信息、生产、出售、仓库四类模块按需启用',
    ],
  },
  {
    label: '业务状态',
    desc: '按设备聚合账号数据，异常一眼看到',
    image: '/console-status.png',
    alt: 'AZ 中台业务状态界面',
    points: [
      '在线 / 离线、执行状态与异常集中展示',
      '按设备聚合哈弗币、总资产与仓库占比',
      '设备离线恢复后自动对齐最新配置',
    ],
  },
  {
    label: '令牌管理',
    desc: '在管理台完成令牌续期，无需额外申请、不逐台处理',
    image: '/console-renew.png',
    alt: 'AZ 中台令牌续期界面',
    points: [
      '令牌续期只延长有效期，账号、设备与配置保留',
      '无需额外申请，也不用重新扫码接入',
      '到期只停执行，令牌续期后自动恢复',
    ],
  },
]

const coreModules = [
  {
    no: '01',
    name: '信息',
    desc: '角色与资产状态定时同步，账号情况一屏掌握。',
    points: ['角色名、等级与段位', '哈弗币与总资产', '仓库占比采集'],
    icon: '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="6.5" r="2.8" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 16c.5-2.8 2.6-4.3 5.5-4.3s5 1.5 5.5 4.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  },
  {
    no: '02',
    name: '生产',
    desc: '技术中心、工作台、制药台、防具台自动检查与排产。',
    points: ['四部门独立配置', '自动 / 独占运行模式', '制造完成自动进入下一轮'],
    icon: '<svg viewBox="0 0 20 20" fill="none"><path d="M4 15V9l3 2V9l3 2V7l3 2V5h3v10H4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  },
  {
    no: '03',
    name: '出售',
    desc: '按规则自动上架，出售时机、数量与最低门槛可控。',
    points: ['定时与最低收益', '全部或按比例出售', '行情参考辅助设置'],
    icon: '<svg viewBox="0 0 20 20" fill="none"><path d="M3 8.2 5.2 4h9.6L17 8.2V16H3V8.2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M3 8.2h14M7.5 11.5h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  },
  {
    no: '04',
    name: '仓库',
    desc: '读取设备级仓库容量与占用，及时安排生产与出售。',
    points: ['仓库已用空间', '容量占用比例', '按设备聚合查看'],
    icon: '<svg viewBox="0 0 20 20" fill="none"><path d="M3 7.5 10 3l7 4.5V17H3V7.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7.5 17v-5h5v5M3 7.5h14" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  },
]

const compareRows = [
  { item: '配置方式', script: '逐台导入，手工改参数', platform: '中台统一配置，自动同步' },
  { item: '设备管理', script: '一台设备一套脚本', platform: '一套中台管多设备、多账号' },
  { item: '断连运行', script: '依赖电脑或网络在线', platform: '已下发任务本地继续执行' },
  { item: '令牌续期', script: '逐台更新令牌', platform: '中台统一续期，无需额外申请' },
  { item: '异常处理', script: '主要靠人工盯着', platform: '状态回传 + 异常通知' },
  { item: '到期处理', script: '可能停用或重新配置', platform: '只停执行，不删号、不登出' },
]

const quickFaqs = [
  { q: '令牌续期需要额外申请吗？', a: '不需要。令牌续期与有效期调整都在中台完成，不用重新扫码或逐台处理。' },
  { q: '设备连不上中控还能跑吗？', a: '能。已下发的配置与任务在设备本地继续执行，恢复联网后自动同步配置与状态。' },
  { q: '封号风险怎么保证？', a: '任何自动化工具都无法承诺零风险。AZ 采用随机点击、随机切号，纯页面操作不读内存，减少脚本特征；个人实测 3 个月 20 个号同 WiFi 0 封号、0 冻结、0 追缴，仍建议先小规模验证。' },
  { q: '怎么部署和接入？', a: '支持独立部署与多账号集中管理，可先看中台演示，再按接入流程开通。' },
]

const heroPoints = [
  '实测 3 个月 20 号：0 封 0 冻结 0 追缴',
  '支持水平扩展，设备理论上无上限',
  '达阈值自动出售 / 采购（研发中）',
  '中台统一续期，无需额外申请',
]

const stats = [
  { value: '4 类', label: '自动化业务模块' },
  { value: '0 次', label: '个人实测封号 / 冻结 / 追缴' },
  { value: '∞', label: '理论设备接入数量' },
  { value: '0 个', label: '令牌续期额外步骤' },
]

const advantages = [
  {
    title: '纯页面操作，低风控',
    tag: '风控优势',
    desc: '随机点击、随机切号，纯页面操作、不读内存，减少脚本特征，降低封号风险。',
    highlight: '个人实测：3 个月 / 20 个号同 WiFi · 0 封号 · 0 冻结 · 0 追缴',
    icon: '<svg viewBox="0 0 20 20" fill="none"><path d="M10 2.5 16 4.7v5.1c0 3.6-2.4 6.2-6 7.7-3.6-1.5-6-4.1-6-7.7V4.7L10 2.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m6.8 10.2 2.1 2.1 4.3-4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },
  {
    title: '架构水平扩展',
    tag: '理论上设备无上限',
    desc: '中台与设备分层设计，支持水平扩展，理论上设备接入数量无上限。规模变大，管理方式不变。',
    icon: '<svg viewBox="0 0 20 20" fill="none"><rect x="3" y="4" width="5.5" height="5" rx="1.2" stroke="currentColor" stroke-width="1.4"/><rect x="11.5" y="4" width="5.5" height="5" rx="1.2" stroke="currentColor" stroke-width="1.4"/><rect x="7.2" y="11.5" width="5.6" height="5" rx="1.2" stroke="currentColor" stroke-width="1.4"/><path d="M5.8 9v1.3h8.4V9M10 10.3v1.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  },
  {
    title: '产币闭环',
    tag: '自动出售 · 采购研发中',
    desc: '支持达到设定阈值后自动出售；支持达到阈值后采购制造材料（研发中），减少人工盯守。',
    icon: '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="6.5" stroke="currentColor" stroke-width="1.5"/><path d="M10 6.2v7.6M12.5 8.5c0-1-1.1-1.7-2.5-1.7s-2.5.7-2.5 1.8c0 2.5 5 1.3 5 3.8 0 1.1-1.1 1.8-2.5 1.8s-2.5-.7-2.5-1.8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
  },
  {
    title: '中台一键续期',
    tag: '免手机操作',
    desc: '令牌续期无需手机操作，在中台一键更新令牌；无需额外申请、不用重新扫码，到期只停执行不删号。',
    icon: '<svg viewBox="0 0 20 20" fill="none"><rect x="3" y="4.5" width="14" height="11" rx="2.2" stroke="currentColor" stroke-width="1.5"/><path d="M3 8.2h14M7 3v2.5M13 3v2.5M7.3 12.1l1.8 1.8 3.5-3.7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },

]

const flowSteps = [
  {
    no: '01',
    title: '中台配置',
    desc: '添加设备与账号，勾选需要运行的业务模块，统一下发业务规则。',
    icon: '<svg viewBox="0 0 20 20" fill="none"><rect x="3" y="4" width="14" height="12" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M6 8h8M6 11.5h5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  },
  {
    no: '02',
    title: '自动同步',
    desc: '配置与任务同步到设备，设备在本地保存，无需依赖中控实时在线。',
    icon: '<svg viewBox="0 0 20 20" fill="none"><path d="M4 7h11M12 4l3 3-3 3M16 13H5M8 10l-3 3 3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },
  {
    no: '03',
    title: '本地执行',
    desc: '设备端独立运行脚本，断连时按本地缓存继续执行，不中断已下发任务。',
    icon: '<svg viewBox="0 0 20 20" fill="none"><rect x="3" y="4" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="m8 7.5-1.5 1.5L8 10.5m4-3 1.5 1.5L12 10.5M7 17h6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },
  {
    no: '04',
    title: '状态回传',
    desc: '执行结果、在线状态与异常集中回传中台，触发通知及时处理。',
    icon: '<svg viewBox="0 0 20 20" fill="none"><path d="M5 14V9m5 5V5m5 9v-7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M3 16.5h14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  },
]

const stack = [
  { name: 'Python', role: '自动化执行引擎', desc: '设备端本地运行，承载具体业务执行逻辑', dot: 'bg-accent-500' },
  { name: 'Go', role: '中控与接入服务', desc: '负责配置同步、设备接入、状态与异常汇聚', dot: 'bg-brand-500' },
  { name: 'Vue 3', role: '管理台前端', desc: '可视化配置设备、账号、模块与令牌', dot: 'bg-[#42b883]' },
  { name: 'MySQL', role: '业务数据存储', desc: '账号、配置、令牌等核心数据统一持久化', dot: 'bg-[#5b6f91]' },
]

const architectureNotes = [
  { title: '本地缓存', desc: '配置在设备端保留' },
  { title: '断连可跑', desc: '中控不可达不中断' },
  { title: '恢复对齐', desc: '联网后自动同步' },
]

const engineeringPoints = [
  '中台与设备分层，配置统一版本同步',
  '执行异常与设备状态集中通知',
  '设备端本地缓存，中控断连仍可执行',
]

const renewalPoints = [
  '令牌续期无需额外申请，不等待人工处理',
  '不重新扫码，不逐台修改设备',
  '到期只停执行，账号与配置保留',
  '令牌续期后自动恢复，无需重建环境',
]

const lifecycle = [
  {
    title: '令牌生效',
    tag: '运行中',
    desc: '配置同步到设备，业务按已下发规则执行。',
    dot: 'bg-accent-400 ring-accent-400/20',
    badge: 'text-accent-300',
  },
  {
    title: '令牌到期',
    tag: '仅停执行',
    desc: '停止业务执行，账号、配置与登录状态保留。',
    dot: 'bg-amber-300 ring-amber-300/20',
    badge: 'text-amber-200',
  },
  {
    title: '中台令牌续期',
    tag: '无需额外申请',
    desc: '在中台完成令牌续期，不需要额外申请。',
    dot: 'bg-brand-300 ring-brand-300/20',
    badge: 'text-brand-200',
  },
  {
    title: '自动恢复',
    tag: '继续运行',
    desc: '令牌恢复后继续执行业务，无需重新接入设备。',
    dot: 'bg-accent-400 ring-accent-400/20',
    badge: 'text-accent-300',
  },
]

const risks = [
  {
    no: '01',
    title: '客观风险',
    desc: '游戏规则与检测策略可能调整，任何自动化工具都无法承诺零封号风险。',
  },
  {
    no: '02',
    title: '使用建议',
    desc: '建议先小规模验证，合理控制账号使用行为，并遵守游戏服务条款。',
  },
  {
    no: '03',
    title: '责任边界',
    desc: 'AZ 不承诺解封或赔偿；我们负责把配置同步、执行稳定与异常提醒做好。',
  },
]

const licenseRules = [
  { title: '令牌跟着账号走', desc: '令牌绑定账号实例，一个号对应一份令牌；设备作为执行载体，增减设备不影响已有账号令牌。' },
  { title: '令牌续期与调整全中台操作', desc: '令牌续期、调整有效期都在管理台完成，无需额外申请，也不需要逐台处理。' },
  { title: '到期保留账号与配置', desc: '令牌到期只停止执行，不删号、不登出，令牌续期后直接恢复运行。' },
]
</script>

<style scoped>
.hero-bg {
  background:
    radial-gradient(62% 42% at 25% 0%, rgba(55, 99, 245, 0.14) 0%, rgba(55, 99, 245, 0) 70%),
    radial-gradient(34% 34% at 84% 18%, rgba(18, 184, 146, 0.09) 0%, rgba(18, 184, 146, 0) 72%),
    linear-gradient(180deg, #f5f9ff 0%, #ffffff 78%);
}

.hero-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(36, 71, 214, 0.055) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(36, 71, 214, 0.055) 1px, transparent 1px);
  background-size: 48px 48px;
  -webkit-mask-image: radial-gradient(70% 65% at 40% 25%, #000 0%, rgba(0, 0, 0, 0.5) 55%, transparent 85%);
  mask-image: radial-gradient(70% 65% at 40% 25%, #000 0%, rgba(0, 0, 0, 0.5) 55%, transparent 85%);
  pointer-events: none;
}

.hero-beam {
  position: absolute;
  top: -28%;
  height: 150%;
  width: 34%;
  background: linear-gradient(180deg, rgba(55, 99, 245, 0) 0%, rgba(55, 99, 245, 0.12) 45%, rgba(55, 99, 245, 0) 100%);
  filter: blur(64px);
  transform: rotate(20deg);
  pointer-events: none;
}
.hero-beam-a {
  left: 6%;
}
.hero-beam-b {
  right: 2%;
  width: 26%;
  background: linear-gradient(180deg, rgba(18, 184, 146, 0) 0%, rgba(18, 184, 146, 0.09) 48%, rgba(18, 184, 146, 0) 100%);
  transform: rotate(-20deg);
}

.hero-title-fire {
  background: linear-gradient(100deg, #2447d6 0%, #6f9bff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.arch-node {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border: 1px solid #dfe6f3;
  border-radius: 16px;
  background: #fff;
  padding: 14px 16px;
}

.arch-leaf {
  border: 1px solid #dfe6f3;
  border-radius: 14px;
  background: #fff;
  padding: 12px 14px;
}

.arch-link {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  color: #8490a5;
  font-size: 10px;
  letter-spacing: 0.04em;
}

.arch-link::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 1px;
  background: linear-gradient(180deg, #cfdbf0, #9fbcf6);
}

.arch-link span {
  position: relative;
  border: 1px solid #dfe6f3;
  border-radius: 999px;
  background: #f8faff;
  padding: 2px 8px;
}

@media (max-width: 640px) {
  .arch-node {
    align-items: flex-start;
  }
  .arch-node > span {
    display: none;
  }
}

.home-toc {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 20px;
  width: calc(100% - 40px);
  max-width: 1200px;
  margin: 20px auto 0;
  border: 1px solid #dfe7f4;
  border-radius: 24px;
  background: #ffffff;
  padding: 16px 18px;
  box-shadow: 0 24px 60px -56px rgba(22, 50, 110, 0.5);
}
.home-toc-head {
  flex: 0 0 auto;
  padding: 2px 10px 2px 4px;
}
.home-toc-eyebrow {
  color: #2447d6;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
.home-toc-list {
  display: grid;
  flex: 1 1 560px;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.home-toc-item { min-width: 0; }
.home-toc-link {
  --toc-accent: #2447d6;
  --toc-soft: #eef3ff;
  display: flex;
  height: 100%;
  align-items: center;
  gap: 11px;
  border: 1px solid #e2e9f5;
  border-radius: 16px;
  background: #fbfdff;
  padding: 10px 12px;
  text-decoration: none;
  transition: border-color 0.16s ease, background 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;
}
.home-toc-link.is-cyan { --toc-accent: #168fc4; --toc-soft: #e8f7fd; }
.home-toc-link.is-violet { --toc-accent: #4f57d9; --toc-soft: #eeefff; }
.home-toc-link.is-green { --toc-accent: #0d8d68; --toc-soft: #e8f8f1; }
.home-toc-link:hover {
  border-color: color-mix(in srgb, var(--toc-accent) 35%, #ffffff);
  background: var(--toc-soft);
  transform: translateY(-1px);
  box-shadow: 0 14px 28px -24px color-mix(in srgb, var(--toc-accent) 70%, transparent);
}
.home-toc-no {
  display: inline-flex;
  width: 36px;
  height: 36px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: var(--toc-accent);
  color: #ffffff;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.home-toc-copy { display: flex; min-width: 0; flex: 1; flex-direction: column; gap: 3px; }
.home-toc-title { color: #0b1b38; font-size: 14px; font-weight: 700; line-height: 1.3; }
.home-toc-arrow {
  flex: none;
  color: color-mix(in srgb, var(--toc-accent) 70%, #ffffff);
  font-size: 14px;
  font-weight: 700;
  transition: transform 0.16s ease;
}
.home-toc-link:hover .home-toc-arrow { transform: translateY(2px); }
.home-section { scroll-margin-top: 92px; }

@media (min-width: 1200px) {
  .home-page :deep(.wrap) {
    width: auto;
    max-width: none;
    margin-left: 232px;
    margin-right: 24px;
    padding-right: 24px;
    padding-left: 24px;
  }
  .home-toc {
    position: fixed;
    top: 96px;
    left: 18px;
    z-index: 20;
    display: block;
    width: 194px;
    margin: 0;
    padding: 14px 12px;
    border-radius: 20px;
    box-shadow: 0 26px 60px -30px rgba(22, 50, 110, 0.45);
  }
  .home-toc-head {
    padding: 2px 4px 10px;
    margin-bottom: 10px;
    border-bottom: 1px solid #edf1f9;
  }
  .home-toc-list {
    display: flex;
    flex: none;
    flex-direction: column;
    gap: 8px;
  }
  .home-toc-link { align-items: center; gap: 10px; padding: 9px 10px; border-radius: 14px; }
  .home-toc-link.is-active {
    border-color: color-mix(in srgb, var(--toc-accent) 40%, #ffffff);
    background: var(--toc-soft);
    box-shadow: 0 12px 26px -22px color-mix(in srgb, var(--toc-accent) 70%, transparent);
  }
  .home-toc-no { width: 30px; height: 30px; border-radius: 10px; font-size: 12px; }
  .home-toc-title { font-size: 13.5px; }
  .home-toc-arrow { display: none; }
}

@media (max-width: 640px) {
  .home-toc { width: calc(100% - 32px); margin-top: 16px; padding: 14px; border-radius: 20px; }
  .home-toc-head { display: flex; align-items: baseline; gap: 10px; padding: 0 2px; }
  .home-toc-list { flex-basis: 100%; grid-template-columns: minmax(0, 1fr); }
  .home-section { scroll-margin-top: 76px; }
}
</style>
