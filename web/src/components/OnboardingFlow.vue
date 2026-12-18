<template>
  <section id="middle-platform-flow" class="flow-shell">
    <div class="flow-intro">
      <div>
        <p class="flow-eyebrow">中台接入 · 详细流程</p>
        <h2 class="flow-title">中台接入：从扫码到运行，六步完成</h2>
        <p class="flow-sub">从管理台生成二维码，到设备端扫码、网页端放行、配置账号与模块、授权账号令牌，最后设备同步配置并运行脚本。</p>
      </div>
      <div class="flow-legend" aria-label="图例">
        <span class="legend-chip is-web"><i></i>网页端操作</span>
        <span class="legend-chip is-device"><i></i>设备端动作</span>
        <span class="legend-chip is-auto"><i></i>自动同步</span>
      </div>
    </div>

    <ol class="flow-rail" aria-label="接入流程总览">
      <li v-for="(step, i) in steps" :key="step.no" class="rail-item" :class="`is-${step.tone}`">
        <span class="rail-no">{{ step.no }}</span>
        <div class="min-w-0">
          <p class="rail-label">{{ step.short }}</p>
          <p class="rail-owner">{{ step.owner }}</p>
        </div>
        <span v-if="i < steps.length - 1" class="rail-arrow" aria-hidden="true">→</span>
      </li>
    </ol>

    <div class="flow-story">
      <article
        v-for="step in steps"
        :key="step.no"
        class="story-card"
      >
        <div class="story-visual" :class="`visual-${step.no}`">
          <svg v-if="step.no === '01'" viewBox="0 0 560 320" role="img" aria-label="网页端打开设备接入并展示二维码">
            <defs>
              <linearGradient id="s1-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#eaf2ff" />
                <stop offset="1" stop-color="#dbe8ff" />
              </linearGradient>
              <filter id="s1-shadow" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#3158c9" flood-opacity=".16" />
              </filter>
            </defs>
            <rect width="560" height="320" rx="20" fill="url(#s1-bg)" />
            <circle cx="476" cy="40" r="120" fill="#8ab0ff" opacity=".2" />
            <circle cx="52" cy="286" r="90" fill="#5b8cff" opacity=".12" />
            <g filter="url(#s1-shadow)">
              <rect x="42" y="34" width="476" height="252" rx="16" fill="#ffffff" stroke="#c5d6f1" />
              <path d="M42 72H518" stroke="#dce7f7" />
              <circle cx="64" cy="53" r="4.5" fill="#ff6b6b" />
              <circle cx="79" cy="53" r="4.5" fill="#ffc857" />
              <circle cx="94" cy="53" r="4.5" fill="#45c78b" />
              <rect x="116" y="48" width="94" height="10" rx="5" fill="#edf3fd" />
              <rect x="42" y="72" width="98" height="214" fill="#f5f9ff" />
              <rect x="58" y="92" width="64" height="8" rx="4" fill="#cad9f2" />
              <rect x="58" y="116" width="54" height="8" rx="4" fill="#dfe9f9" />
              <rect x="58" y="140" width="60" height="8" rx="4" fill="#dfe9f9" />
              <rect x="58" y="164" width="46" height="8" rx="4" fill="#dfe9f9" />
              <rect x="168" y="88" width="306" height="176" rx="14" fill="#ffffff" stroke="#d8e4f6" />
              <text x="188" y="116" font-size="15" font-weight="700" fill="#07152e">设备接入</text>
              <text x="188" y="134" font-size="9.5" fill="#7b8aa4">首次接入前，先设置 6 位接入密码</text>
              <rect x="188" y="146" width="128" height="106" rx="10" fill="#f7faff" stroke="#cdddf5" />
              <rect x="199" y="155" width="76" height="76" rx="7" fill="#ffffff" stroke="#d8e4f6" />
              <g transform="translate(207 163) scale(0.86)">
                <rect v-for="(cell, ci) in qrCells" :key="ci" :x="cell[0]" :y="cell[1]" :width="cell[2]" :height="cell[3]" rx="1.2" fill="#0a1730" />
              </g>
              <text x="229" y="246" font-size="8.5" fill="#7a89a4">刷新二维码</text>
              <text x="334" y="168" font-size="13" font-weight="700" fill="#07152e">二维码接入</text>
              <text x="334" y="187" font-size="10" fill="#66758e">设备端扫一扫</text>
              <text x="334" y="201" font-size="10" fill="#66758e">提交接入审批</text>
              <rect x="334" y="214" width="82" height="24" rx="12" fill="#eef4ff" />
              <text x="348" y="230" font-size="9" font-weight="600" fill="#2450d6">刷新二维码</text>
              <rect x="438" y="104" width="20" height="20" rx="6" fill="#dbe8ff" />
              <path d="M443 114l4 4 7-8" stroke="#2450d6" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round" />
            </g>
            <g>
              <rect x="356" y="276" width="164" height="26" rx="13" fill="#0a1730" opacity=".92" />
              <circle cx="372" cy="289" r="4" fill="#4fd1b5" />
              <text x="382" y="293" font-size="9.5" fill="#e5efff">管理台 · 设备接入</text>
            </g>
          </svg>

          <svg v-else-if="step.no === '02'" viewBox="0 0 560 320" role="img" aria-label="设备端扫码识别并提交接入申请">
            <defs>
              <linearGradient id="s2-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#e8f9f6" />
                <stop offset="1" stop-color="#d8eef8" />
              </linearGradient>
              <filter id="s2-shadow" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#0a5c71" flood-opacity=".16" />
              </filter>
            </defs>
            <rect width="560" height="320" rx="20" fill="url(#s2-bg)" />
            <circle cx="480" cy="58" r="110" fill="#5eead4" opacity=".18" />
            <path d="M304 150 C334 150 344 116 376 116" stroke="#1ea89a" stroke-width="2" stroke-dasharray="5 5" fill="none" opacity=".65" />
            <path d="M341 134l-9 4 8 5" fill="none" stroke="#1ea89a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".75" />
            <g filter="url(#s2-shadow)">
              <rect x="98" y="18" width="196" height="284" rx="30" fill="#0b1730" />
              <rect x="110" y="32" width="172" height="256" rx="21" fill="#101f3c" />
              <rect x="168" y="40" width="56" height="7" rx="3.5" fill="#1d2f52" />
              <text x="124" y="74" font-size="12" font-weight="700" fill="#ffffff">连接管理器</text>
              <circle cx="264" cy="70" r="3.5" fill="#5eead4" />
              <rect x="124" y="90" width="144" height="142" rx="14" fill="#071327" stroke="#66e0c8" stroke-opacity=".7" />
              <path d="M136 118V104H150M242 104H256V118M256 204V218H242M150 218H136V204" fill="none" stroke="#8cf2dd" stroke-width="2.2" stroke-linecap="round" />
              <g transform="translate(164 116) scale(0.78)">
                <rect x="-12" y="-12" width="122" height="122" rx="9" fill="#ffffff" opacity=".94" />
                <g transform="translate(0 0)">
                  <rect v-for="(cell, ci) in qrCells" :key="ci" :x="cell[0]" :y="cell[1]" :width="cell[2]" :height="cell[3]" rx="1.2" fill="#0b1730" />
                </g>
              </g>
              <rect x="128" y="100" width="136" height="2.5" rx="1.2" fill="#5eead4">
                <animateTransform attributeName="transform" type="translate" values="0 0; 0 104; 0 0" dur="2.8s" repeatCount="indefinite" />
              </rect>
              <text x="196" y="198" text-anchor="middle" font-size="8.5" fill="#9fb6d6">将二维码放入取景框</text>
              <rect x="148" y="242" width="96" height="30" rx="15" fill="#1fc6aa" />
              <text x="196" y="261" text-anchor="middle" font-size="10.5" font-weight="700" fill="#04221d">扫码接入</text>
            </g>
            <g filter="url(#s2-shadow)">
              <rect x="360" y="58" width="174" height="54" rx="12" fill="#ffffff" stroke="#bfe6de" />
              <circle cx="380" cy="85" r="10" fill="#dcf8ef" />
              <path d="M375 85l4 4 7-8" stroke="#0e9b82" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" />
              <text x="398" y="81" font-size="11.5" font-weight="700" fill="#07152e">识别成功</text>
              <text x="398" y="96" font-size="9" fill="#6d7d97">自动带入管理台地址</text>
              <rect x="360" y="126" width="174" height="76" rx="12" fill="#ffffff" stroke="#cfe2f1" />
              <text x="376" y="148" font-size="10.5" font-weight="700" fill="#07152e">提交接入申请</text>
              <rect x="376" y="158" width="68" height="20" rx="10" fill="#eef4ff" />
              <text x="388" y="172" font-size="8.5" fill="#3158c9">管理台地址</text>
              <rect x="450" y="158" width="68" height="20" rx="10" fill="#eef7ff" />
              <text x="464" y="172" font-size="8.5" fill="#27748b">接入密码</text>
              <circle cx="382" cy="188" r="3" fill="#f2b84b" />
              <text x="390" y="192" font-size="9" fill="#7c6a44">等待网页端审核放行</text>
              <rect x="360" y="218" width="174" height="44" rx="12" fill="#0b1730" />
              <circle cx="378" cy="240" r="4" fill="#f6c453" />
              <text x="388" y="235" font-size="9.5" fill="#d7e4fb">设备状态：待审核</text>
              <text x="388" y="249" font-size="8.5" fill="#8ea3c4">设备端会持续等待，无需重新扫码</text>
            </g>
          </svg>

          <svg v-else-if="step.no === '03'" viewBox="0 0 560 320" role="img" aria-label="网页端设备审核放行">
            <defs>
              <linearGradient id="s3-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#eef0ff" />
                <stop offset="1" stop-color="#e0e7ff" />
              </linearGradient>
              <filter id="s3-shadow" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#3c46b8" flood-opacity=".16" />
              </filter>
            </defs>
            <rect width="560" height="320" rx="20" fill="url(#s3-bg)" />
            <circle cx="474" cy="52" r="110" fill="#a5b4ff" opacity=".22" />
            <g filter="url(#s3-shadow)">
              <rect x="40" y="34" width="480" height="252" rx="16" fill="#ffffff" stroke="#cdd6f3" />
              <path d="M40 72H520" stroke="#dfe6fa" />
              <circle cx="62" cy="53" r="4.5" fill="#ff6b6b" />
              <circle cx="77" cy="53" r="4.5" fill="#ffc857" />
              <circle cx="92" cy="53" r="4.5" fill="#45c78b" />
              <text x="112" y="57" font-size="10" font-weight="600" fill="#4d5b82">AZ 管理台 · 设备审核</text>
              <rect x="40" y="72" width="96" height="214" fill="#f6f8ff" />
              <rect x="56" y="92" width="60" height="8" rx="4" fill="#c7d2f1" />
              <rect x="56" y="116" width="52" height="8" rx="4" fill="#dfe6fa" />
              <rect x="56" y="140" width="58" height="8" rx="4" fill="#dfe6fa" />
              <rect x="206" y="96" width="286" height="66" rx="12" fill="#f8faff" stroke="#cfdbf5" />
              <rect x="220" y="108" width="42" height="42" rx="10" fill="#eaf0ff" />
              <rect x="233" y="118" width="16" height="22" rx="4" fill="#4b6de8" opacity=".8" />
              <circle cx="241" cy="135" r="2.5" fill="#ffffff" />
              <text x="276" y="122" font-size="11.5" font-weight="700" fill="#07152e">新设备接入申请</text>
              <text x="276" y="137" font-size="9" fill="#76849e">设备 •••• 7331 · 刚提交</text>
              <rect x="276" y="145" width="47" height="17" rx="8.5" fill="#fff4db" />
              <text x="286" y="157" font-size="8.5" font-weight="600" fill="#9b6b14">待审核</text>
              <rect x="386" y="114" width="92" height="30" rx="15" fill="#2447d6" />
              <text x="432" y="134" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">放行接入</text>
              <path d="M471 122l5 2-2 5-5-2z" fill="#ffffff" stroke="#9db3ff" stroke-width="1.2" />
              <rect x="206" y="180" width="286" height="60" rx="12" fill="#f1fbf7" stroke="#bfe8db" />
              <circle cx="230" cy="210" r="13" fill="#1fbf9f" />
              <path d="M224 210l4.5 4.5 8-9" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
              <text x="254" y="207" font-size="11" font-weight="700" fill="#0c6c59">已放行，设备将自动接入</text>
              <text x="254" y="222" font-size="9" fill="#4f8578">无需重新扫码，设备端自动继续</text>
              <rect x="206" y="250" width="286" height="24" rx="8" fill="#f0f4ff" />
              <text x="220" y="266" font-size="8.8" fill="#63739a">开启平台设备审核时：放行后还会进入平台终审队列</text>
            </g>
            <g>
              <rect x="376" y="20" width="156" height="28" rx="14" fill="#ffffff" stroke="#cfd9f4" />
              <circle cx="391" cy="34" r="4" fill="#48b9a2" />
              <text x="401" y="38" font-size="9" font-weight="600" fill="#3d4c70">设备端：等待放行…</text>
            </g>
          </svg>

          <svg v-else-if="step.no === '04'" viewBox="0 0 560 320" role="img" aria-label="网页端配置设备账号与业务模块">
            <defs>
              <linearGradient id="s4-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#eaf5ff" />
                <stop offset="1" stop-color="#e3eaff" />
              </linearGradient>
              <filter id="s4-shadow" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#2b5ab5" flood-opacity=".15" />
              </filter>
            </defs>
            <rect width="560" height="320" rx="20" fill="url(#s4-bg)" />
            <circle cx="478" cy="46" r="105" fill="#8ec5ff" opacity=".2" />
            <g filter="url(#s4-shadow)">
              <rect x="36" y="30" width="488" height="260" rx="16" fill="#ffffff" stroke="#cbdaf2" />
              <path d="M36 68H524" stroke="#dfe9fa" />
              <circle cx="58" cy="49" r="4.5" fill="#ff6b6b" />
              <circle cx="73" cy="49" r="4.5" fill="#ffc857" />
              <circle cx="88" cy="49" r="4.5" fill="#45c78b" />
              <text x="108" y="53" font-size="10" font-weight="600" fill="#4d5f82">AZ 管理台 · 账号与模块配置</text>
              <rect x="36" y="68" width="128" height="222" fill="#f6f9ff" />
              <rect x="52" y="86" width="96" height="34" rx="9" fill="#e9f1ff" stroke="#c5d9fa" />
              <circle cx="68" cy="103" r="4" fill="#2ec1a6" />
              <text x="78" y="107" font-size="9.5" font-weight="600" fill="#21365d">设备 01</text>
              <rect x="52" y="128" width="96" height="26" rx="8" fill="#ffffff" stroke="#e2ebf8" />
              <text x="64" y="145" font-size="8.5" fill="#5d6e88">QQ · 账号 A</text>
              <rect x="52" y="160" width="96" height="26" rx="8" fill="#ffffff" stroke="#e2ebf8" />
              <text x="64" y="177" font-size="8.5" fill="#5d6e88">微信 · 账号 B</text>
              <rect x="52" y="198" width="96" height="24" rx="12" fill="#eef4ff" />
              <text x="78" y="214" font-size="8.8" font-weight="600" fill="#3158c9">+ 添加账号</text>
              <text x="184" y="94" font-size="11.5" font-weight="700" fill="#07152e">账号模块</text>
              <text x="184" y="109" font-size="8.8" fill="#7b89a2">按账号启用模块，规则可单独调整</text>
              <g v-for="(mod, mi) in modules" :key="mod">
                <rect :x="184 + (mi % 3) * 102" :y="124 + Math.floor(mi / 3) * 46" width="92" height="36" rx="9" fill="#f7faff" stroke="#d4e2f6" />
                <circle :cx="196 + (mi % 3) * 102" :cy="136 + Math.floor(mi / 3) * 46" r="3" fill="#2bc4aa" />
                <text :x="205 + (mi % 3) * 102" :y="139 + Math.floor(mi / 3) * 46" font-size="9.5" font-weight="600" fill="#24375d">{{ mod }}</text>
                <rect :x="196 + (mi % 3) * 102" :y="146 + Math.floor(mi / 3) * 46" width="44" height="5" rx="2.5" fill="#dbe8f9" />
              </g>
              <rect x="488" y="88" width="0" height="0" />
              <rect x="184" y="224" width="314" height="40" rx="10" fill="#f2f7ff" stroke="#d2e1f6" />
              <text x="200" y="241" font-size="9.5" font-weight="600" fill="#21365d">账号已配置：2 个</text>
              <text x="200" y="254" font-size="8.5" fill="#70809b">按需启用业务模块 · 等待同步配置</text>
              <rect x="408" y="231" width="76" height="26" rx="13" fill="#2447d6" />
              <text x="446" y="248" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">同步配置</text>
            </g>
            <g>
              <rect x="366" y="4" width="166" height="24" rx="12" fill="#07152e" opacity=".9" />
              <circle cx="381" cy="16" r="3.5" fill="#4fd1b5" />
              <text x="390" y="20" font-size="8.8" fill="#dbe9ff">配置已下发至设备</text>
            </g>
          </svg>

          <svg v-else-if="step.no === '05'" viewBox="0 0 560 320" role="img" aria-label="网页端为账号授权令牌">
            <defs>
              <linearGradient id="t5-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#efefff" />
                <stop offset="1" stop-color="#e5e7ff" />
              </linearGradient>
              <filter id="t5-shadow" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#4b47b8" flood-opacity=".16" />
              </filter>
            </defs>
            <rect width="560" height="320" rx="20" fill="url(#t5-bg)" />
            <circle cx="472" cy="48" r="108" fill="#a5a0ff" opacity=".2" />
            <circle cx="60" cy="276" r="86" fill="#7b8cff" opacity=".1" />
            <g filter="url(#t5-shadow)">
              <rect x="42" y="34" width="476" height="252" rx="16" fill="#ffffff" stroke="#ced5f2" />
              <path d="M42 72H518" stroke="#dfe4f8" />
              <circle cx="64" cy="53" r="4.5" fill="#ff6b6b" />
              <circle cx="79" cy="53" r="4.5" fill="#ffc857" />
              <circle cx="94" cy="53" r="4.5" fill="#45c78b" />
              <text x="114" y="57" font-size="10" font-weight="600" fill="#4d5980">AZ 管理台 · 账号授权令牌</text>
              <rect x="42" y="72" width="148" height="214" fill="#f6f7ff" />
              <text x="58" y="94" font-size="9" font-weight="700" fill="#7a86a5">账号列表</text>
              <rect x="56" y="108" width="120" height="42" rx="9" fill="#eef1ff" stroke="#c6d0f4" />
              <circle cx="72" cy="129" r="4" fill="#5a76e8" />
              <text x="82" y="125" font-size="9.5" font-weight="600" fill="#20345c">QQ · 账号 A</text>
              <rect x="82" y="132" width="42" height="13" rx="6.5" fill="#fff3d8" />
              <text x="89" y="141" font-size="7.5" font-weight="600" fill="#9b6b14">待授权</text>
              <rect x="56" y="160" width="120" height="42" rx="9" fill="#ffffff" stroke="#dfe5f6" />
              <circle cx="72" cy="181" r="4" fill="#2ebfa6" />
              <text x="82" y="177" font-size="9.5" font-weight="600" fill="#20345c">微信 · 账号 B</text>
              <rect x="82" y="184" width="42" height="13" rx="6.5" fill="#fff3d8" />
              <text x="89" y="193" font-size="7.5" font-weight="600" fill="#9b6b14">待授权</text>
              <rect x="56" y="220" width="120" height="44" rx="9" fill="#fbfbff" stroke="#e2e6f7" stroke-dasharray="4 3" />
              <text x="70" y="239" font-size="8.5" fill="#7c88a3">账号与模块已配置完成</text>
              <text x="70" y="253" font-size="8.5" fill="#7c88a3">下一步：分配授权令牌</text>
              <text x="212" y="98" font-size="12.5" font-weight="700" fill="#07152e">为账号授权令牌</text>
              <text x="212" y="114" font-size="8.8" fill="#7d89a2">选择令牌时效，确认后账号获得授权</text>
              <rect x="212" y="128" width="126" height="96" rx="11" fill="#fbfbff" stroke="#d8def4" />
              <rect x="230" y="142" width="90" height="26" rx="8" fill="#eef1ff" stroke="#cbd4f5" />
              <circle cx="246" cy="155" r="6" fill="#6c7ff0" />
              <text x="258" y="158" font-size="8.5" font-weight="600" fill="#4050a0">7 天</text>
              <text x="226" y="190" font-size="10.5" font-weight="700" fill="#20345c">7 天令牌</text>
              <text x="226" y="206" font-size="8.2" fill="#7b87a0">适合短期补充授权</text>
              <rect x="348" y="128" width="154" height="96" rx="11" fill="#f7f6ff" stroke="#7169e6" stroke-width="1.5" />
              <circle cx="486" cy="144" r="8" fill="#6a62e2" />
              <path d="M482 144l3 3 5-6" stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
              <rect x="366" y="142" width="90" height="26" rx="8" fill="#e7e5ff" stroke="#a7a1f2" />
              <circle cx="382" cy="155" r="6" fill="#6a62e2" />
              <text x="394" y="158" font-size="8.5" font-weight="600" fill="#413a9d">30 天</text>
              <text x="362" y="190" font-size="10.5" font-weight="700" fill="#20345c">30 天令牌</text>
              <text x="362" y="206" font-size="8.2" fill="#7b87a0">适合常规授权周期</text>
              <rect x="212" y="238" width="290" height="36" rx="10" fill="#f4f6ff" stroke="#d8def5" />
              <text x="226" y="253" font-size="8.8" fill="#4f5d79">每个账号消耗 1 个令牌</text>
              <text x="226" y="266" font-size="8.2" fill="#7d89a2">未授权或到期账号不会开始执行</text>
              <rect x="414" y="244" width="76" height="24" rx="12" fill="#2447d6" />
              <text x="452" y="260" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">确认授权</text>
            </g>
            <g>
              <rect x="386" y="8" width="150" height="25" rx="12.5" fill="#0b1730" opacity=".92" />
              <circle cx="402" cy="20.5" r="3.5" fill="#f6c453" />
              <text x="411" y="24" font-size="8.8" fill="#e3ecff">令牌决定授权有效期</text>
            </g>
          </svg>

          <svg v-else viewBox="0 0 560 320" role="img" aria-label="设备端同步配置并运行，状态回传管理台">
            <defs>
              <linearGradient id="s5-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#0a1b38" />
                <stop offset="1" stop-color="#0d2f4d" />
              </linearGradient>
              <filter id="s5-shadow" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#020b18" flood-opacity=".36" />
              </filter>
            </defs>
            <rect width="560" height="320" rx="20" fill="url(#s5-bg)" />
            <circle cx="470" cy="60" r="120" fill="#2e8dff" opacity=".16" />
            <circle cx="70" cy="270" r="100" fill="#1fc6aa" opacity=".12" />
            <path d="M262 72 C320 72 318 36 374 36" stroke="#7dd3fc" stroke-width="1.8" fill="none" stroke-dasharray="5 5" opacity=".65" />
            <path d="M310 60h14v10h-14z" fill="none" stroke="#7dd3fc" stroke-width="1.5" stroke-linejoin="round" />
            <g filter="url(#s5-shadow)">
              <rect x="68" y="32" width="188" height="268" rx="28" fill="#091327" stroke="#1d3b61" />
              <rect x="80" y="46" width="164" height="240" rx="20" fill="#0f2039" />
              <rect x="138" y="54" width="48" height="6" rx="3" fill="#223b5d" />
              <circle cx="96" cy="84" r="4" fill="#35d6b4" />
              <text x="106" y="88" font-size="10.5" font-weight="700" fill="#eef6ff">设备运行中</text>
              <rect x="94" y="104" width="136" height="44" rx="10" fill="#142a48" stroke="#25466e" />
              <text x="106" y="121" font-size="9.5" fill="#d8e9ff">特勤生产</text>
              <text x="208" y="121" font-size="8.5" fill="#5eead4">运行</text>
              <rect x="106" y="130" width="108" height="5" rx="2.5" fill="#24415f" />
              <rect x="106" y="130" width="76" height="5" rx="2.5" fill="#4ad7b8" />
              <rect x="94" y="158" width="136" height="44" rx="10" fill="#142a48" stroke="#25466e" />
              <text x="106" y="175" font-size="9.5" fill="#d8e9ff">自动出售</text>
              <text x="208" y="175" font-size="8.5" fill="#7dd3fc">运行</text>
              <rect x="106" y="184" width="108" height="5" rx="2.5" fill="#24415f" />
              <rect x="106" y="184" width="58" height="5" rx="2.5" fill="#6cb8ff" />
              <rect x="94" y="212" width="136" height="44" rx="10" fill="#142a48" stroke="#25466e" />
              <text x="106" y="229" font-size="9.5" fill="#d8e9ff">库存与仓库</text>
              <text x="208" y="229" font-size="8.5" fill="#f6c453">同步</text>
              <rect x="106" y="238" width="108" height="5" rx="2.5" fill="#24415f" />
              <rect x="106" y="238" width="90" height="5" rx="2.5" fill="#f4c25f" />
              <rect x="120" y="266" width="84" height="12" rx="6" fill="#1b3354" />
              <text x="162" y="275" text-anchor="middle" font-size="7.5" fill="#99b4d8">令牌已生效</text>
            </g>
            <g filter="url(#s5-shadow)">
              <rect x="330" y="16" width="204" height="66" rx="14" fill="#ffffff" opacity=".96" />
              <text x="348" y="38" font-size="10.5" font-weight="700" fill="#07152e">AZ 管理台</text>
              <circle cx="504" cy="34" r="4" fill="#2bc4aa" />
              <text x="348" y="56" font-size="9" fill="#5d6d88">设备在线 · 状态持续回传</text>
              <text x="348" y="70" font-size="8.5" fill="#7890ae">执行结果、异常与授权集中可见</text>
              <rect x="330" y="98" width="98" height="72" rx="12" fill="#123252" stroke="#25527d" />
              <text x="346" y="120" font-size="8.5" fill="#8eb9e2">状态上报</text>
              <text x="346" y="144" font-size="16" font-weight="700" fill="#5eead4">在线</text>
              <rect x="436" y="98" width="98" height="72" rx="12" fill="#123252" stroke="#25527d" />
              <text x="452" y="120" font-size="8.5" fill="#8eb9e2">令牌授权</text>
              <text x="452" y="144" font-size="16" font-weight="700" fill="#7dd3fc">有效</text>
              <rect x="330" y="184" width="204" height="62" rx="12" fill="#0f2740" stroke="#23496f" />
              <circle cx="348" cy="204" r="4" fill="#f6c453" />
              <text x="358" y="208" font-size="9.5" fill="#e7f3ff">异常通知</text>
              <text x="346" y="228" font-size="8.5" fill="#9cb8d6">设备离线 / 执行异常 / 授权到期</text>
            </g>
          </svg>
        </div>

        <div class="story-copy">
          <div class="story-kicker">
            <span class="story-no">STEP {{ step.no }}</span>
            <span class="story-owner" :class="`is-${step.tone}`">{{ step.owner }}</span>
          </div>
          <h3 class="story-title">{{ step.title }}</h3>
          <p class="story-desc">{{ step.desc }}</p>
          <ul class="story-points">
            <li v-for="point in step.points" :key="point">{{ point }}</li>
          </ul>
          <div class="story-output">
            <span>{{ step.outputLabel }}</span>
            <b>{{ step.output }}</b>
          </div>
        </div>
      </article>
    </div>

    <div class="flow-summary">
      <div class="summary-flow">
        <span class="summary-node is-web">管理台配置账号与模块</span>
        <span class="summary-arrow">→</span>
        <span class="summary-node is-auto">账号授权令牌</span>
        <span class="summary-arrow">→</span>
        <span class="summary-node is-device">设备自动同步</span>
        <span class="summary-arrow">→</span>
        <span class="summary-node is-auto">脚本运行与状态回传</span>
      </div>
      <p>备用方式：设备端也可以选择「密码接入」，填写管理中台 ID、账号和 6 位接入密码；提交后同样进入网页端放行、配置与令牌授权流程。</p>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    no: '01',
    short: '生成二维码',
    owner: '网页端',
    tone: 'web',
    title: '打开设备接入，生成二维码',
    desc: '管理员进入管理台的「设备接入」，首次先设置 6 位接入密码，然后选择「二维码接入」生成二维码。',
    points: [
      '路径：业务配置 → 设备接入 → 二维码接入',
      '首次生成前先设置 6 位接入密码',
      '二维码包含接入地址与用户信息，请勿公开转发',
    ],
    outputLabel: '产出',
    output: '设备可扫描的接入二维码',
  },
  {
    no: '02',
    short: '扫码提交',
    owner: '设备端',
    tone: 'device',
    title: '设备扫码，提交接入申请',
    desc: '设备端打开「连接管理器」，点「扫码接入」对准二维码；识别成功后自动带入接入信息并提交申请，进入待审核状态。',
    points: [
      '入口：设备端连接管理器 → 扫码接入',
      '识别成功自动带入接入地址与密码',
      '提交后保持等待，无需重复扫码',
    ],
    outputLabel: '状态',
    output: '设备出现在待审核列表',
  },
  {
    no: '03',
    short: '网页端放行',
    owner: '网页端',
    tone: 'web',
    title: '网页端审核放行',
    desc: '业务配置页出现新设备待审核，确认设备信息后点击「放行接入」。若开启平台设备审核，再由平台在「设备管理」终审；设备端会自动轮询到已放行并继续接入。',
    points: [
      '用户侧：业务配置 → 待审核设备 → 放行接入',
      '平台侧：系统管理 → 设备管理 → 终审通过（可选）',
      '放行后设备自动重连，不用重新扫码',
    ],
    outputLabel: '状态',
    output: '设备已放行，可下发配置',
  },
  {
    no: '04',
    short: '配置账号模块',
    owner: '网页端',
    tone: 'web',
    title: '配置设备账号与业务模块',
    desc: '在管理台为设备添加账号，按需启用角色信息、特勤生产、出售、购买、库存与仓库模块，设置规则后同步。',
    points: [
      '设备下添加账号，配置账号与分组',
      '勾选六类业务模块并配置执行规则',
      '支持单台同步，也支持按分组批量同步',
    ],
    outputLabel: '下发',
    output: '账号与模块配置',
  },
  {
    no: '05',
    short: '授权账号令牌',
    owner: '网页端',
    tone: 'web',
    title: '为账号授权令牌',
    desc: '账号与业务模块配置完成后，需要给账号授权令牌：选择令牌时效完成授权，未授权或到期的账号不会开始执行业务。',
    points: [
      '账号配置完成后，为账号授权令牌',
      '令牌决定账号授权时长与到期时间',
      '到期只停执行，保留账号与配置，续期后恢复',
    ],
    outputLabel: '授权',
    output: '账号获得可用授权令牌',
  },
  {
    no: '06',
    short: '设备运行',
    owner: '设备端',
    tone: 'device',
    title: '设备同步配置，脚本开始运行',
    desc: '设备收到配置与账号授权令牌后自动应用，按模块启动脚本执行；在线状态、执行结果与异常会持续回传管理台。',
    points: [
      '令牌生效后，按账号启用模块开始运行脚本',
      '离线恢复后自动对齐配置，无需逐台修改',
      '到期只停执行，不删号、不登出，续期后恢复',
    ],
    outputLabel: '结果',
    output: '设备上线运行，状态持续回传',
  },
]

const modules = ['角色信息', '特勤生产', '出售', '购买', '库存', '仓库']

// 示意二维码点阵，仅用于流程插画
const qrCells = (() => {
  const cells: [number, number, number, number][] = []
  const cell = 8
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 9; x++) {
      const inFinder = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5)
      let filled = false
      if (inFinder) {
        const fx = x > 5 ? x - 6 : x
        const fy = y > 5 ? y - 6 : y
        filled = fx === 0 || fx === 2 || fy === 0 || fy === 2 || (fx === 1 && fy === 1)
      } else {
        filled = (x * 3 + y * 5 + x * y) % 3 === 0 || (x === 4 && y >= 3 && y <= 6)
      }
      if (filled) cells.push([x * cell, y * cell, cell - 1.6, cell - 1.6])
    }
  }
  return cells
})()
</script>

<style scoped>
.flow-shell {
  scroll-margin-top: 96px;
  overflow: hidden;
  border: 1px solid #d9e5f6;
  border-radius: 28px;
  background:
    radial-gradient(720px 320px at 92% 0%, rgba(82, 133, 255, 0.14), transparent 60%),
    linear-gradient(180deg, #f8fbff 0%, #eef5ff 100%);
  padding: 24px;
  box-shadow: 0 30px 80px -64px rgba(36, 71, 214, 0.5);
}
.flow-intro {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
}
.flow-eyebrow {
  color: #2447d6;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
.flow-title {
  margin-top: 8px;
  color: #07152e;
  font-size: 26px;
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.18;
}
.flow-sub {
  margin-top: 8px;
  max-width: 640px;
  color: #5f6c82;
  font-size: 13px;
  line-height: 1.75;
}
.flow-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.legend-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  border: 1px solid #d6e2f4;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.78);
  padding: 7px 11px;
  color: #52617a;
  font-size: 11px;
  font-weight: 600;
}
.legend-chip i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.legend-chip.is-web i { background: #2450d6; }
.legend-chip.is-device i { background: #18b79e; }
.legend-chip.is-auto i { background: #f0b347; }

.flow-rail {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 10px;
  margin-top: 22px;
}
.rail-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid #d6e2f4;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.82);
  padding: 11px 12px;
  min-width: 0;
}
.rail-item.is-web { border-top: 2px solid #4d72e8; }
.rail-item.is-device { border-top: 2px solid #23bfa5; }
.rail-no {
  display: inline-flex;
  width: 28px;
  height: 28px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: #0b1f45;
  color: #fff;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-weight: 700;
}
.rail-label {
  overflow: hidden;
  color: #162643;
  font-size: 12px;
  font-weight: 650;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.rail-owner {
  margin-top: 2px;
  color: #7c8ba2;
  font-size: 10px;
}
.rail-arrow {
  position: absolute;
  right: -14px;
  top: 50%;
  z-index: 2;
  display: inline-flex;
  width: 20px;
  height: 20px;
  align-items: center;
  justify-content: center;
  border: 1px solid #cfddf3;
  border-radius: 50%;
  background: #fff;
  color: #6f82a3;
  font-size: 11px;
  transform: translateY(-50%);
}

.flow-story {
  display: grid;
  gap: 16px;
  margin-top: 16px;
}
.story-card {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  align-items: stretch;
  overflow: hidden;
  border: 1px solid #d9e5f6;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 22px 60px -52px rgba(24, 54, 128, 0.55);
}
.story-visual {
  display: flex;
  align-items: center;
  padding: 12px;
  background: #eef5ff;
}
.story-visual svg {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 15px;
}
.story-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 26px 28px;
}
.story-kicker {
  display: flex;
  align-items: center;
  gap: 10px;
}
.story-no {
  color: #7e8da5;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
}
.story-owner {
  border-radius: 999px;
  padding: 4px 9px;
  font-size: 10px;
  font-weight: 700;
}
.story-owner.is-web { background: #edf3ff; color: #2148c7; }
.story-owner.is-device { background: #e7faf5; color: #0c8f79; }
.story-title {
  margin-top: 11px;
  color: #07152e;
  font-size: 21px;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.3;
}
.story-desc {
  margin-top: 9px;
  color: #5d6b82;
  font-size: 13px;
  line-height: 1.8;
}
.story-points {
  display: grid;
  gap: 6px;
  margin-top: 13px;
}
.story-points li {
  position: relative;
  padding-left: 16px;
  color: #4c5d78;
  font-size: 12px;
  line-height: 1.65;
}
.story-points li::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 0.65em;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #7b9bf5;
}
.story-output {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  width: fit-content;
  margin-top: 15px;
  border-radius: 10px;
  background: #f4f8ff;
  padding: 7px 10px;
}
.story-output span {
  color: #8593aa;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
}
.story-output b {
  color: #203866;
  font-size: 11.5px;
  font-weight: 650;
}

.flow-summary {
  margin-top: 16px;
  border: 1px solid #d7e3f5;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.78);
  padding: 14px 16px;
}
.summary-flow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.summary-node {
  border-radius: 999px;
  padding: 6px 11px;
  font-size: 11px;
  font-weight: 650;
}
.summary-node.is-web { background: #edf3ff; color: #2148c7; }
.summary-node.is-device { background: #e7faf5; color: #0c8f79; }
.summary-node.is-auto { background: #fff5df; color: #976916; }
.summary-arrow {
  color: #9aa9be;
  font-size: 12px;
}
.flow-summary p {
  margin-top: 9px;
  color: #8794a8;
  font-size: 11px;
  line-height: 1.65;
}

@media (max-width: 980px) {
  .flow-rail {
    grid-template-columns: repeat(6, minmax(150px, 1fr));
    overflow-x: auto;
    padding-bottom: 4px;
  }
  .rail-arrow {
    display: none;
  }
  .story-card {
    grid-template-columns: minmax(0, 1fr);
  }
  .story-copy {
    padding: 20px 20px 22px;
  }
}
@media (max-width: 640px) {
  .flow-shell {
    border-radius: 20px;
    padding: 16px;
  }
  .flow-title {
    font-size: 22px;
  }
  .story-visual {
    padding: 8px;
  }
  .story-title {
    font-size: 18px;
  }
}
</style>