<template>
  <div class="console-page">
    <PageHero
      eyebrow="中台演示"
      title="业务配置、业务状态与业务趋势演示"
      desc="本页演示管理台中的业务配置、业务状态与业务趋势。配置按「设备 → 账号 → 模块」层级组织，状态按设备聚合账号数据，趋势展示近 7 / 30 天资产变化。页面内账号与数值均为演示数据。"
    >
      <div class="flex flex-wrap gap-2">
        <span class="tag">设备 → 账号 → 模块</span>
        <span class="tag">按设备聚合</span>
        <span class="tag">四类业务模块</span>
        <span class="tag">可交互</span>
        <span class="tag">演示数据</span>
      </div>
    </PageHero>

    <div class="wrap py-10 sm:py-12">
      <div class="demo-shell">
        <div class="demo-topbar">
          <div class="demo-brand">
            <span class="brand-mark text-[11px] font-bold tracking-[-0.04em]">AZ</span>
            <div class="min-w-0">
              <p class="truncate text-[13px] font-semibold leading-4">三角洲自动化</p>
              <p class="truncate text-[10px] leading-4">用户至上 · 收益至上 · 交互至上</p>
            </div>
            <span class="demo-brand-pill">演示环境</span>
          </div>

          <div class="demo-tabs">
            <button
              v-for="item in tabs"
              :key="item.key"
              type="button"
              class="demo-tab"
              :class="{ active: activeTab === item.key }"
              @click="activeTab = item.key"
            >
              {{ item.label }}
            </button>
          </div>

          <div class="topbar-right">
            <span class="hidden text-[11px] text-slate-400 sm:inline">刷新于 {{ refreshLabel }}</span>
            <button type="button" class="topbar-refresh" @click="refresh">刷新</button>
          </div>
        </div>

        <!-- 业务配置 -->
        <div v-if="activeTab === 'config'" class="accounts-page">
          <aside class="acc-side">
            <div class="side-head">
              <span>设备与账号</span>
              <div class="side-ops">
                <button type="button" @click="expandAll">展开</button>
                <button type="button" @click="collapseAll">收起</button>
              </div>
            </div>

            <div v-for="device in devices" :key="device.id" class="device-group">
              <div class="device-row" :class="{ 'is-off': !device.enabled }" @click="toggleDevice(device)">
                <span class="dev-arrow" :class="{ open: isExpanded(device.id) }">▸</span>
                <span class="dev-dot" :class="deviceDot(device)"></span>
                <span class="dev-name" :title="device.name">{{ device.name }}</span>
                <span v-if="device.approval === 'pending'" class="el-tag tag-warning flex-none">待审核</span>
                <button
                  type="button"
                  class="dev-add"
                  :disabled="device.approval === 'pending'"
                  :title="device.approval === 'pending' ? '设备审核通过后才能添加账号' : '添加账号'"
                  @click.stop="openAddAccount(device)"
                >
                  +账号
                </button>
                <span class="dev-count">{{ device.accounts.length }}</span>
                <button type="button" class="dev-act" :class="{ enable: !device.enabled }" @click.stop="toggleDeviceEnabled(device)">
                  {{ device.enabled ? '禁用' : '开启' }}
                </button>
              </div>

              <div v-if="isExpanded(device.id)" class="acc-list">
                <button
                  v-for="account in device.accounts"
                  :key="account.id"
                  type="button"
                  class="acc-item"
                  :class="{ active: selectedAccountId === account.id, off: !account.enabled }"
                  @click="selectAccount(device, account)"
                >
                  <span class="acc-dot" :class="accountDot(account)"></span>
                  <span class="acc-label">{{ account.type }}：{{ displayAccount(account) }}</span>
                  <span v-if="!account.enabled" class="off-tag">已禁</span>
                  <span v-if="account.license === '已到期'" class="off-tag warn">待配置</span>
                </button>
                <p v-if="!device.accounts.length" class="empty-dev">
                  {{ device.approval === 'pending' ? '等待设备接入并审核' : '暂无账号，点 +账号 添加' }}
                </p>
              </div>
            </div>
          </aside>

          <main class="acc-main">
            <template v-if="selectedAccount">
              <div class="det-head">
                <div class="det-title">
                  <span class="det-label">{{ accountView.type }}：{{ displayAccount(accountView) }}</span>
                  <span class="dev-key" :title="currentDevice.key">{{ currentDevice.key }}</span>
                  <span class="el-tag" :class="accountView.enabled ? 'tag-success' : 'tag-info'">{{ accountView.enabled ? '已启用' : '已停用' }}</span>
                </div>
                <div class="det-ops">
                  <span class="lbl">启用</span>
                  <button type="button" role="switch" :aria-checked="accountView.enabled" class="switch" :class="{ on: accountView.enabled }" @click="toggleAccount(accountView)">
                    <i></i>
                  </button>
                  <button type="button" class="el-btn" @click="switchDevice"><span class="btn-ico">⇄</span> 切换设备</button>
                  <button type="button" class="el-btn" @click="openAddModule"><span class="btn-ico">+</span> 添加模块</button>
                  <button type="button" class="el-btn" @click="syncAccount"><span class="btn-ico">⇉</span> 同步模块</button>
                  <button type="button" class="el-btn icon-danger" title="删除账号" aria-label="删除账号" @click="askDeleteAccount">
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 4.5h10M6.2 4.5V3.2h3.6v1.3M4.4 4.5l.5 8.1h6.2l.5-8.1M6.7 7v3.2M9.3 7v3.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" /></svg>
                  </button>
                </div>
              </div>

              <div v-if="accountView.license === '已到期'" class="license-alert">
                <div>
                  <p class="font-medium text-amber-800">令牌已到期，执行已停止</p>
                  <p class="mt-0.5 text-[12px] leading-5 text-amber-700">账号、设备与模块配置均会保留，令牌续期后继续执行，无需重新登录。</p>
                </div>
                <button type="button" class="el-btn" @click="openRenew(accountView)">更新令牌</button>
              </div>

              <section class="mod-section">
                <div class="mod-section-head">
                  <div>
                    <h4>账号模块</h4>
                    <p>模块决定这个号「做什么」；仓库为设备级模块，同设备账号共用。</p>
                  </div>
                  <div class="flex flex-col items-end gap-1">
                    <span class="mod-count">{{ accountView.modules.length }} 个模块</span>
                    <span class="text-[10px] text-slate-400 md:hidden">表格可左右滑动</span>
                  </div>
                </div>

                <div v-if="accountView.modules.length" class="mod-grid">
                  <section v-for="m in accountView.modules" :key="m.key" class="module-card" :class="{ 'is-off': !m.enabled }">
                    <header class="mc-head">
                      <div class="mc-title">
                        <span class="mc-name">{{ moduleLabel(m.key) }}</span>
                        <span v-if="m.scope === 'device'" class="el-tag tag-warning">设备级</span>
                        <span v-if="m.trigger === 'exclusive'" class="el-tag tag-info">独占</span>
                      </div>
                      <div class="mc-ops">
                        <span class="mc-label">优先级</span>
                        <input v-model.number="m.priority" class="prio-input" type="number" min="0" max="999" @change="normalizePriority(m)" />
                        <select v-model="m.trigger" class="mini-select" aria-label="触发方式">
                          <option value="follow">跟随</option>
                          <option value="auto">自动</option>
                          <option value="exclusive">独占</option>
                        </select>
                        <button type="button" role="switch" :aria-checked="m.enabled" class="switch" :class="{ on: m.enabled }" @click="m.enabled = !m.enabled">
                          <i></i>
                        </button>
                        <button type="button" class="el-btn-text danger" @click="removeModule(m)">删除模块</button>
                      </div>
                    </header>

                    <div class="mc-body">
                      <template v-if="m.key === 'profile'">
                        <div class="pf-top">
                          <div class="pf-cell">
                            <span class="pf-label">角色名</span>
                            <b class="pf-value">{{ accountView.charName }}</b>
                          </div>
                          <div class="pf-cell center">
                            <span class="pf-label">段位</span>
                            <b class="pf-value brand">{{ accountView.rank }}</b>
                          </div>
                          <div class="pf-cell right">
                            <span class="pf-label">等级</span>
                            <b class="pf-value">Lv.{{ accountView.level }}</b>
                          </div>
                        </div>
                        <div class="pf-nums">
                          <div class="pf-cell">
                            <span class="pf-label">哈夫币</span>
                            <b class="pf-num success">{{ fmtNum(accountView.havoc) }} M</b>
                          </div>
                          <div class="pf-cell">
                            <span class="pf-label">总资产</span>
                            <b class="pf-num warning">{{ fmtNum(accountView.assets) }} M</b>
                          </div>
                          <div class="pf-cell">
                            <span class="pf-label">仓库占比</span>
                            <b class="pf-num">{{ accountView.ratio }}%</b>
                          </div>
                        </div>
                      </template>

                      <template v-else-if="m.key === 'afk'">
                        <div class="afk-stats">
                          <div class="afk-stat"><span>累计局数</span><b>{{ m.afk.totalGames }}</b></div>
                          <div class="afk-stat"><span>上次结果</span><b class="success">{{ m.afk.lastResult }}</b></div>
                          <div class="afk-stat"><span>上次结束</span><b class="muted">11-20 13:46</b></div>
                        </div>
                        <div class="pass-box">
                          <div class="flex items-center justify-between gap-3">
                            <span class="text-[12px] font-medium text-slate-700">🎫 本周通行证经验</span>
                            <span class="text-[11px] text-slate-400">11-17 起</span>
                          </div>
                          <div class="mt-2 flex items-center justify-between text-[12px]">
                            <b class="text-slate-800">{{ m.afk.passport.exp.toLocaleString() }} / {{ m.afk.passport.max.toLocaleString() }}</b>
                            <span class="font-medium text-emerald-600">{{ Math.round((m.afk.passport.exp / m.afk.passport.max) * 100) }}%</span>
                          </div>
                          <div class="mini-progress mt-1.5">
                            <span :style="{ width: Math.round((m.afk.passport.exp / m.afk.passport.max) * 100) + '%' }"></span>
                          </div>
                        </div>
                        <div class="afk-row">
                          <span class="mc-label">冷却时长（秒，10~3600）</span>
                          <input v-model.number="m.afk.cooldown" class="prio-input !w-[76px]" type="number" min="10" max="3600" />
                        </div>
                        <div class="afk-times">
                          <div class="flex items-center justify-between">
                            <span class="mc-label">执行时段</span>
                            <button type="button" class="el-btn-text" @click="addAfkWindow(m)">+ 添加时段</button>
                          </div>
                          <div v-for="(w, wi) in m.afk.windows" :key="wi" class="afk-win">
                            <input v-model="w.start" type="text" maxlength="5" inputmode="numeric" placeholder="22:00" class="time-input" />
                            <span class="text-slate-400">~</span>
                            <input v-model="w.end" type="text" maxlength="5" inputmode="numeric" placeholder="08:00" class="time-input" />
                            <span class="afk-win-text">{{ windowText(w) }}</span>
                            <button type="button" class="el-btn-text danger" @click="removeAfkWindow(m, wi)">删除</button>
                          </div>
                        </div>
                      </template>

                      <template v-else-if="m.key === 'produce'">
                        <div class="mc-table-scroll"><table class="mc-table">
                          <thead>
                            <tr><th style="width: 112px">特勤部门</th><th>产物</th><th style="width: 126px">当前制造</th><th style="width: 88px">倒计时</th><th style="width: 58px">启用</th><th style="width: 54px"></th></tr>
                          </thead>
                          <tbody>
                            <tr v-for="(item, ii) in m.produce.items" :key="ii">
                              <td>{{ item.dept }}</td>
                              <td>
                                <select v-model="item.prop" class="mini-select !w-full !max-w-[150px]">
                                  <option v-for="opt in produceOptions(item.dept)" :key="opt" :value="opt">{{ opt }}</option>
                                </select>
                              </td>
                              <td><span class="mc-chip" :class="item.status === '制造中' ? 'busy' : 'done'">{{ item.name }}</span></td>
                              <td class="muted">{{ item.left }}</td>
                              <td><button type="button" role="switch" :aria-checked="item.enabled" class="switch !h-[15px] !w-[30px]" :class="{ on: item.enabled }" @click="item.enabled = !item.enabled"><i></i></button></td>
                              <td><button type="button" class="el-btn-text danger" @click="removeProduceItem(m, ii)">移除</button></td>
                            </tr>
                          </tbody>
                        </table></div>
                        <div class="add-row"><button type="button" class="el-btn-text" @click="addProduceItem(m)">+ 添加生产物品</button></div>
                      </template>

                      <template v-else-if="m.key === 'sell'">
                        <div class="mc-table-scroll"><table class="mc-table">
                          <thead><tr><th>物品</th><th style="width: 112px">出售方式</th><th style="width: 100px">最低门槛</th><th style="width: 58px">启用</th><th style="width: 54px"></th></tr></thead>
                          <tbody>
                            <tr v-for="(item, ii) in m.sell.items" :key="ii">
                              <td>{{ item.prop }}</td>
                              <td>
                                <select v-model="item.mode" class="mini-select !w-full">
                                  <option value="market">集市最低门槛</option>
                                  <option value="single">单件出售</option>
                                  <option value="all">全部出售</option>
                                </select>
                              </td>
                              <td><input v-model.number="item.price" class="prio-input !w-[74px]" type="number" min="0" /></td>
                              <td><button type="button" role="switch" :aria-checked="item.enabled" class="switch !h-[15px] !w-[30px]" :class="{ on: item.enabled }" @click="item.enabled = !item.enabled"><i></i></button></td>
                              <td><button type="button" class="el-btn-text danger" @click="removeSellItem(m, ii)">移除</button></td>
                            </tr>
                          </tbody>
                        </table></div>
                        <div class="add-row"><button type="button" class="el-btn-text" @click="addSellItem(m)">+ 添加出售物品</button></div>
                      </template>

                      <template v-else-if="m.key === 'buy'">
                        <div class="mc-table-scroll"><table class="mc-table">
                          <thead><tr><th>物品</th><th style="width: 58px">当前</th><th style="width: 64px">目标</th><th style="width: 76px">最高上限</th><th style="width: 98px">定时</th><th style="width: 58px">启用</th></tr></thead>
                          <tbody>
                            <tr v-for="(item, ii) in m.buy.items" :key="ii">
                              <td>{{ item.prop }}</td>
                              <td class="muted">{{ item.current }}</td>
                              <td><input v-model.number="item.target" class="prio-input !w-[56px]" type="number" min="0" /></td>
                              <td><input v-model.number="item.maxPrice" class="prio-input !w-[68px]" type="number" min="0" /></td>
                              <td>
                                <select v-model="item.schedule" class="mini-select !w-full">
                                  <option value="每2小时">每 2 小时</option>
                                  <option value="每6小时">每 6 小时</option>
                                  <option value="每天">每天</option>
                                </select>
                              </td>
                              <td><button type="button" role="switch" :aria-checked="item.enabled" class="switch !h-[15px] !w-[30px]" :class="{ on: item.enabled }" @click="item.enabled = !item.enabled"><i></i></button></td>
                            </tr>
                          </tbody>
                        </table></div>
                        <div class="add-row"><button type="button" class="el-btn-text" @click="addBuyItem(m)">+ 添加采购物品</button></div>
                      </template>

                      <template v-else-if="m.key === 'stock'">
                        <div class="mc-table-scroll"><table class="mc-table">
                          <thead><tr><th>物品</th><th style="width: 64px">数量</th><th style="width: 100px">定时</th><th style="width: 78px">倒计时</th><th style="width: 58px">启用</th></tr></thead>
                          <tbody>
                            <tr v-for="(item, ii) in m.stock.items" :key="ii">
                              <td>{{ item.prop }}</td>
                              <td>{{ item.count }}</td>
                              <td class="muted">{{ item.schedule }}</td>
                              <td class="muted">{{ item.left }}</td>
                              <td><button type="button" role="switch" :aria-checked="item.enabled" class="switch !h-[15px] !w-[30px]" :class="{ on: item.enabled }" @click="item.enabled = !item.enabled"><i></i></button></td>
                            </tr>
                          </tbody>
                        </table></div>
                      </template>

                      <template v-else-if="m.key === 'exchange'">
                        <div class="mc-table-scroll"><table class="mc-table">
                          <thead><tr><th>物品</th><th style="width: 112px">渠道</th><th style="width: 82px">倒计时</th><th style="width: 58px">启用</th></tr></thead>
                          <tbody>
                            <tr v-for="(item, ii) in m.exchange.items" :key="ii">
                              <td>{{ item.prop }}</td>
                              <td>
                                <select v-model="item.channel" class="mini-select !w-full"><option value="market">集市</option><option value="ammo">子弹</option></select>
                              </td>
                              <td class="muted">{{ item.left }}</td>
                              <td><button type="button" role="switch" :aria-checked="item.enabled" class="switch !h-[15px] !w-[30px]" :class="{ on: item.enabled }" @click="item.enabled = !item.enabled"><i></i></button></td>
                            </tr>
                          </tbody>
                        </table></div>
                      </template>

                      <template v-else-if="m.key === 'warehouse'">
                        <div class="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                          <span>已用 <b class="text-slate-800">{{ m.warehouse.used }}</b> / {{ m.warehouse.total }}</span>
                          <span>占比 <b :style="{ color: ratioColor(m.warehouse.pct) }">{{ m.warehouse.pct }}%</b></span>
                        </div>
                        <div class="warehouse-bar mt-2"><span :style="{ width: m.warehouse.pct + '%', background: ratioColor(m.warehouse.pct) }"></span></div>
                        <p class="mc-foot">数据更新于 11-20 14:30</p>
                      </template>
                    </div>
                  </section>
                </div>

                <div v-else class="mod-empty">
                  <span class="mod-empty-icon">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
                    </svg>
                  </span>
                  <p class="mod-empty-title">还没有账号模块</p>
                  <p class="mod-empty-desc">添加常用模块，或从其他账号同步已有配置。模块只改执行内容，不影响账号令牌配置。</p>
                  <div class="flex flex-wrap justify-center gap-2">
                    <button type="button" class="el-btn el-btn-primary" @click="openAddModule">+ 添加模块</button>
                    <button type="button" class="el-btn" @click="syncFromOther">从其他账号同步</button>
                  </div>
                </div>
              </section>
            </template>

            <div v-else class="acc-empty">
              <p class="text-sm font-medium text-slate-800">该设备还没有账号</p>
              <p class="mt-1 text-[12px] leading-5 text-slate-500">账号是执行单位，一个号对应一份令牌；设备作为执行载体。</p>
              <button type="button" class="el-btn el-btn-primary mt-4" @click="openAddAccount(selectedDevice)">+ 添加账号</button>
            </div>
          </main>
        </div>

        <!-- 业务状态 -->
        <div v-else-if="activeTab === 'status'" class="status-page">
          <div class="status-banner">
            <div>
              <h2>业务状态</h2>
              <p>设备中控 · 卡片布局 · 演示数据</p>
            </div>
            <div class="banner-actions">
              <span class="hidden text-[11px] text-slate-400 md:inline">刷新于 {{ refreshLabel }}</span>
              <button type="button" class="el-btn" @click="showTokens = true">令牌 <b class="text-[#2f6bff]">{{ availableTokens }}</b></button>
              <button type="button" class="el-btn el-btn-primary" @click="refresh">刷新</button>
            </div>
          </div>

          <section class="cm-toolbar-card">
            <div class="cm-toolbar-head">
              <div class="cm-toolbar-icon" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none"><rect x="2.5" y="3.5" width="15" height="10" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M7 16.5h6M10 13.5v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              </div>
              <div>
                <div class="cm-toolbar-title">设备中控</div>
                <div class="cm-toolbar-sub">集中展示设备、部门任务与资产数据，支持实时刷新</div>
              </div>
            </div>
            <div class="cm-filter-row">
              <label class="cm-search">
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7.2" cy="7.2" r="4.5" stroke="currentColor" stroke-width="1.4"/><path d="m10.6 10.6 3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
                <input v-model.trim="statusKeyword" placeholder="搜索设备名称、设备 ID、账号..." aria-label="搜索设备名称、设备 ID、账号" />
              </label>
              <div class="cm-sort-group">
                <span class="cm-sort-label">排序</span>
                <div class="cm-sort-options">
                  <button v-for="opt in statusSortOptions" :key="opt.value" type="button" :class="{ active: statusSort === opt.value }" @click="statusSort = opt.value">{{ opt.label }}</button>
                </div>
              </div>
            </div>
          </section>

          <section class="cm-summary-card">
            <div class="cm-summary-left">
              <div class="cm-summary-title">设备汇总</div>
              <div class="cm-summary-chips">
                <div class="cm-summary-group">
                  <span class="cm-summary-group-label">设备信息</span>
                  <span class="cm-summary-chip">设备 <b>{{ statusSummary.devices }}</b> 台</span>
                  <span class="cm-summary-chip is-online">在线 <b>{{ statusSummary.online }}</b> 台</span>
                </div>
                <div class="cm-summary-group">
                  <span class="cm-summary-group-label">账号信息</span>
                  <span class="cm-summary-chip">账号 <b>{{ statusSummary.accounts }}</b> 个</span>
                  <span v-if="statusSummary.abnormal" class="cm-summary-chip is-warn">异常 <b>{{ statusSummary.abnormal }}</b> 个</span>
                </div>
              </div>
            </div>
            <div class="cm-summary-right">
              <div class="cm-summary-stat is-havoc"><span>哈夫币</span><b>{{ fmtNum(statusSummary.havoc) }}M</b></div>
              <div class="cm-summary-stat is-assets"><span>总资产</span><b>{{ fmtNum(statusSummary.assets) }}M</b></div>
            </div>
          </section>

          <section class="cm-list-card">
            <div class="cm-list-head">
              <div class="cm-list-head-left">
                <div class="cm-list-title">我的设备 <span class="cm-list-count">{{ totalAccounts }} 个账号</span></div>
                <div v-if="consoleView === 'devices'" class="cm-layout-toggle" role="group" aria-label="设备视图布局">
                  <button type="button" :class="{ active: deviceLayout === 'cards' }" @click="deviceLayout = 'cards'">
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="9" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" stroke-width="1.3"/></svg>卡片
                  </button>
                  <button type="button" :class="{ active: deviceLayout === 'rows' }" @click="deviceLayout = 'rows'">
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 4.2h10M3 8h10M3 11.8h10" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>横排
                  </button>
                </div>
              </div>
              <div class="cm-tabs">
                <button type="button" :class="{ active: consoleView === 'devices' }" @click="consoleView = 'devices'">
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="2" y="2.5" width="12" height="8" rx="1.5" stroke="currentColor" stroke-width="1.3"/><path d="M5.5 13h5M8 10.5V13" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>设备视图
                </button>
                <button type="button" :class="{ active: consoleView === 'accounts' }" @click="openAllAccounts">
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="5.2" r="2.4" stroke="currentColor" stroke-width="1.3"/><path d="M3.3 13c.4-2.3 2.1-3.5 4.7-3.5s4.3 1.2 4.7 3.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>账号视图
                </button>
              </div>
            </div>

            <template v-if="consoleView === 'devices'">
              <div v-if="visibleDeviceSummaries.length && deviceLayout === 'cards'" class="cm-grid">
                <article v-for="item in visibleDeviceSummaries" :key="item.device.id" class="cm-device-card">
                  <div class="cm-card-head">
                    <div class="cm-card-head-left">
                      <span class="cm-device-dot" :class="item.dot"></span>
                      <span class="cm-device-name">{{ item.device.name }}</span>
                      <button type="button" class="cm-icon-btn" title="复制设备 ID" aria-label="复制设备 ID" @click="copyDeviceId(item.device)">
                        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="5.2" y="5.2" width="8" height="8" rx="1.4" stroke="currentColor" stroke-width="1.2"/><path d="M3 10.2V3.8A1.3 1.3 0 0 1 4.3 2.5h6.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
                      </button>
                    </div>
                    <span class="cm-status-pill" :class="item.statusTone">{{ item.statusText }}</span>
                  </div>

                  <div class="cm-card-tags">
                    <span class="cm-model-chip">{{ item.device.meta.os }} · {{ item.device.meta.model }}</span>
                    <span class="cm-hw-chip">{{ item.device.meta.version }}</span>
                    <span class="cm-hw-chip">{{ heartbeatText(item.device) }}</span>
                  </div>

                  <div class="cm-meta">
                    <div class="cm-meta-row">
                      <span>设备 ID</span>
                      <span class="cm-mono">{{ item.device.key }}</span>
                      <button type="button" class="cm-link-btn" @click="openDeviceAccounts(item.device.id)">{{ item.accounts }} 个账号 · 查看</button>
                      <span v-if="item.abnormal" class="cm-warn-tag">异常 {{ item.abnormal }}</span>
                    </div>
                  </div>

                  <div class="cm-dept-block">
                    <div class="cm-block-label">
                      <span>部门制造任务</span>
                      <span v-if="item.deptAccount" class="cm-dept-acc">{{ item.deptAccount }} · 进行中最早到期</span>
                    </div>
                    <div class="cm-dept-grid">
                      <div v-for="d in item.deptTasks" :key="d.label" class="cm-dept-item" :class="{ 'is-empty': d.status === '空闲' || d.status === '—' }">
                        <div class="cm-dept-top"><span>{{ d.label }}</span><span>{{ d.remain }}</span></div>
                        <div class="cm-dept-product">{{ d.product }}</div>
                        <em>{{ d.status }}</em>
                      </div>
                    </div>
                  </div>

                  <div class="cm-asset-grid">
                    <div class="cm-asset-box is-havoc"><span>哈夫币</span><b>{{ fmtNum(item.havoc) }}M</b><small>仓库最高 {{ item.ratioMax }}%</small></div>
                    <div class="cm-asset-box is-total"><span>总资产</span><b>{{ fmtNum(item.assets) }}M</b><small>{{ item.accounts }} 个账号合计</small></div>
                  </div>

                  <div class="cm-hw-strip">
                    <div v-for="m in item.metrics" :key="m.label" class="cm-hw-metric" :class="'is-' + m.level">
                      <div class="cm-hw-metric-top"><span>{{ m.label }}</span><b>{{ m.value }}</b></div>
                      <span class="cm-meter"><i :style="{ width: m.pct + '%' }"></i></span>
                    </div>
                  </div>
                </article>
              </div>

              <div v-else-if="visibleDeviceSummaries.length" class="cm-rows">
                <div v-for="item in visibleDeviceSummaries" :key="item.device.id" class="cm-device-row" @click="openDeviceAccounts(item.device.id)">
                  <span class="cm-device-dot" :class="item.dot"></span>
                  <div class="cm-row-title"><b>{{ item.device.name }}</b><small>{{ item.accounts }} 个账号 · {{ heartbeatText(item.device) }}</small></div>
                  <div class="cm-row-chips">
                    <span>{{ item.device.meta.os }} · {{ item.device.meta.model }}</span>
                    <span>电量 {{ item.device.meta.battery }}%{{ item.device.meta.charging ? ' ⚡' : '' }}</span>
                    <span>哈夫币 {{ fmtNum(item.havoc) }}M</span>
                    <span>总资产 {{ fmtNum(item.assets) }}M</span>
                  </div>
                  <span class="cm-status-pill" :class="item.statusTone">{{ item.statusText }}</span>
                  <button type="button" class="el-btn" @click.stop="cloudControl(item.device)">云控</button>
                </div>
              </div>
              <div v-else class="cm-empty">未找到匹配的设备，请调整搜索条件</div>
            </template>

            <template v-else>
              <div v-if="statusDeviceFilter" class="cm-filter-note">
                当前仅看 <b>{{ statusDeviceKey }}</b> 的账号
                <button type="button" class="el-btn-text" @click="statusDeviceFilter = null">查看全部</button>
              </div>
              <div class="table-scroll cm-account-table">
                <table class="biz-table ungrouped-table">
                  <colgroup>
                    <col style="width: 24px" /><col style="width: 100px" /><col style="width: 52px" /><col style="width: 100px" /><col style="width: 42px" /><col style="width: 64px" /><col style="width: 76px" /><col style="width: 50px" /><col style="width: 60px" /><col style="width: 82px" /><col style="width: 82px" /><col style="width: 78px" /><col style="width: 96px" /><col style="width: 168px" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th></th><th>设备</th><th>账号类型</th><th>账号</th><th>序号</th><th>状态</th><th>角色名</th>
                      <th><button type="button" class="th-sort" @click="setSort('level')">等级 <i>{{ sortMark('level') }}</i></button></th>
                      <th>段位</th>
                      <th><button type="button" class="th-sort" @click="setSort('havoc')">哈夫币(M) <i>{{ sortMark('havoc') }}</i></button></th>
                      <th><button type="button" class="th-sort" @click="setSort('assets')">总资产(M) <i>{{ sortMark('assets') }}</i></button></th>
                      <th><button type="button" class="th-sort" @click="setSort('ratio')">仓库占比 <i>{{ sortMark('ratio') }}</i></button></th>
                      <th>更新时间</th><th>账号时效</th>
                    </tr>
                  </thead>
                  <tbody>
                    <template v-for="account in visibleStatusAccounts" :key="account.id">
                      <tr class="data-row" :class="{ 'is-off': !account.enabled }" @click="toggleRow(account.id)">
                        <td><span class="row-chevron" :class="{ open: isRowExpanded(account.id) }">▸</span></td>
                        <td class="mono">{{ deviceKeyOf(account) }}</td>
                        <td><span class="el-tag" :class="account.type === 'QQ' ? 'tag-primary' : 'tag-success'">{{ account.type }}</span></td>
                        <td class="mono">{{ displayAccount(account) }}</td>
                        <td class="muted">{{ String(account.seq).padStart(2, '0') }}</td>
                        <td><span class="status-dot" :class="accountStatusClass(account.status)"></span>{{ account.status }}</td>
                        <td>{{ account.charName }}</td>
                        <td>Lv.{{ account.level }}</td>
                        <td>{{ account.rank }}</td>
                        <td class="num">{{ fmtNum(account.havoc) }}</td>
                        <td class="num">{{ fmtNum(account.assets) }}</td>
                        <td>
                          <span class="ratio-cell">
                            <span class="mini-progress"><span :style="{ width: account.ratio + '%', background: ratioColor(account.ratio) }"></span></span>
                            <span :style="{ color: ratioColor(account.ratio) }">{{ account.ratio }}%</span>
                          </span>
                        </td>
                        <td class="muted">{{ account.updated }}</td>
                        <td>
                          <span class="el-tag" :class="licenseClass(account.license)">{{ account.license }}</span>
                          <span class="ml-1 text-[10px] text-slate-400">{{ shortDate(account.expire) }}</span>
                          <button type="button" class="el-btn-text ml-1" @click.stop="openRenew(account)">续期</button>
                        </td>
                      </tr>
                      <tr v-if="isRowExpanded(account.id)" class="expand-row">
                        <td colspan="14">
                          <div class="expand-inner">
                            <span class="text-[11px] font-semibold text-slate-500">生产物品</span>
                            <span v-for="(p, pi) in account.produce" :key="pi" class="produce-chip" :class="{ done: p.status === '已完成' }">
                              {{ p.name }} · {{ p.status }}<template v-if="p.left !== '—'"> · 剩余 {{ p.left }}</template>
                            </span>
                            <span class="ml-auto text-[10px] text-slate-400">设备 {{ deviceKeyOf(account) }} · 数据更新于 {{ account.updated }}</span>
                          </div>
                        </td>
                      </tr>
                    </template>
                  </tbody>
                </table>
              </div>
            </template>
          </section>

          <div class="cm-total-bar">
            <span>全部合计：哈夫币 <b>{{ fmtNum(totalHavoc) }}</b> M · 总资产 <b>{{ fmtNum(totalAssets) }}</b> M</span>
            <span class="text-[11px] text-slate-400">{{ totalAccounts }} 个账号 · {{ groupedDevices.length }} 台设备 · 在线 {{ onlineDevices }}/{{ groupedDevices.length }}</span>
          </div>
        </div>

        <!-- 业务趋势 -->
        <div v-else class="status-page trend-page">
          <div class="status-banner">
            <div>
              <h2>业务趋势</h2>
              <p>近 7 / 30 天每日快照 · 哈夫币与总资产变化</p>
            </div>
            <div class="banner-actions">
              <span class="hidden text-[11px] text-slate-400 md:inline">刷新于 {{ refreshLabel }}</span>
              <button type="button" class="el-btn el-btn-primary" @click="refresh">刷新</button>
            </div>
          </div>

          <!-- 业务趋势 -->
          <section class="trend-card">
            <div class="trend-head justify-end">
              <div class="trend-range">
                <button v-for="opt in trendRangeOptions" :key="opt.value" type="button" :class="{ active: trendRange === opt.value }" @click="trendRange = opt.value">{{ opt.label }}</button>
              </div>
            </div>
            <div class="trend-kpis">
              <div class="trend-kpi is-blue"><span>哈夫币 · 近 {{ trendDays }} 天累计增长</span><b>+{{ fmtNum(trendStats.havocGrowth) }}M</b><small>日均 +{{ fmtNum(trendStats.havocAvg) }}M</small></div>
              <div class="trend-kpi is-teal"><span>总资产 · 近 {{ trendDays }} 天累计增长</span><b>+{{ fmtNum(trendStats.assetsGrowth) }}M</b><small>日均 +{{ fmtNum(trendStats.assetsAvg) }}M</small></div>
              <div class="trend-kpi is-amber"><span>仓库平均占比</span><b>{{ trendStats.ratioAvg }}%</b><small>{{ statusSummary.online }}/{{ statusSummary.devices }} 台设备在线</small></div>
            </div>
            <div class="trend-chart">
              <div class="trend-legend"><span><i class="is-blue"></i>哈夫币</span><span><i class="is-teal"></i>总资产</span></div>
              <svg :viewBox="`0 0 ${trendChart.width} ${trendChart.height}`" role="img" aria-label="近期哈夫币与总资产变化趋势">
                <defs>
                  <linearGradient id="trendHavocFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6bff" stop-opacity=".22"/><stop offset="1" stop-color="#2f6bff" stop-opacity="0"/></linearGradient>
                  <linearGradient id="trendAssetsFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1aa88a" stop-opacity=".18"/><stop offset="1" stop-color="#1aa88a" stop-opacity="0"/></linearGradient>
                </defs>
                <g v-for="tick in trendChart.yTicks" :key="tick.y">
                  <line :x1="trendChart.left" :x2="trendChart.width - trendChart.right" :y1="tick.y" :y2="tick.y" stroke="#e9eef6" stroke-dasharray="3 4" />
                  <text :x="trendChart.left - 8" :y="tick.y + 3" text-anchor="end" class="trend-axis-text">{{ tick.label }}</text>
                </g>
                <polygon :points="trendChart.havocArea" fill="url(#trendHavocFill)" />
                <polygon :points="trendChart.assetsArea" fill="url(#trendAssetsFill)" />
                <polyline :points="trendChart.havocPoints" fill="none" stroke="#2f6bff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                <polyline :points="trendChart.assetsPoints" fill="none" stroke="#1aa88a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                <circle :cx="trendChart.lastHavoc[0]" :cy="trendChart.lastHavoc[1]" r="3.5" fill="#fff" stroke="#2f6bff" stroke-width="2" />
                <circle :cx="trendChart.lastAssets[0]" :cy="trendChart.lastAssets[1]" r="3.5" fill="#fff" stroke="#1aa88a" stroke-width="2" />
                <text v-for="tick in trendChart.xTicks" :key="tick.label + tick.x" :x="tick.x" :y="trendChart.height - 7" text-anchor="middle" class="trend-axis-text">{{ tick.label }}</text>
              </svg>
            </div>
          </section>
        </div>

        <div v-if="toastMsg" class="demo-toast">{{ toastMsg }}</div>
      </div>

      <p class="mt-4 text-[12px] leading-6 text-slate-400">
        界面按 AZ 管理台的业务配置、业务状态与业务趋势三屏还原，账号、角色与数值均为演示数据；页面操作仅在本地生效，不会写入真实管理台。
      </p>
    </div>

    <!-- 新增账号 -->
    <div v-if="showAddAccount" class="modal-mask" @click.self="showAddAccount = false">
      <div class="modal-panel">
        <div class="modal-head">
          <div><h3>新增账号</h3><p>账号是执行单位，一个号对应一份令牌。</p></div>
          <button type="button" class="modal-close" @click="showAddAccount = false">×</button>
        </div>
        <div class="modal-body">
          <label class="form-row"><span>设备</span>
            <select v-model="addForm.deviceId" class="form-control" @change="addForm.copyFrom = ''">
              <option v-for="d in devices.filter((x) => x.approval === 'approved')" :key="d.id" :value="d.id">{{ d.name === d.key ? d.name : `${d.name} · ${d.key}` }}</option>
            </select>
          </label>
          <div class="form-row"><span>类型</span>
            <div class="segmented">
              <button v-for="t in ['QQ', '微信']" :key="t" type="button" :class="{ active: addForm.type === t }" @click="addForm.type = t as 'QQ' | '微信'">{{ t }}</button>
            </div>
          </div>
          <label class="form-row"><span>账号</span><input v-model.trim="addForm.number" class="form-control" placeholder="输入 QQ 号或微信号" /></label>
          <label class="form-row"><span>复制配置</span>
            <select v-model="addForm.copyFrom" class="form-control">
              <option value="">不复制，使用默认模块</option>
              <option v-for="a in copyCandidates" :key="a.id" :value="a.id">{{ a.type }}：{{ displayAccount(a) }}（{{ a.modules.length }} 个模块）</option>
            </select>
          </label>
          <div class="form-row"><span>启用</span>
            <button type="button" role="switch" :aria-checked="addForm.enabled" class="switch" :class="{ on: addForm.enabled }" @click="addForm.enabled = !addForm.enabled"><i></i></button>
            <span class="text-[12px] text-slate-500">添加后立即参与执行</span>
          </div>
          <p v-if="addError" class="text-[12px] text-red-600">{{ addError }}</p>
        </div>
        <div class="modal-foot">
          <button type="button" class="el-btn" @click="showAddAccount = false">取消</button>
          <button type="button" class="el-btn el-btn-primary" @click="confirmAddAccount">确认添加</button>
        </div>
      </div>
    </div>

    <!-- 添加模块 -->
    <div v-if="showAddModule" class="modal-mask" @click.self="showAddModule = false">
      <div class="modal-panel">
        <div class="modal-head">
          <div><h3>添加模块</h3><p>模块只改执行内容，按账号按需启用，不影响账号令牌配置。</p></div>
          <button type="button" class="modal-close" @click="showAddModule = false">×</button>
        </div>
        <div class="modal-body !py-2">
          <button v-for="item in availableModules" :key="item.key" type="button" class="module-cand" @click="addModule(item.key)">
            <span class="flex-1 text-left"><b>{{ item.label }}</b><small>{{ item.desc }}</small></span>
            <span class="el-btn-text">添加</span>
          </button>
          <p v-if="!availableModules.length" class="py-6 text-center text-[12px] text-slate-400">当前账号已添加全部模块</p>
        </div>
        <div class="modal-foot">
          <button type="button" class="el-btn" @click="syncFromOther">从其他账号同步</button>
          <button type="button" class="el-btn el-btn-primary" @click="showAddModule = false">完成</button>
        </div>
      </div>
    </div>

    <!-- 删除账号 -->
    <div v-if="deleteTarget" class="modal-mask" @click.self="deleteTarget = null">
      <div class="modal-panel !w-[420px]">
        <div class="modal-head"><div><h3>删除账号</h3><p>账号与模块配置会从管理台移除。</p></div><button type="button" class="modal-close" @click="deleteTarget = null">×</button></div>
        <div class="modal-body"><p class="text-[13px] leading-6 text-slate-600">确认删除 <b>{{ deleteTarget.type }}：{{ displayAccount(deleteTarget) }}</b>？令牌与执行会同时停止，此操作不可撤销。</p></div>
        <div class="modal-foot"><button type="button" class="el-btn" @click="deleteTarget = null">取消</button><button type="button" class="el-btn el-btn-danger" @click="confirmDeleteAccount">删除账号</button></div>
      </div>
    </div>

    <!-- 令牌续期 -->
    <div v-if="renewTarget" class="modal-mask" @click.self="renewTarget = null">
      <div class="modal-panel !w-[520px]">
        <div class="modal-head"><div><h3>令牌续期</h3><p>令牌续期只延长有效期，账号、设备与模块配置原样保留。</p></div><button type="button" class="modal-close" @click="renewTarget = null">×</button></div>
        <div class="modal-body">
          <div class="renew-grid">
            <div><span>账号</span><b>{{ renewTarget.type }}：{{ displayAccount(renewTarget) }}</b></div>
            <div><span>当前状态</span><span class="el-tag" :class="licenseClass(renewTarget.license)">{{ renewTarget.license }}</span></div>
            <div><span>当前到期</span><b>{{ renewTarget.expire }}</b></div>
            <div><span>可用令牌</span><b class="text-[#2f6bff]">{{ availableTokens }}</b></div>
          </div>
          <p class="mt-4 text-[12px] font-medium text-slate-700">选择续期时长</p>
          <div class="renew-options">
            <button v-for="opt in renewOptions" :key="opt.days" type="button" class="renew-option" :class="{ active: renewDays === opt.days }" @click="renewDays = opt.days">
              <b>{{ opt.label }}</b><span>消耗 {{ opt.days }} 枚令牌</span>
            </button>
          </div>
          <p class="mt-3 text-[12px] text-slate-500">续期后到期：<b class="text-slate-800">{{ renewPreview }}</b></p>
          <p class="mt-2 text-[11px] leading-5 text-slate-400">令牌有效期在开通时确定，设备离线同样按同一到期时间生效；令牌续期后恢复执行。</p>
        </div>
        <div class="modal-foot"><button type="button" class="el-btn" @click="renewTarget = null">取消</button><button type="button" class="el-btn el-btn-primary" @click="confirmRenew">确认续期</button></div>
      </div>
    </div>

    <!-- 令牌 -->
    <div v-if="showTokens" class="modal-mask" @click.self="showTokens = false">
      <div class="modal-panel !w-[480px]">
        <div class="modal-head"><div><h3>令牌</h3><p>令牌用于令牌续期，演示环境不产生实际消耗。</p></div><button type="button" class="modal-close" @click="showTokens = false">×</button></div>
        <div class="modal-body">
          <div class="token-stats">
            <div><b>{{ availableTokens }}</b><span>可用令牌</span></div>
            <div><b>{{ usedTokens }}</b><span>本月已用</span></div>
            <div><b>{{ expiringAccounts.length }}</b><span>7 天内到期</span></div>
          </div>
          <p class="mt-4 text-[12px] font-medium text-slate-700">即将到期</p>
          <div class="mt-2 divide-y divide-slate-100 rounded-lg border border-slate-200">
            <div v-for="a in expiringAccounts" :key="a.id" class="flex items-center justify-between gap-3 px-3 py-2 text-[12px]">
              <span>{{ a.type }}：{{ displayAccount(a) }}</span>
              <span class="text-slate-400">{{ shortDate(a.expire) }}</span>
              <button type="button" class="el-btn-text" @click="showTokens = false; openRenew(a)">续期</button>
            </div>
          </div>
        </div>
        <div class="modal-foot"><button type="button" class="el-btn el-btn-primary" @click="showTokens = false">知道了</button></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import PageHero from '@/components/PageHero.vue'

type TabKey = 'config' | 'status' | 'trend'
type Trigger = 'follow' | 'auto' | 'exclusive'
type ModuleKey = 'profile' | 'afk' | 'produce' | 'sell' | 'buy' | 'stock' | 'exchange' | 'warehouse'
type AccountStatus = '运行中' | '挂机中' | '空闲' | '异常' | '已停用'
type LicenseStatus = '有效' | '即将到期' | '已到期'

interface ModuleCfg {
  key: ModuleKey
  enabled: boolean
  priority: number
  trigger: Trigger
  scope?: 'device'
  [key: string]: any
}

interface ProduceItem { name: string; status: string; left: string }

interface Account {
  id: string
  deviceId: string
  type: 'QQ' | '微信'
  account: string
  seq: number
  enabled: boolean
  status: AccountStatus
  charName: string
  level: number
  rank: string
  havoc: number
  assets: number
  ratio: number
  updated: string
  license: LicenseStatus
  expire: string
  modules: ModuleCfg[]
  produce: ProduceItem[]
}

interface Device {
  id: string
  key: string
  name: string
  group: string
  enabled: boolean
  online: boolean
  heartbeatSec: number
  approval: 'approved' | 'pending'
  meta: { os: string; model: string; version: string; battery: number; charging: boolean; temp: number; memory: number; disk: number }
  accounts: Account[]
}

const tabs: { key: TabKey; label: string }[] = [
  { key: 'config', label: '业务配置' },
  { key: 'status', label: '业务状态' },
  { key: 'trend', label: '业务趋势' },
]

const activeTab = ref<TabKey>('config')
const refreshedAt = ref(new Date())
const toastMsg = ref('')
let toastTimer: ReturnType<typeof setTimeout> | undefined

const refreshLabel = computed(() => {
  const t = refreshedAt.value
  return `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}:${String(t.getSeconds()).padStart(2, '0')}`
})

function notify(message: string) {
  toastMsg.value = message
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toastMsg.value = ''), 2600)
}

function refresh() {
  refreshedAt.value = new Date()
  notify('已刷新演示数据')
}

const moduleMeta: Record<ModuleKey, { label: string; desc: string; priority: number }> = {
  profile: { label: '信息', desc: '角色名、等级、段位与资产采集', priority: 10 },
  afk: { label: '挂机', desc: '自动对局、冷却与执行时段', priority: 120 },
  produce: { label: '生产', desc: '特勤部门产物与制造队列', priority: 80 },
  sell: { label: '出售', desc: '集市上架与最低门槛控制', priority: 60 },
  buy: { label: '采购', desc: '按目标库存补货，限制最高上限', priority: 40 },
  stock: { label: '库存', desc: '定时盘点仓库物品数量', priority: 30 },
  exchange: { label: '兑换', desc: '按渠道把物品兑换成资源', priority: 50 },
  warehouse: { label: '仓库', desc: '设备级仓库容量与占用', priority: 200 },
}

function makeModule(key: ModuleKey): ModuleCfg {
  const base: ModuleCfg = { key, enabled: true, priority: moduleMeta[key].priority, trigger: 'follow' }
  if (key === 'warehouse') base.scope = 'device'
  if (key === 'afk') {
    base.afk = {
      totalGames: 36,
      lastResult: '撤离成功',
      cooldown: 60,
      passport: { exp: 12800, max: 16000 },
      windows: [{ start: '22:00', end: '08:00' }],
    }
  }
  if (key === 'produce') {
    base.produce = {
      items: [
        { dept: '技术中心', prop: '共振人体工程握把', name: '共振人体工程握把', status: '制造中', left: '02:41', enabled: true },
        { dept: '工作台', prop: '5.7x28mm SS190', name: '5.7x28mm SS190', status: '排队中', left: '—', enabled: true },
        { dept: '制药台', prop: '战地医疗箱', name: '战地医疗箱', status: '制造中', left: '00:58', enabled: true },
        { dept: '防具台', prop: '精英防弹背心', name: '精英防弹背心', status: '空闲', left: '—', enabled: true },
      ],
    }
  }
  if (key === 'sell') {
    base.sell = {
      items: [
        { prop: '共振人体工程握把', mode: 'market', price: 24800, enabled: true },
        { prop: '5.56x45mm M995', mode: 'market', price: 1800, enabled: true },
      ],
    }
  }
  if (key === 'buy') {
    base.buy = {
      items: [
        { prop: '5.45x39mm BS', current: 12, target: 40, maxPrice: 820, schedule: '每2小时', enabled: true },
        { prop: '无菌敷料包', current: 3, target: 10, maxPrice: 4200, schedule: '每6小时', enabled: true },
      ],
    }
  }
  if (key === 'stock') {
    base.stock = { items: [{ prop: '金条', count: 18, schedule: '每6小时', left: '03:12', enabled: true }] }
  }
  if (key === 'exchange') {
    base.exchange = { items: [{ prop: '曼德尔砖', channel: 'market', left: '01:20', enabled: true }] }
  }
  if (key === 'warehouse') {
    base.warehouse = { used: 248, total: 400, pct: 62 }
  }
  return base
}

function makeAccount(base: Omit<Account, 'modules' | 'produce'>, moduleKeys: ModuleKey[]): Account {
  return {
    ...base,
    modules: moduleKeys.map(makeModule),
    produce: [
      { name: '共振人体工程握把', status: '制造中', left: '02:41' },
      { name: '5.7x28mm SS190', status: '排队中', left: '—' },
      { name: '战地医疗箱', status: '已完成', left: '×12' },
      { name: '精英防弹背心', status: '空闲', left: '—' },
    ],
  }
}

const devices = reactive<Device[]>([
  {
    id: 'd1', key: 'my_device1', name: 'my_device1', group: '门店 A', enabled: true, online: true, heartbeatSec: 8, approval: 'approved',
    meta: { os: 'Android 14', model: '小米 14', version: 'v1.0.0(3f8a21c)', battery: 86, charging: true, temp: 31, memory: 62, disk: 71 },
    accounts: [
      makeAccount({ id: 'a1', deviceId: 'd1', type: 'QQ', account: '124578963', seq: 1, enabled: true, status: '运行中', charName: '林深', level: 62, rank: '钻石Ⅱ', havoc: 428.6, assets: 1286.3, ratio: 62, updated: '11-20 14:32', license: '有效', expire: '2026-12-05 18:00' }, ['profile', 'produce', 'sell', 'warehouse']),
      makeAccount({ id: 'a2', deviceId: 'd1', type: '微信', account: 'wxid_lxy8821', seq: 2, enabled: true, status: '运行中', charName: '陈默', level: 58, rank: '铂金Ⅰ', havoc: 312.4, assets: 942.8, ratio: 48, updated: '11-20 14:28', license: '即将到期', expire: '2026-11-23 12:00' }, ['profile', 'produce', 'sell']),
      makeAccount({ id: 'a3', deviceId: 'd1', type: 'QQ', account: '369258147', seq: 3, enabled: false, status: '已停用', charName: '周野', level: 41, rank: '黄金Ⅲ', havoc: 88.2, assets: 265.9, ratio: 31, updated: '11-19 22:10', license: '已到期', expire: '2026-11-18 09:00' }, ['profile']),
    ],
  },
  {
    id: 'd2', key: 'my_device2', name: 'my_device2', group: '门店 A', enabled: true, online: true, heartbeatSec: 34, approval: 'approved',
    meta: { os: 'Android 13', model: 'Redmi K70', version: 'v1.0.0(3f8a21c)', battery: 72, charging: false, temp: 34, memory: 71, disk: 64 },
    accounts: [
      makeAccount({ id: 'b1', deviceId: 'd2', type: 'QQ', account: '741852963', seq: 1, enabled: true, status: '空闲', charName: '苏晚', level: 66, rank: '钻石Ⅰ', havoc: 501.2, assets: 1533.6, ratio: 70, updated: '11-20 14:31', license: '即将到期', expire: '2026-11-22 20:00' }, ['profile', 'produce', 'sell', 'warehouse']),
      makeAccount({ id: 'b2', deviceId: 'd2', type: '微信', account: 'wxid_sjz_009', seq: 2, enabled: true, status: '运行中', charName: '陆行', level: 55, rank: '铂金Ⅱ', havoc: 288.3, assets: 864.2, ratio: 45, updated: '11-20 14:20', license: '有效', expire: '2026-12-11 10:00' }, ['profile', 'produce']),
      makeAccount({ id: 'b3', deviceId: 'd2', type: 'QQ', account: '159357486', seq: 3, enabled: true, status: '异常', charName: '江屿', level: 49, rank: '铂金Ⅲ', havoc: 196.7, assets: 602.5, ratio: 52, updated: '11-20 13:58', license: '有效', expire: '2026-12-18 15:00' }, ['profile', 'sell']),
    ],
  },
  {
    id: 'd3', key: 'my_device3', name: 'my_device3', group: '门店 B', enabled: true, online: false, heartbeatSec: 999, approval: 'pending',
    meta: { os: 'Android 14', model: '一加 12', version: '待接入', battery: 0, charging: false, temp: 0, memory: 0, disk: 0 },
    accounts: [],
  },
  {
    id: 'd4', key: 'my_device4', name: 'my_device4', group: '门店 B', enabled: true, online: true, heartbeatSec: 12, approval: 'approved',
    meta: { os: 'Android 14', model: '小米 14 Pro', version: 'v1.0.0(9b2ce71)', battery: 94, charging: true, temp: 29, memory: 54, disk: 58 },
    accounts: [
      makeAccount({ id: 'c1', deviceId: 'd4', type: 'QQ', account: '852741963', seq: 1, enabled: true, status: '运行中', charName: '顾北', level: 60, rank: '钻石Ⅲ', havoc: 402.1, assets: 1198.4, ratio: 58, updated: '11-20 14:33', license: '有效', expire: '2026-12-02 09:00' }, ['profile', 'produce', 'sell', 'warehouse']),
      makeAccount({ id: 'c2', deviceId: 'd4', type: '微信', account: 'wxid_blue77', seq: 2, enabled: true, status: '运行中', charName: '沈知', level: 57, rank: '铂金Ⅰ', havoc: 276.9, assets: 812.7, ratio: 41, updated: '11-20 14:27', license: '有效', expire: '2026-12-09 17:00' }, ['profile', 'produce']),
      makeAccount({ id: 'c3', deviceId: 'd4', type: 'QQ', account: '963852741', seq: 3, enabled: false, status: '已停用', charName: '韩川', level: 38, rank: '黄金Ⅱ', havoc: 61.5, assets: 188.3, ratio: 27, updated: '11-19 18:45', license: '已到期', expire: '2026-11-19 10:00' }, ['profile']),
    ],
  },
  {
    id: 'd5', key: 'my_device5', name: 'my_device5', group: '测试组', enabled: true, online: false, heartbeatSec: 128, approval: 'approved',
    meta: { os: 'Android 13', model: '真我 GT5', version: 'v1.0.0(3f8a21c)', battery: 41, charging: false, temp: 36, memory: 78, disk: 83 },
    accounts: [
      makeAccount({ id: 'e1', deviceId: 'd5', type: 'QQ', account: '321654987', seq: 1, enabled: true, status: '运行中', charName: '许星河', level: 64, rank: '钻石Ⅱ', havoc: 455.8, assets: 1362.9, ratio: 66, updated: '11-20 14:05', license: '有效', expire: '2026-12-15 12:00' }, ['profile', 'produce', 'sell', 'warehouse']),
      makeAccount({ id: 'e2', deviceId: 'd5', type: '微信', account: 'wxid_test01', seq: 2, enabled: true, status: '空闲', charName: '叶青', level: 52, rank: '铂金Ⅲ', havoc: 231.4, assets: 704.8, ratio: 39, updated: '11-20 14:02', license: '即将到期', expire: '2026-11-24 08:00' }, ['profile', 'produce']),
      makeAccount({ id: 'e3', deviceId: 'd5', type: 'QQ', account: '654987321', seq: 3, enabled: true, status: '运行中', charName: '温言', level: 59, rank: '钻石Ⅳ', havoc: 366.2, assets: 1089.5, ratio: 54, updated: '11-20 14:12', license: '有效', expire: '2026-12-20 16:00' }, ['profile', 'produce', 'sell']),
    ],
  },
])

const allAccounts = computed(() => devices.flatMap((d) => d.accounts))
const groupedDevices = computed(() => devices.filter((d) => d.accounts.length > 0))
const onlineDevices = computed(() => groupedDevices.value.filter((d) => d.online).length)
const totalAccounts = computed(() => allAccounts.value.length)
const totalHavoc = computed(() => allAccounts.value.reduce((sum, a) => sum + a.havoc, 0))
const totalAssets = computed(() => allAccounts.value.reduce((sum, a) => sum + a.assets, 0))

// ---- 业务状态：中控卡片布局与业务趋势 ----
type StatusSortKey = 'default' | 'havoc' | 'assets'
const statusSortOptions: { value: StatusSortKey; label: string }[] = [
  { value: 'default', label: '默认' },
  { value: 'havoc', label: '哈夫币' },
  { value: 'assets', label: '总资产' },
]
const statusSort = ref<StatusSortKey>('default')
const statusKeyword = ref('')
const consoleView = ref<'devices' | 'accounts'>('devices')
const deviceLayout = ref<'cards' | 'rows'>('cards')
const statusDeviceFilter = ref<string | null>(null)

const statusSummary = computed(() => ({
  devices: groupedDevices.value.length,
  online: onlineDevices.value,
  accounts: totalAccounts.value,
  abnormal: allAccounts.value.filter((a) => a.status === '异常').length,
  havoc: totalHavoc.value,
  assets: totalAssets.value,
}))

const deviceSummaries = computed(() => groupedDevices.value.map((device) => {
  const accounts = device.accounts
  const havoc = accounts.reduce((sum, a) => sum + a.havoc, 0)
  const assets = accounts.reduce((sum, a) => sum + a.assets, 0)
  const ratioMax = accounts.length ? Math.max(...accounts.map((a) => a.ratio)) : 0
  const abnormal = accounts.filter((a) => a.status === '异常').length
  const first = accounts[0]
  const deptLabels = ['技术中心', '工作台', '制药台', '防具台']
  const deptTasks = deptLabels.map((label, index) => {
    const task = first?.produce[index]
    const status = task?.status ?? '空闲'
    return {
      label,
      product: task && status !== '空闲' && status !== '已完成' ? task.name : status === '已完成' ? `${task.name} ×12` : '空闲',
      remain: task && task.left !== '—' && status !== '空闲' ? task.left : '—',
      status,
    }
  })
  const metricLevel = (value: number, warn: number, danger: number) => value >= danger ? 'danger' : value >= warn ? 'warn' : 'ok'
  const metrics = [
    { label: '电量', value: `${device.meta.battery}%${device.meta.charging ? ' ⚡' : ''}`, pct: device.meta.battery, level: device.meta.battery < 25 ? 'danger' : device.meta.battery < 40 ? 'warn' : 'ok' },
    { label: '温度', value: `${device.meta.temp}℃`, pct: Math.min(100, device.meta.temp * 2), level: device.meta.temp >= 36 ? 'danger' : device.meta.temp >= 33 ? 'warn' : 'ok' },
    { label: '内存', value: `${device.meta.memory}%`, pct: device.meta.memory, level: metricLevel(device.meta.memory, 68, 80) },
    { label: '磁盘', value: `${device.meta.disk}%`, pct: device.meta.disk, level: metricLevel(device.meta.disk, 75, 85) },
  ]
  const pending = device.approval === 'pending'
  return {
    device,
    accounts: accounts.length,
    havoc,
    assets,
    ratioMax,
    abnormal,
    deptTasks,
    deptAccount: first ? `${first.type}：${displayAccount(first)}` : '',
    metrics,
    dot: deviceDot(device),
    statusText: pending ? '待审核' : device.online ? '在线' : '未上报',
    statusTone: pending ? 'is-pending' : device.online ? 'is-online' : 'is-off',
    searchText: [device.key, device.name, device.meta.model, ...accounts.map((a) => displayAccount(a))].join(' ').toLowerCase(),
  }
}))

const visibleDeviceSummaries = computed(() => {
  let list = deviceSummaries.value
  if (statusKeyword.value) {
    const kw = statusKeyword.value.toLowerCase()
    list = list.filter((item) => item.searchText.includes(kw))
  }
  if (statusSort.value === 'havoc') list = [...list].sort((a, b) => b.havoc - a.havoc)
  else if (statusSort.value === 'assets') list = [...list].sort((a, b) => b.assets - a.assets)
  return list
})

const statusDeviceKey = computed(() => devices.find((d) => d.id === statusDeviceFilter.value)?.key ?? '')
const visibleStatusAccounts = computed(() => {
  let list = allAccounts.value
  if (statusDeviceFilter.value) list = list.filter((a) => a.deviceId === statusDeviceFilter.value)
  if (statusKeyword.value) {
    const kw = statusKeyword.value.toLowerCase()
    list = list.filter((a) => [displayAccount(a), a.charName, deviceKeyOf(a)].some((v) => v.toLowerCase().includes(kw)))
  }
  return sortedAccounts(list)
})

function openDeviceAccounts(deviceId: string) {
  statusDeviceFilter.value = deviceId
  consoleView.value = 'accounts'
}
function openAllAccounts() {
  statusDeviceFilter.value = null
  consoleView.value = 'accounts'
}
function copyDeviceId(device: Device) {
  try { void navigator.clipboard?.writeText(device.key) } catch {}
  notify(`已复制设备 ID：${device.key}（演示）`)
}

const trendRange = ref<'7' | '30'>('7')
const trendRangeOptions = [{ value: '7' as const, label: '近 7 天' }, { value: '30' as const, label: '近 30 天' }]
const trendDays = computed(() => Number(trendRange.value))
const trendSeries = computed(() => {
  const n = Number(trendRange.value)
  const labels: string[] = []
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    labels.push(`${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`)
  }
  const havocStart = Math.max(520, totalHavoc.value - (n === 7 ? 389 : 742))
  const assetsStart = Math.max(1680, totalAssets.value - (n === 7 ? 1201 : 2136))
  const havoc = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1)
    return havocStart + (totalHavoc.value - havocStart) * t + Math.sin(i * 1.17) * (n === 7 ? 14 : 28)
  })
  const assets = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1)
    return assetsStart + (totalAssets.value - assetsStart) * t + Math.cos(i * 0.93) * (n === 7 ? 32 : 68)
  })
  return { labels, havoc, assets }
})
const trendStats = computed(() => {
  const { havoc, assets } = trendSeries.value
  const days = Math.max(1, havoc.length - 1)
  const havocGrowth = Math.max(0, havoc[havoc.length - 1] - havoc[0])
  const assetsGrowth = Math.max(0, assets[assets.length - 1] - assets[0])
  const ratioAvg = totalAccounts.value ? Math.round(allAccounts.value.reduce((sum, a) => sum + a.ratio, 0) / totalAccounts.value) : 0
  return { havocGrowth, havocAvg: havocGrowth / days, assetsGrowth, assetsAvg: assetsGrowth / days, ratioAvg }
})
const trendChart = computed(() => {
  const { labels, havoc, assets } = trendSeries.value
  const width = 680, height = 210, left = 46, right = 14, top = 16, bottom = 28
  const maxRaw = Math.max(...assets, ...havoc, 1000)
  const max = Math.ceil(maxRaw / 2000) * 2000
  const x = (i: number) => left + (width - left - right) * i / Math.max(1, labels.length - 1)
  const y = (v: number) => top + (height - top - bottom) * (1 - v / max)
  const line = (list: number[]) => list.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const area = (list: number[]) => `${left},${height - bottom} ${line(list)} ${x(list.length - 1).toFixed(1)},${height - bottom}`
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const value = max * t
    return { y: y(value), label: `${Math.round(value / 1000)}k` }
  })
  const step = labels.length <= 7 ? 1 : Math.max(1, Math.ceil(labels.length / 6))
  const xTicks = labels.map((label, i) => ({ label, x: x(i) })).filter((_, i) => i % step === 0 || i === labels.length - 1)
  return {
    width, height, left, right, yTicks, xTicks,
    havocPoints: line(havoc), assetsPoints: line(assets),
    havocArea: area(havoc), assetsArea: area(assets),
    lastHavoc: [x(havoc.length - 1), y(havoc[havoc.length - 1])],
    lastAssets: [x(assets.length - 1), y(assets[assets.length - 1])],
  }
})

const selectedDeviceId = ref('d1')
const selectedAccountId = ref('a1')
const expandedDevices = ref<string[]>(['d1'])

const selectAccount = (device: Device, account: Account) => {
  selectedDeviceId.value = device.id
  selectedAccountId.value = account.id
}

const selectedAccount = computed<Account | null>(() => {
  for (const device of devices) {
    const found = device.accounts.find((a) => a.id === selectedAccountId.value)
    if (found) return found
  }
  return null
})

const emptyAccount: Account = {
  id: '', deviceId: '', type: 'QQ', account: '', seq: 0, enabled: false, status: '已停用', charName: '', level: 0, rank: '', havoc: 0, assets: 0, ratio: 0, updated: '', license: '已到期', expire: '', modules: [], produce: [],
}
const accountView = computed(() => selectedAccount.value ?? emptyAccount)
const selectedDevice = computed(() => devices.find((d) => d.id === selectedAccount.value?.deviceId) ?? devices[0])
const currentDevice = computed(() => selectedDevice.value)

const isExpanded = (id: string) => expandedDevices.value.includes(id)
function toggleDevice(device: Device) {
  expandedDevices.value = isExpanded(device.id) ? expandedDevices.value.filter((id) => id !== device.id) : [...expandedDevices.value, device.id]
}
function expandAll() { expandedDevices.value = devices.map((d) => d.id) }
function collapseAll() { expandedDevices.value = [] }
function toggleDeviceEnabled(device: Device) {
  device.enabled = !device.enabled
  notify(`${device.name} 已${device.enabled ? '开启' : '禁用'}（演示）`)
}

const displayAccount = (account: Account) => account.account

function deviceDot(device: Device) {
  if (device.approval === 'pending') return 'pending'
  if (!device.online) return 'off'
  return 'on'
}
function accountDot(account: Account) {
  if (!account.enabled || account.license === '已到期') return 'off'
  if (account.license === '即将到期') return 'soon'
  return 'on'
}

function toggleAccount(account: Account) {
  account.enabled = !account.enabled
  account.status = account.enabled ? '空闲' : '已停用'
  notify(`${displayAccount(account)} 已${account.enabled ? '启用' : '停用'}（演示）`)
}

function syncAccount() { notify(`已同步 ${displayAccount(accountView.value)} 的模块配置（演示）`) }
function switchDevice() {
  const candidates = devices.filter((d) => d.approval === 'approved' && d.accounts.length)
  if (!candidates.length) return
  const index = candidates.findIndex((d) => d.id === currentDevice.value.id)
  const next = candidates[(index + 1) % candidates.length]
  const first = next.accounts[0]
  selectedDeviceId.value = next.id
  selectedAccountId.value = first.id
  if (!expandedDevices.value.includes(next.id)) expandedDevices.value.push(next.id)
  notify(`已切换到 ${next.name} / ${first.type}：${displayAccount(first)}（演示）`)
}

const showAddAccount = ref(false)
const addError = ref('')
const addForm = reactive({ deviceId: 'd1', type: 'QQ' as 'QQ' | '微信', number: '', copyFrom: '', enabled: true })
const copyCandidates = computed(() => devices.find((d) => d.id === addForm.deviceId)?.accounts ?? [])

function openAddAccount(device: Device) {
  if (device.approval === 'pending') {
    notify('设备还需审核通过，才能添加账号')
    return
  }
  addForm.deviceId = device.id
  addForm.type = 'QQ'
  addForm.number = ''
  addForm.copyFrom = ''
  addForm.enabled = true
  addError.value = ''
  showAddAccount.value = true
}

function fmtDateTime(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  const hh = String(date.getHours()).padStart(2, '0')
  const mm = String(date.getMinutes()).padStart(2, '0')
  return `${y}-${m}-${d} ${hh}:${mm}`
}

function confirmAddAccount() {
  const number = addForm.number.trim()
  if (!number) { addError.value = '请输入账号'; return }
  if (allAccounts.value.some((a) => a.account === number)) { addError.value = '该账号已存在，请勿重复添加'; return }
  const device = devices.find((d) => d.id === addForm.deviceId)
  if (!device) { addError.value = '设备不存在'; return }
  const source = addForm.copyFrom ? allAccounts.value.find((a) => a.id === addForm.copyFrom) : null
  const modules = source ? (JSON.parse(JSON.stringify(source.modules)) as ModuleCfg[]) : [makeModule('profile'), makeModule('produce'), makeModule('sell'), makeModule('warehouse')]
  const expire = new Date(Date.now() + 30 * 86400000)
  const account: Account = {
    id: `new-${Date.now()}`, deviceId: device.id, type: addForm.type, account: number, seq: device.accounts.length + 1,
    enabled: addForm.enabled, status: addForm.enabled ? '空闲' : '已停用', charName: '未采集', level: 0, rank: '未定级',
    havoc: 0, assets: 0, ratio: 0, updated: fmtDateTime(new Date()).slice(5, 16), license: '有效', expire: fmtDateTime(expire),
    modules, produce: [],
  }
  device.accounts.push(account)
  if (!isExpanded(device.id)) expandedDevices.value.push(device.id)
  selectedDeviceId.value = device.id
  selectedAccountId.value = account.id
  showAddAccount.value = false
  notify(`已添加 ${account.type}：${displayAccount(account)}（演示）`)
}

const deleteTarget = ref<Account | null>(null)
function askDeleteAccount() { deleteTarget.value = selectedAccount.value }
function confirmDeleteAccount() {
  const account = deleteTarget.value
  if (!account) return
  const device = devices.find((d) => d.id === account.deviceId)
  if (device) device.accounts = device.accounts.filter((a) => a.id !== account.id)
  if (selectedAccountId.value === account.id) {
    const next = device?.accounts[0] ?? allAccounts.value[0]
    selectedAccountId.value = next?.id ?? ''
    if (next) selectedDeviceId.value = next.deviceId
  }
  deleteTarget.value = null
  notify('账号已删除（演示）')
}

const showAddModule = ref(false)
const addModuleFor = ref<Account | null>(null)
const moduleCatalog: { key: ModuleKey; label: string; desc: string }[] = [
  { key: 'profile', label: '信息', desc: '同步角色名、等级、段位与资产' },
  { key: 'produce', label: '生产', desc: '按特勤部门排产与制造' },
  { key: 'sell', label: '出售', desc: '集市上架、最低收益与行情参考' },
  { key: 'warehouse', label: '仓库', desc: '设备级仓库容量与占用' },
]
const availableModules = computed(() => {
  const target = addModuleFor.value
  if (!target) return moduleCatalog
  return moduleCatalog.filter((item) => !target.modules.some((m) => m.key === item.key))
})
function openAddModule() {
  addModuleFor.value = selectedAccount.value
  showAddModule.value = true
}
function addModule(key: ModuleKey) {
  if (!addModuleFor.value) return
  addModuleFor.value.modules.push(makeModule(key))
  notify(`已添加「${moduleLabel(key)}」模块（演示）`)
}
function removeModule(module: ModuleCfg) {
  if (!selectedAccount.value) return
  selectedAccount.value.modules = selectedAccount.value.modules.filter((m) => m.key !== module.key)
}
function syncFromOther() {
  const target = addModuleFor.value ?? selectedAccount.value
  if (!target) return
  const source = allAccounts.value.find((a) => a.id !== target.id && a.deviceId === target.deviceId && a.modules.length)
  if (!source) { notify('同设备下没有可复制的账号配置'); return }
  target.modules = JSON.parse(JSON.stringify(source.modules)) as ModuleCfg[]
  showAddModule.value = false
  notify(`已从 ${displayAccount(source)} 同步模块配置（演示）`)
}

const moduleLabel = (key: ModuleKey) => moduleMeta[key].label
function normalizePriority(module: ModuleCfg) {
  const value = Number(module.priority)
  module.priority = Number.isFinite(value) ? Math.min(999, Math.max(0, Math.round(value))) : 0
}
function addAfkWindow(module: ModuleCfg) { module.afk.windows.push({ start: '09:00', end: '12:00' }) }
function removeAfkWindow(module: ModuleCfg, index: number) { module.afk.windows.splice(index, 1) }
function windowText(window: { start: string; end: string }) {
  const [sh, sm] = window.start.split(':').map(Number)
  const [eh, em] = window.end.split(':').map(Number)
  const minutes = (eh * 60 + em - (sh * 60 + sm) + 1440) % 1440
  return `${Math.floor(minutes / 60)} 小时 ${minutes % 60} 分`
}
function produceOptions(dept: string) {
  if (dept === '制药台') return ['战地医疗箱', '体能强化剂', '高级护甲维修组合']
  if (dept === '技术中心') return ['共振人体工程握把', 'M157 火控光学系统', 'AUG突击步枪']
  if (dept === '防具台') return ['精英防弹背心', '重型突击背心', 'Hvk-2 防弹衣']
  return ['5.7x28mm SS190', '5.56x45mm M995', '5.45x39mm BS']
}
function addProduceItem(module: ModuleCfg) {
  module.produce.items.push({ dept: '技术中心', prop: '共振人体工程握把', name: '空闲', status: '空闲', left: '—', enabled: true })
}
function removeProduceItem(module: ModuleCfg, index: number) { module.produce.items.splice(index, 1) }
function addSellItem(module: ModuleCfg) { module.sell.items.push({ prop: '新物品', mode: 'market', price: 0, enabled: true }) }
function removeSellItem(module: ModuleCfg, index: number) { module.sell.items.splice(index, 1) }
function addBuyItem(module: ModuleCfg) { module.buy.items.push({ prop: '新物品', current: 0, target: 10, maxPrice: 0, schedule: '每2小时', enabled: true }) }

const sortKey = ref<'level' | 'havoc' | 'assets' | 'ratio'>('havoc')
const sortDir = ref<1 | -1>(-1)
function setSort(key: 'level' | 'havoc' | 'assets' | 'ratio') {
  if (sortKey.value === key) sortDir.value = sortDir.value === 1 ? -1 : 1
  else { sortKey.value = key; sortDir.value = -1 }
}
function sortMark(key: string) {
  if (sortKey.value !== key) return ''
  return sortDir.value === -1 ? '↓' : '↑'
}
function sortedAccounts(list: Account[]) {
  return [...list].sort((a, b) => (a[sortKey.value] - b[sortKey.value]) * sortDir.value)
}

function heartbeatText(device: Device) {
  if (!device.online) return '离线 · 2 分钟'
  if (device.heartbeatSec <= 30) return `心跳 ${device.heartbeatSec}s`
  if (device.heartbeatSec <= 60) return `心跳 ${device.heartbeatSec}s`
  return `心跳 ${Math.floor(device.heartbeatSec / 60)}m`
}
function heartbeatClass(device: Device) {
  if (!device.online) return 'tag-danger'
  if (device.heartbeatSec <= 30) return 'tag-success'
  if (device.heartbeatSec <= 60) return 'tag-warning'
  return 'tag-danger'
}
function deviceKeyOf(account: Account) {
  return devices.find((d) => d.id === account.deviceId)?.key ?? '—'
}
function cloudControl(device: Device) {
  notify(`已向 ${device.key} 发送云控指令（演示）`)
}

function accountStatusClass(status: AccountStatus) {
  if (status === '运行中') return 'run'
  if (status === '挂机中') return 'hang'
  if (status === '异常') return 'error'
  if (status === '空闲') return 'idle'
  return 'off'
}
function licenseClass(license: LicenseStatus) {
  if (license === '有效') return 'tag-success'
  if (license === '即将到期') return 'tag-warning'
  return 'tag-danger'
}
function ratioColor(value: number) {
  if (value >= 75) return '#f56c6c'
  if (value >= 50) return '#e6a23c'
  return '#67c23a'
}

const expandedRows = ref<string[]>([])
const isRowExpanded = (id: string) => expandedRows.value.includes(id)
function toggleRow(id: string) {
  expandedRows.value = isRowExpanded(id) ? expandedRows.value.filter((x) => x !== id) : [...expandedRows.value, id]
}

const availableTokens = ref(59)
const usedTokens = ref(31)
const expiringAccounts = computed(() => allAccounts.value.filter((a) => a.license === '即将到期'))
const showTokens = ref(false)

const renewTarget = ref<Account | null>(null)
const renewDays = ref(30)
const renewOptions = [
  { days: 7, label: '7 天' },
  { days: 30, label: '30 天' },
]
function openRenew(account: Account) {
  renewTarget.value = account
  renewDays.value = 30
}
function parseExpire(value: string) {
  const ts = Date.parse(value.replace(' ', 'T'))
  return Number.isNaN(ts) ? Date.now() : ts
}
const renewPreview = computed(() => {
  const target = renewTarget.value
  if (!target) return ''
  const base = Math.max(Date.now(), parseExpire(target.expire))
  return fmtDateTime(new Date(base + renewDays.value * 86400000))
})
function confirmRenew() {
  const account = renewTarget.value
  if (!account) return
  if (availableTokens.value < renewDays.value) {
    notify('可用令牌不足，无法完成续期（演示）')
    return
  }
  const base = Math.max(Date.now(), parseExpire(account.expire))
  account.expire = fmtDateTime(new Date(base + renewDays.value * 86400000))
  account.license = '有效'
  availableTokens.value -= renewDays.value
  usedTokens.value += renewDays.value
  renewTarget.value = null
  notify(`已为 ${displayAccount(account)} 续期 ${renewDays.value} 天（演示）`)
}

function fmtNum(value: number) {
  return value.toLocaleString('zh-CN', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
}
function shortDate(value: string) {
  return value.length >= 16 ? value.slice(5, 16) : value
}
</script>

<style scoped>
.demo-shell {
  overflow: hidden;
  border-radius: 18px;
  border: 1px solid #e5eaf2;
  background: #f6f8fc;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 18px 40px -24px rgba(15, 23, 42, 0.24);
}
.demo-topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: #0b1a33;
  padding: 12px 16px;
}
.brand-mark {
  display: inline-flex;
  height: 32px;
  width: 32px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: #2f6bff;
  color: #fff;
}
.demo-tabs {
  order: 3;
  display: flex;
  width: 100%;
  justify-content: center;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  padding: 3px;
}
@media (min-width: 640px) {
  .demo-tabs { order: 0; width: auto; }
}
.demo-tab {
  border-radius: 999px;
  padding: 6px 15px;
  font-size: 12px;
  color: #cbd5e1;
  transition: all 0.15s ease;
}
.demo-tab.active { background: #fff; color: #0f172a; }
.topbar-right { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.mask-toggle { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; color: #94a3b8; }
.topbar-refresh {
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  padding: 4px 12px;
  font-size: 11px;
  color: #cbd5e1;
}
.topbar-refresh:hover { color: #fff; border-color: rgba(255, 255, 255, 0.32); }

.accounts-page {
  display: grid;
  grid-template-columns: 252px minmax(0, 1fr);
  gap: 14px;
  align-items: start;
  padding: 14px;
}
@media (max-width: 1023px) {
  .accounts-page { grid-template-columns: minmax(0, 1fr); }
  .acc-side { min-height: 0 !important; max-height: 360px !important; }
}
.acc-side {
  min-height: 680px;
  max-height: 780px;
  overflow-y: auto;
  border: 1px solid #e8ecf3;
  border-radius: 10px;
  background: #fff;
  padding: 10px;
  scrollbar-width: thin;
}
.side-head { display: flex; align-items: center; justify-content: space-between; padding: 2px 4px 8px; font-size: 13px; font-weight: 600; color: #1f2937; }
.side-ops { display: flex; gap: 2px; }
.side-ops button { padding: 0 4px; font-size: 11px; font-weight: 500; color: #2f6bff; }
.device-group { border-radius: 8px; margin-bottom: 3px; }
.device-row { display: flex; align-items: center; gap: 4px; padding: 7px 6px; cursor: pointer; border-radius: 6px; font-size: 12px; }
.device-row:hover { background: #f6f8fc; }
.device-row.is-off { opacity: 0.62; }
.dev-arrow { font-size: 12px; color: #6b7280; transition: transform 0.15s ease; }
.dev-arrow.open { transform: rotate(90deg); }
.dev-dot { height: 6px; width: 6px; flex: none; border-radius: 50%; background: #c8d0dc; }
.dev-dot.on { background: #35b37e; box-shadow: 0 0 0 2px rgba(53, 179, 126, 0.16); }
.dev-dot.off { background: #e25555; box-shadow: 0 0 0 2px rgba(226, 85, 85, 0.14); }
.dev-dot.pending { background: #e6a23c; box-shadow: 0 0 0 2px rgba(230, 162, 60, 0.16); }
.dev-name { min-width: 0; flex: 1 1 auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; color: #1f2937; }
.dev-add { flex: none; margin-left: -2px; padding: 0 2px; font-size: 10px; color: #2f6bff; }
.dev-add:disabled { color: #c8d0dc; cursor: not-allowed; }
.dev-count { flex: 0 0 18px; text-align: center; font-size: 10px; color: #6b7280; }
.dev-act { flex: none; margin-left: auto; font-size: 10px; color: #6b7280; opacity: 0.8; }
.dev-act:hover { color: #f56c6c; opacity: 1; }
.dev-act.enable { color: #67c23a; }
.acc-list { display: flex; flex-direction: column; gap: 2px; padding: 2px 0 4px 18px; }
.acc-item { display: flex; align-items: center; gap: 6px; padding: 6px 8px; border-radius: 6px; font-size: 12px; color: #4b5563; text-align: left; }
.acc-item:hover { background: #f6f8fc; }
.acc-item.active { background: #ecf5ff; color: #2f6bff; font-weight: 600; }
.acc-item.off { opacity: 0.6; }
.acc-dot { height: 7px; width: 7px; flex: none; border-radius: 50%; background: #d3dbe7; }
.acc-dot.on { background: #4c9a5f; box-shadow: 0 0 0 2px rgba(76, 154, 95, 0.18); }
.acc-dot.soon { background: #f2b73c; box-shadow: 0 0 0 2px rgba(242, 183, 60, 0.16); }
.acc-dot.off { background: #c8d0dc; }
.acc-label { min-width: 0; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.off-tag { flex: none; font-size: 10px; color: #6b7280; }
.off-tag.warn { color: #e6a23c; }
.empty-dev { padding: 4px 6px 8px; font-size: 11px; line-height: 1.6; color: #9ca3af; }

.acc-main { display: flex; min-width: 0; flex-direction: column; gap: 12px; }
.det-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; border: 1px solid #e8ecf3; border-radius: 10px; background: #fff; padding: 11px 14px; }
.det-title { display: flex; min-width: 0; flex-wrap: wrap; align-items: center; gap: 8px; }
.det-label { font-size: 15px; font-weight: 600; color: #1f2937; }
.dev-key { display: inline-flex; height: 24px; width: 112px; align-items: center; justify-content: center; overflow: hidden; border-radius: 4px; border: 1px solid #b3d8ff; background: #ecf5ff; padding: 0 6px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 10px; color: #2f6bff; text-overflow: ellipsis; white-space: nowrap; }
.det-ops { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 6px; margin-left: auto; }
.lbl { font-size: 11px; color: #6b7280; }
.license-alert { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; border: 1px solid #faecd8; border-radius: 10px; background: #fdf6ec; padding: 10px 14px; }

.mod-section { border: 1px solid #e8ecf3; border-radius: 10px; background: #fff; padding: 13px 14px 15px; }
.mod-section-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
.mod-section-head h4 { margin: 0; font-size: 13px; font-weight: 600; color: #1f2937; }
.mod-section-head p { margin: 3px 0 0; font-size: 11px; line-height: 1.6; color: #6b7280; }
.mod-count { flex: none; font-size: 11px; color: #6b7280; }
.mod-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; }
.module-card { border: 1px solid #e8ecf3; border-radius: 10px; background: #fff; overflow: hidden; transition: opacity 0.15s ease; }
.module-card.is-off { opacity: 0.72; }
.mc-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; border-bottom: 1px solid #f2f6fc; background: #f7f9fc; padding: 8px 12px; }
.mc-title { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; }
.mc-name { font-size: 13px; font-weight: 600; color: #1f2937; }
.mc-ops { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.mc-label { font-size: 11px; color: #6b7280; }
.mc-body { padding: 12px; }
.mc-foot { margin: 10px 0 0; font-size: 10px; color: #9ca3af; }

.pf-top { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; border-bottom: 1px solid #f2f6fc; padding-bottom: 10px; }
.pf-cell { display: flex; flex-direction: column; gap: 2px; }
.pf-cell.center { align-items: center; }
.pf-cell.right { align-items: flex-end; }
.pf-label { font-size: 10px; color: #6b7280; }
.pf-value { font-size: 14px; font-weight: 600; color: #1f2937; }
.pf-value.brand { color: #2f6bff; }
.pf-nums { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; padding-top: 10px; }
.pf-num { font-size: 14px; font-weight: 700; color: #1f2937; font-variant-numeric: tabular-nums; }
.pf-num.success { color: #67c23a; }
.pf-num.warning { color: #e6a23c; }

.afk-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.afk-stat { display: flex; flex-direction: column; gap: 2px; border-radius: 6px; background: #f7f9fc; padding: 7px 9px; }
.afk-stat span { font-size: 10px; color: #6b7280; }
.afk-stat b { font-size: 13px; color: #1f2937; }
.afk-stat b.success { color: #67c23a; }
.afk-stat b.muted { font-size: 11px; font-weight: 500; color: #6b7280; }
.pass-box { margin-top: 10px; border: 1px solid #edf1f7; border-radius: 8px; background: #fbfcff; padding: 9px 11px; }
.afk-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 10px; }
.afk-times { margin-top: 10px; border-top: 1px solid #f2f6fc; padding-top: 9px; }
.afk-win { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 6px; font-size: 11px; }
.afk-win-text { color: #6b7280; }

.mc-table-scroll { overflow-x: auto; }
.mc-table { width: 100%; min-width: 520px; border-collapse: collapse; font-size: 12px; table-layout: fixed; }
.mc-table th { border-bottom: 1px solid #edf1f7; padding: 6px 6px; text-align: left; font-size: 11px; font-weight: 500; color: #6b7280; white-space: nowrap; }
.mc-table td { border-bottom: 1px solid #f2f6fc; padding: 6px; color: #4b5563; }
.mc-chip { display: inline-flex; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; border-radius: 4px; padding: 1px 6px; font-size: 10px; }
.mc-chip.busy { background: #ecf5ff; color: #2f6bff; }
.mc-chip.done { background: #f4f4f5; color: #6b7280; }
.add-row { margin-top: 7px; }
.mod-empty { display: flex; min-height: 220px; flex-direction: column; align-items: center; justify-content: center; gap: 7px; border: 1px dashed #e5eaf2; border-radius: 12px; background: #f7f9fc; padding: 26px 20px; text-align: center; }
.mod-empty-icon { display: flex; height: 48px; width: 48px; align-items: center; justify-content: center; border-radius: 14px; border: 1px solid #b3d8ff; background: #ecf5ff; color: #2f6bff; }
.mod-empty-icon svg { height: 24px; width: 24px; }
.mod-empty-title { font-size: 14px; font-weight: 600; color: #1f2937; }
.mod-empty-desc { max-width: 380px; font-size: 12px; line-height: 1.7; color: #6b7280; }
.acc-empty { display: flex; min-height: 280px; flex-direction: column; align-items: center; justify-content: center; border: 1px solid #e8ecf3; border-radius: 10px; background: #fff; padding: 30px; text-align: center; }

.status-page { padding: 14px; }
.status-banner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; padding: 2px 2px 0; }
.status-banner h2 { margin: 0; font-size: 18px; font-weight: 600; color: #1f2937; }
.status-banner p { margin: 3px 0 0; font-size: 12px; color: #6b7280; }
.banner-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.biz-group { margin-bottom: 12px; overflow: hidden; border: 1px solid #e8ecf3; border-radius: 10px; background: #fff; }
.group-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; border-bottom: 1px solid #edf1f7; background: #f7f9fc; padding: 9px 12px; cursor: pointer; }
.group-head:hover { background: #f6f8fc; }
.group-chevron { font-size: 12px; color: #6b7280; transition: transform 0.15s ease; }
.group-chevron.open { transform: rotate(90deg); }
.device-title { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12px; font-weight: 600; color: #1f2937; }
.device-chips { display: flex; min-width: 0; flex-wrap: wrap; align-items: center; gap: 4px 8px; }
.device-chips span { border-radius: 3px; background: #fff; padding: 2px 6px; font-size: 10px; line-height: 1.5; color: #6b7280; border: 1px solid #edf1f7; }
.table-scroll { overflow-x: auto; }
.grouped-table { min-width: 1034px; }
.ungrouped-table { min-width: 1090px; }
.biz-table { width: 100%; border-collapse: collapse; table-layout: fixed; font-size: 12px; }
.biz-table th { border-bottom: 1px solid #edf1f7; background: #fff; padding: 8px 7px; text-align: left; font-size: 11px; font-weight: 500; color: #6b7280; white-space: nowrap; }
.biz-table td { overflow: hidden; border-bottom: 1px solid #f2f6fc; padding: 8px 7px; color: #4b5563; text-overflow: ellipsis; white-space: nowrap; }
.data-row { cursor: pointer; }
.data-row:hover td { background: #f2f6fc; }
.data-row.is-off { opacity: 0.6; }
.data-row .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px; }
.data-row .muted { color: #6b7280; }
.data-row .num { font-variant-numeric: tabular-nums; }
.row-chevron { display: inline-block; color: #c8d0dc; font-size: 11px; transition: transform 0.15s ease; }
.row-chevron.open { transform: rotate(90deg); }
.status-dot { display: inline-block; height: 6px; width: 6px; margin-right: 4px; border-radius: 50%; background: #c8d0dc; vertical-align: 1px; }
.status-dot.run { background: #67c23a; }
.status-dot.hang { background: #2f6bff; }
.status-dot.idle { background: #6b7280; }
.status-dot.error { background: #f56c6c; }
.status-dot.off { background: #c8d0dc; }
.ratio-cell { display: flex; align-items: center; gap: 5px; }
.mini-progress { display: inline-block; height: 6px; width: 48px; overflow: hidden; border-radius: 4px; background: #edf1f7; }
.mini-progress span { display: block; height: 100%; border-radius: 4px; background: #2f6bff; }
.warehouse-bar { height: 8px; overflow: hidden; border-radius: 4px; background: #edf1f7; }
.warehouse-bar span { display: block; height: 100%; border-radius: 4px; background: #2f6bff; transition: width 0.2s ease; }
.expand-row td { border-bottom: 1px solid #edf1f7; background: #f2f6fc; padding: 10px 14px; white-space: normal; }
.expand-inner { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.produce-chip { border: 1px solid #edf1f7; border-radius: 4px; background: #fff; padding: 2px 7px; font-size: 10px; color: #4b5563; }
.produce-chip.done { color: #6b7280; background: #f4f4f5; }
.th-sort { display: inline-flex; align-items: center; gap: 3px; font-size: 11px; color: inherit; }
.th-sort:hover { color: #2f6bff; }
.th-sort i { font-style: normal; font-size: 9px; color: #2f6bff; }
.grand-total { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; border: 1px solid #e8ecf3; border-radius: 10px; background: #fff; padding: 10px 14px; font-size: 12px; color: #4b5563; }
.grand-total b { color: #1f2937; font-variant-numeric: tabular-nums; }

.el-tag { display: inline-flex; flex: none; align-items: center; border: 1px solid; border-radius: 4px; padding: 0 5px; font-size: 10px; line-height: 18px; white-space: nowrap; }
.tag-primary { border-color: #b3d8ff; background: #ecf5ff; color: #2f6bff; }
.tag-success { border-color: #e1f3d8; background: #f0f9eb; color: #67c23a; }
.tag-warning { border-color: #faecd8; background: #fdf6ec; color: #e6a23c; }
.tag-danger { border-color: #fde2e2; background: #fef0f0; color: #f56c6c; }
.tag-info { border-color: #e9e9eb; background: #f4f4f5; color: #6b7280; }

.switch { position: relative; display: inline-flex; height: 16px; width: 32px; flex: none; align-items: center; border-radius: 999px; background: #e5eaf2; transition: background 0.15s ease; }
.switch.on { background: #2f6bff; }
.switch i { position: absolute; left: 2px; top: 2px; height: 12px; width: 12px; border-radius: 50%; background: #fff; transition: left 0.15s ease; }
.switch.on i { left: 18px; }
.prio-input, .time-input { height: 26px; border: 1px solid #e5eaf2; border-radius: 4px; background: #fff; padding: 0 5px; font-size: 11px; color: #4b5563; outline: none; }
.prio-input { width: 54px; text-align: center; }
.prio-input:focus, .time-input:focus, .mini-select:focus, .form-control:focus { border-color: #2f6bff; }
.time-input { width: 88px; }
.mini-select { height: 26px; max-width: 100%; border: 1px solid #e5eaf2; border-radius: 4px; background: #fff; padding: 0 4px; font-size: 11px; color: #4b5563; outline: none; }

.el-btn { display: inline-flex; height: 28px; flex: none; align-items: center; justify-content: center; gap: 4px; border: 1px solid #e5eaf2; border-radius: 4px; background: #fff; padding: 0 10px; font-size: 11px; color: #4b5563; transition: all 0.15s ease; }
.el-btn:hover { border-color: #79bbff; background: #ecf5ff; color: #2f6bff; }
.el-btn-primary { border-color: #2f6bff; background: #2f6bff; color: #fff; }
.el-btn-primary:hover { border-color: #66b1ff; background: #66b1ff; color: #fff; }
.el-btn-danger { border-color: #f56c6c; background: #f56c6c; color: #fff; }
.el-btn-danger:hover { border-color: #f78989; background: #f78989; color: #fff; }
.el-btn-text { flex: none; padding: 0 4px; font-size: 11px; color: #2f6bff; }
.el-btn-text:hover { color: #66b1ff; }
.el-btn-text.danger, .danger-text { color: #f56c6c; }
.el-btn-text.danger:hover, .danger-text:hover { color: #f78989; }

.demo-toast { position: fixed; bottom: 28px; left: 50%; z-index: 80; transform: translateX(-50%); border-radius: 8px; background: rgba(15, 23, 42, 0.92); padding: 9px 18px; font-size: 12px; color: #fff; box-shadow: 0 12px 30px -12px rgba(0, 0, 0, 0.4); }

.modal-mask { position: fixed; inset: 0; z-index: 70; display: flex; align-items: center; justify-content: center; background: rgba(0, 0, 0, 0.45); padding: 16px; }
.modal-panel { width: 560px; max-width: 100%; max-height: 88vh; overflow-y: auto; border-radius: 12px; background: #fff; box-shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.4); }
.modal-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; border-bottom: 1px solid #edf1f7; padding: 16px 18px 13px; }
.modal-head h3 { margin: 0; font-size: 16px; font-weight: 600; color: #1f2937; }
.modal-head p { margin: 3px 0 0; font-size: 11px; line-height: 1.5; color: #6b7280; }
.modal-close { flex: none; font-size: 18px; line-height: 1; color: #6b7280; }
.modal-close:hover { color: #2f6bff; }
.modal-body { padding: 14px 18px; }
.modal-foot { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; border-top: 1px solid #edf1f7; padding: 12px 18px; }
.form-row { display: flex; align-items: center; gap: 10px; margin-bottom: 11px; font-size: 12px; color: #4b5563; }
.form-row > span:first-child { width: 70px; flex: none; color: #6b7280; }
.form-control { width: 100%; height: 32px; border: 1px solid #e5eaf2; border-radius: 4px; background: #fff; padding: 0 9px; font-size: 12px; color: #1f2937; outline: none; }
.segmented { display: inline-flex; border: 1px solid #e5eaf2; border-radius: 4px; overflow: hidden; }
.segmented button { padding: 5px 14px; font-size: 12px; color: #4b5563; background: #fff; }
.segmented button.active { background: #2f6bff; color: #fff; }
.module-cand { display: flex; width: 100%; align-items: center; gap: 10px; border-bottom: 1px solid #f2f6fc; padding: 9px 2px; text-align: left; }
.module-cand:hover { background: #f2f6fc; }
.module-cand b { display: block; font-size: 13px; color: #1f2937; }
.module-cand small { display: block; margin-top: 2px; font-size: 11px; color: #6b7280; }
.renew-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 14px; }
.renew-grid > div { display: flex; flex-direction: column; align-items: flex-start; gap: 3px; border-radius: 6px; background: #f7f9fc; padding: 8px 10px; }
.renew-grid span:first-child { font-size: 10px; color: #6b7280; }
.renew-grid b { font-size: 12px; color: #1f2937; }
.renew-options { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 8px; }
.renew-option { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; border: 1px solid #e5eaf2; border-radius: 6px; padding: 9px 11px; text-align: left; }
.renew-option b { font-size: 13px; color: #1f2937; }
.renew-option span { font-size: 10px; color: #6b7280; }
.renew-option.active { border-color: #2f6bff; background: #ecf5ff; }
.renew-option.active b { color: #2f6bff; }
.token-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.token-stats > div { display: flex; flex-direction: column; align-items: center; gap: 2px; border-radius: 8px; background: #f7f9fc; padding: 10px; }
.token-stats b { font-size: 20px; color: #1f2937; font-variant-numeric: tabular-nums; }
.token-stats span { font-size: 10px; color: #6b7280; }

@media (max-width: 640px) {
  .status-page, .accounts-page { padding: 10px; }
  .mc-head { align-items: flex-start; }
  .mc-ops { width: 100%; justify-content: flex-start; gap: 5px; }
  .mc-ops .prio-input { width: 48px; }
  .mc-ops .mini-select { width: 58px; }
  .mc-ops .el-btn-text.danger { margin-left: auto; }
  .demo-topbar { padding: 10px 12px; }
  .status-banner h2 { font-size: 16px; }
  .device-chips span:nth-child(n + 4) { display: none; }
  .grand-total { font-size: 11px; }
  .renew-grid { grid-template-columns: 1fr; }
  .renew-options { grid-template-columns: 1fr; }
}

/* ===== 对齐本地 manager 最新浅色玻璃主题 ===== */
.console-page {
  --demo-primary: #2f6bff;
  --demo-primary-hover: #66b1ff;
  --demo-primary-soft: #ecf5ff;
  --demo-primary-border: #b3d8ff;
  --demo-accent: #1aa88a;
  --demo-ink: #1f2937;
  --demo-text: #4b5563;
  --demo-muted: #6b7280;
  --demo-faint: #9ca3af;
  --demo-border: #e8ecf3;
  --demo-border-soft: #edf1f7;
  --demo-surface: #f7f9fc;
  --demo-card-shadow: 0 1px 2px rgba(15, 23, 42, .03), 0 8px 24px -18px rgba(30, 64, 175, .18);
}
.console-page .demo-shell {
  border-color: #dbe4f2;
  background-color: #f3f6fb;
  background-image:
    radial-gradient(820px 460px at 8% -12%, rgba(99, 102, 241, .10), transparent 62%),
    radial-gradient(720px 420px at 102% -8%, rgba(34, 211, 238, .08), transparent 64%),
    linear-gradient(rgba(15, 23, 42, .022) 1px, transparent 1px),
    linear-gradient(90deg, rgba(15, 23, 42, .022) 1px, transparent 1px);
  background-size: auto, auto, 36px 36px, 36px 36px;
  box-shadow: 0 28px 70px -44px rgba(36, 71, 214, .38), 0 2px 8px rgba(15, 23, 42, .04);
}
.console-page .demo-topbar {
  border-bottom-color: #e5eaf2;
  background-color: rgba(255, 255, 255, .82);
  background-image:
    radial-gradient(620px 140px at 0% 0%, rgba(99, 102, 241, .12), transparent 65%),
    linear-gradient(rgba(15, 23, 42, .018) 1px, transparent 1px),
    linear-gradient(90deg, rgba(15, 23, 42, .018) 1px, transparent 1px);
  background-size: auto, 24px 24px, 24px 24px;
  color: var(--demo-ink);
  box-shadow: 0 1px 0 rgba(255, 255, 255, .7) inset, 0 6px 18px -18px rgba(30, 64, 175, .28);
}
.console-page .demo-brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  padding: 4px 10px 4px 5px;
  border: 1px solid rgba(56, 121, 255, .2);
  border-radius: 10px;
  background: linear-gradient(90deg, rgba(56, 121, 255, .11), rgba(26, 168, 138, .06));
  color: #17356f;
}
.console-page .demo-brand .brand-mark {
  background: linear-gradient(145deg, #123a8a 0%, #071a46 52%, #030b1c 100%);
  box-shadow: 0 4px 10px -4px rgba(7, 26, 70, .55), inset 0 0 0 1px rgba(157, 208, 255, .25);
}
.console-page .demo-brand p:first-child {
  color: #143a86;
}
.console-page .demo-brand p:last-child {
  color: #5f6f88;
}
.console-page .demo-brand-pill {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 7px;
  border: 1px solid rgba(56, 121, 255, .28);
  border-radius: 999px;
  background: rgba(56, 121, 255, .1);
  color: #1d5fd8;
  font-size: 10px;
  font-weight: 600;
  white-space: nowrap;
}
.console-page .demo-tabs {
  padding: 3px;
  border: 1px solid #e1e8f3;
  border-radius: 10px;
  background: rgba(241, 245, 252, .9);
}
.console-page .demo-tab {
  color: #64748b;
  border-radius: 7px;
}
.console-page .demo-tab.active {
  background: #fff;
  color: #1d5fd8;
  box-shadow: 0 1px 3px rgba(15, 23, 42, .1);
}
.console-page .topbar-right {
  color: #64748b;
}
.console-page .mask-toggle {
  color: #4b5563;
  font-weight: 500;
}
.console-page .switch {
  background: #d5deeb;
}
.console-page .switch.on {
  background: var(--demo-primary);
}
.console-page .topbar-refresh {
  border-color: #d8e2f0;
  background: rgba(255, 255, 255, .9);
  color: #4b5563;
}
.console-page .topbar-refresh:hover {
  border-color: var(--demo-primary-border);
  color: #1d5fd8;
  background: #fff;
}
.console-page .acc-side {
  border-color: var(--demo-border);
  background: #fff;
  box-shadow: var(--demo-card-shadow);
}
.console-page .side-head {
  color: var(--demo-ink);
}
.console-page .side-ops button {
  border-color: #d8e2f0;
  background: #fff;
  color: #475569;
}
.console-page .device-row:hover,
.console-page .account-row:hover {
  background: #f4f8ff;
}
.console-page .account-row.active {
  background: #ecf5ff;
  color: #1d5fd8;
}
.console-page .det-head,
.console-page .grand-total,
.console-page .biz-group {
  border-color: var(--demo-border);
  box-shadow: var(--demo-card-shadow);
}
.console-page .mod-section {
  padding: 0;
  border: 0;
  background: transparent;
  box-shadow: none;
}
.console-page .mod-head {
  padding: 4px 2px 9px;
}
.console-page .mod-head h4 {
  color: #5b677a;
  font-weight: 500;
}
.console-page .module-card {
  border-color: var(--demo-border);
  border-radius: 12px;
  background: #fff;
  box-shadow: var(--demo-card-shadow);
}
.console-page .mc-head {
  padding: 14px 16px 10px;
  border-bottom: 0;
  background: transparent;
}
.console-page .mc-body {
  padding: 0 16px 16px;
}
.console-page .pf-top {
  border-bottom-color: var(--demo-border-soft);
}
.console-page .pf-nums {
  margin-top: 10px;
  padding: 10px 14px;
  border: 1px solid #eef2f8;
  border-radius: 10px;
  background: #f7f9fc;
}
.console-page .afk-stat,
.console-page .pass-box,
.console-page .prod-table-wrap {
  border-color: var(--demo-border-soft);
  background: #f7f9fc;
}
.console-page .group-head {
  background: #f8fafd;
}
.console-page .el-btn {
  border-color: #d8e2f0;
  background: #fff;
  color: #4b5563;
}
.console-page .el-btn:hover {
  border-color: var(--demo-primary-border);
  color: #1d5fd8;
  background: #f8fbff;
}
.console-page .el-btn-primary {
  border-color: #2f6bff;
  background: #409eff;
  color: #fff;
}
.console-page .el-btn-primary:hover {
  border-color: #2f6bff;
  background: #66b1ff;
  color: #fff;
}
.console-page .el-btn-danger {
  border-color: #fbc4c4;
  background: #fef0f0;
  color: #f56c6c;
}
.console-page .modal-panel {
  border: 1px solid #e6edf7;
  border-radius: 14px;
  box-shadow: 0 28px 70px -28px rgba(15, 23, 42, .35);
}
.console-page .renew-grid > div {
  background: #f7f9fc;
}
.console-page .renew-option {
  border-color: #dfe7f3;
}
.console-page .renew-option.active {
  border-color: #2f6bff;
  background: #ecf5ff;
  box-shadow: 0 0 0 2px rgba(47, 107, 255, .08);
}
@media (max-width: 640px) {
  .console-page .demo-brand-pill { display: none; }
  .console-page .demo-brand p:last-child { display: none; }
  .console-page .mc-head { padding: 12px 12px 8px; }
  .console-page .mc-body { padding: 0 12px 12px; }
}


/* ===== 业务状态：manager 最新设备中控卡片 + 业务趋势 ===== */
.console-page .status-page { display: flex; flex-direction: column; gap: 12px; padding: 14px; }
.console-page .status-banner { margin-bottom: 0; }
.console-page .det-ops .el-btn { display: inline-flex; align-items: center; gap: 4px; }
.console-page .det-ops .icon-danger { width: 32px; padding: 0; justify-content: center; border-color: #fbdcda; background: #fff6f5; color: #f56c6c; }
.console-page .det-ops .icon-danger:hover { border-color: #f8b4b0; background: #fef0f0; color: #e84545; }
.console-page .det-ops .icon-danger svg { width: 15px; height: 15px; }
.console-page .btn-ico { font-size: 12px; line-height: 1; }

.console-page .cm-toolbar-card,
.console-page .cm-summary-card,
.console-page .trend-card,
.console-page .cm-list-card {
  border: 1px solid var(--demo-border);
  border-radius: 12px;
  background: #fff;
  box-shadow: var(--demo-card-shadow);
}
.console-page .cm-toolbar-card { padding: 14px 16px 12px; }
.console-page .cm-toolbar-head { display: flex; align-items: center; gap: 10px; }
.console-page .cm-toolbar-icon {
  display: inline-flex; align-items: center; justify-content: center;
  width: 32px; height: 32px; border-radius: 9px;
  background: #ecf5ff; color: #2f6bff;
}
.console-page .cm-toolbar-icon svg { width: 17px; height: 17px; }
.console-page .cm-toolbar-title { font-size: 14px; font-weight: 600; color: #1f2937; }
.console-page .cm-toolbar-sub { margin-top: 2px; font-size: 11px; color: #6b7280; }
.console-page .cm-filter-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 11px; }
.console-page .cm-search {
  display: flex; align-items: center; gap: 7px;
  flex: 1 1 320px; max-width: 470px; height: 32px; padding: 0 10px;
  border: 1px solid #dbe3ef; border-radius: 8px; background: #fff; color: #9ca3af;
  transition: border-color .18s ease, box-shadow .18s ease;
}
.console-page .cm-search:focus-within { border-color: #79bbff; box-shadow: 0 0 0 2px rgba(64, 158, 255, .12); }
.console-page .cm-search svg { width: 14px; height: 14px; flex: none; }
.console-page .cm-search input { width: 100%; min-width: 0; border: 0; outline: 0; background: transparent; color: #1f2937; font-size: 12px; }
.console-page .cm-search input::placeholder { color: #9ca3af; }
.console-page .cm-sort-group { display: flex; align-items: center; gap: 8px; }
.console-page .cm-sort-label { font-size: 11px; color: #6b7280; }
.console-page .cm-sort-options { display: inline-flex; gap: 2px; padding: 2px; border: 1px solid #e3e9f2; border-radius: 8px; background: #f6f8fc; }
.console-page .cm-sort-options button {
  height: 26px; padding: 0 10px; border: 0; border-radius: 6px;
  background: transparent; color: #6b7280; font-size: 11px; font-weight: 500;
}
.console-page .cm-sort-options button:hover { color: #1d5fd8; }
.console-page .cm-sort-options button.active { background: #fff; color: #2f6bff; box-shadow: 0 1px 3px rgba(15, 23, 42, .08); font-weight: 600; }

.console-page .cm-summary-card { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; padding: 13px 16px; }
.console-page .cm-summary-title { font-size: 12px; font-weight: 600; color: #1f2937; }
.console-page .cm-summary-chips { display: flex; flex-wrap: wrap; gap: 8px 18px; margin-top: 8px; }
.console-page .cm-summary-group { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.console-page .cm-summary-group-label { font-size: 10px; color: #9ca3af; }
.console-page .cm-summary-chip {
  display: inline-flex; align-items: center; gap: 3px; height: 24px; padding: 0 9px;
  border: 1px solid #e4eaf3; border-radius: 7px; background: #f9fbfe;
  color: #4b5563; font-size: 11px;
}
.console-page .cm-summary-chip b { color: #1f2937; font-size: 13px; font-variant-numeric: tabular-nums; }
.console-page .cm-summary-chip.is-online { border-color: #d8f0dc; background: #f4fbf5; }
.console-page .cm-summary-chip.is-online b { color: #35a659; }
.console-page .cm-summary-chip.is-warn { border-color: #f7e0bf; background: #fff8ee; }
.console-page .cm-summary-chip.is-warn b { color: #d48806; }
.console-page .cm-summary-right { display: flex; gap: 8px; }
.console-page .cm-summary-stat {
  display: flex; flex-direction: column; justify-content: center; min-width: 124px; padding: 8px 12px;
  border: 1px solid #f4dfb9; border-radius: 9px; background: #fff8e9;
}
.console-page .cm-summary-stat span { font-size: 10px; color: #9a6a12; }
.console-page .cm-summary-stat b { margin-top: 2px; color: #b86e00; font-size: 20px; line-height: 1.1; font-variant-numeric: tabular-nums; }
.console-page .cm-summary-stat.is-assets { border-color: #c8e9dc; background: #ecf9f3; }
.console-page .cm-summary-stat.is-assets span { color: #187963; }
.console-page .cm-summary-stat.is-assets b { color: #12866f; }

.console-page .trend-card { padding: 14px 16px 10px; }
.console-page .trend-head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 10px; }
.console-page .trend-head h3 { margin: 0; font-size: 14px; font-weight: 600; color: #1f2937; }
.console-page .trend-head p { margin: 3px 0 0; font-size: 11px; color: #6b7280; }
.console-page .trend-range { display: inline-flex; gap: 2px; padding: 2px; border: 1px solid #e3e9f2; border-radius: 8px; background: #f6f8fc; }
.console-page .trend-range button { height: 26px; padding: 0 10px; border: 0; border-radius: 6px; background: transparent; color: #6b7280; font-size: 11px; font-weight: 500; }
.console-page .trend-range button.active { background: #fff; color: #2f6bff; font-weight: 600; box-shadow: 0 1px 3px rgba(15, 23, 42, .08); }
.console-page .trend-kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-top: 12px; }
.console-page .trend-kpi { padding: 9px 12px; border: 1px solid #e8edf5; border-radius: 9px; background: #f9fbfe; }
.console-page .trend-kpi span { display: block; font-size: 10px; color: #6b7280; }
.console-page .trend-kpi b { display: block; margin-top: 3px; font-size: 18px; line-height: 1.15; font-variant-numeric: tabular-nums; }
.console-page .trend-kpi small { display: block; margin-top: 3px; font-size: 10px; color: #9ca3af; }
.console-page .trend-kpi.is-blue { border-color: #d6e6ff; background: #f3f8ff; }
.console-page .trend-kpi.is-blue b { color: #2f6bff; }
.console-page .trend-kpi.is-teal { border-color: #c8e9dc; background: #f1faf6; }
.console-page .trend-kpi.is-teal b { color: #12866f; }
.console-page .trend-kpi.is-amber { border-color: #f5e4c3; background: #fff9ee; }
.console-page .trend-kpi.is-amber b { color: #c27a08; }
.console-page .trend-chart { position: relative; margin-top: 8px; }
.console-page .trend-chart svg { display: block; width: 100%; height: auto; max-height: 230px; overflow: visible; }
.console-page .trend-legend { display: flex; justify-content: flex-end; gap: 14px; padding: 2px 4px 0; font-size: 10px; color: #6b7280; }
.console-page .trend-legend span { display: inline-flex; align-items: center; gap: 5px; }
.console-page .trend-legend i { width: 9px; height: 3px; border-radius: 999px; }
.console-page .trend-legend i.is-blue { background: #2f6bff; }
.console-page .trend-legend i.is-teal { background: #1aa88a; }
.console-page .trend-axis-text { fill: #9ca3af; font-size: 10px; }
.console-page .trend-page .trend-card { padding: 20px 22px 16px; }
.console-page .trend-page .trend-chart svg { max-height: 380px; }

.console-page .cm-list-card { overflow: hidden; }
.console-page .cm-list-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 13px 16px 10px; }
.console-page .cm-list-head-left { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.console-page .cm-list-title { font-size: 13px; font-weight: 600; color: #1f2937; }
.console-page .cm-list-count { margin-left: 4px; font-size: 11px; font-weight: 400; color: #9ca3af; }
.console-page .cm-layout-toggle,
.console-page .cm-tabs { display: inline-flex; gap: 2px; padding: 2px; border: 1px solid #e3e9f2; border-radius: 8px; background: #f6f8fc; }
.console-page .cm-layout-toggle button,
.console-page .cm-tabs button {
  display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 10px;
  border: 0; border-radius: 6px; background: transparent; color: #6b7280; font-size: 11px; font-weight: 500;
}
.console-page .cm-layout-toggle svg,
.console-page .cm-tabs svg { width: 12px; height: 12px; }
.console-page .cm-layout-toggle button.active { background: #fff; color: #2f6bff; font-weight: 600; box-shadow: 0 1px 3px rgba(15, 23, 42, .08); }
.console-page .cm-tabs button.active { background: #409eff; color: #fff; font-weight: 600; box-shadow: 0 3px 8px -4px rgba(47, 107, 255, .7); }

.console-page .cm-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; padding: 0 16px 16px; }
.console-page .cm-device-card { display: flex; flex-direction: column; min-width: 0; padding: 12px; border: 1px solid #e8edf5; border-radius: 10px; background: #fff; }
.console-page .cm-card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.console-page .cm-card-head-left { display: flex; align-items: center; gap: 6px; min-width: 0; }
.console-page .cm-device-dot { width: 7px; height: 7px; flex: none; border-radius: 50%; background: #c8d0dc; }
.console-page .cm-device-dot.on { background: #409eff; box-shadow: 0 0 0 3px rgba(64, 158, 255, .12); }
.console-page .cm-device-dot.soon { background: #e6a23c; }
.console-page .cm-device-dot.off { background: #c8d0dc; }
.console-page .cm-device-dot.pending { background: #e6a23c; }
.console-page .cm-device-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 13px; font-weight: 700; color: #1f2937; }
.console-page .cm-icon-btn { display: inline-flex; align-items: center; justify-content: center; width: 20px; height: 20px; border: 0; border-radius: 5px; background: transparent; color: #9ca3af; }
.console-page .cm-icon-btn:hover { background: #f1f5fb; color: #2f6bff; }
.console-page .cm-icon-btn svg { width: 13px; height: 13px; }
.console-page .cm-status-pill { display: inline-flex; align-items: center; height: 22px; padding: 0 8px; border: 1px solid #e4e9f1; border-radius: 999px; background: #f7f9fc; color: #7b8799; font-size: 10px; font-weight: 500; white-space: nowrap; }
.console-page .cm-status-pill.is-online { border-color: #c6efd1; background: #f0faf3; color: #2fa85b; }
.console-page .cm-status-pill.is-pending { border-color: #f5e2bd; background: #fff9ef; color: #cc8a12; }
.console-page .cm-card-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; }
.console-page .cm-model-chip,
.console-page .cm-hw-chip { display: inline-flex; align-items: center; height: 22px; padding: 0 7px; border: 1px solid #e7ecf4; border-radius: 5px; background: #f7f9fc; color: #64748b; font-size: 10px; white-space: nowrap; }
.console-page .cm-meta { margin-top: 8px; }
.console-page .cm-meta-row { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; padding: 6px 8px; border: 1px solid #eef2f8; border-radius: 7px; background: #fafbfe; font-size: 10px; color: #8b97a8; }
.console-page .cm-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #64748b; }
.console-page .cm-link-btn { margin-left: auto; border: 0; background: transparent; color: #409eff; font-size: 10px; font-weight: 500; }
.console-page .cm-link-btn:hover { color: #1d5fd8; text-decoration: underline; }
.console-page .cm-warn-tag { padding: 1px 6px; border: 1px solid #f5e2bd; border-radius: 4px; background: #fff9ef; color: #cc8a12; font-size: 10px; }
.console-page .cm-dept-block { margin-top: 9px; padding: 8px 9px; border: 1px solid #eef2f8; border-radius: 8px; background: #fcfdff; }
.console-page .cm-block-label { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px; font-size: 10px; color: #7b8799; }
.console-page .cm-dept-acc { color: #409eff; font-weight: 500; }
.console-page .cm-dept-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin-top: 7px; }
.console-page .cm-dept-item { min-width: 0; padding: 5px 7px; border: 1px solid #edf1f7; border-radius: 6px; background: #f7f9fc; }
.console-page .cm-dept-top { display: flex; align-items: center; justify-content: space-between; gap: 4px; font-size: 10px; color: #9ca3af; }
.console-page .cm-dept-top span:last-child { font-variant-numeric: tabular-nums; color: #8b97a8; }
.console-page .cm-dept-product { margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; font-weight: 600; color: #374151; }
.console-page .cm-dept-item em { display: block; margin-top: 1px; font-size: 9px; font-style: normal; color: #2fa85b; }
.console-page .cm-dept-item.is-empty .cm-dept-product { color: #a8b1bf; font-weight: 500; }
.console-page .cm-dept-item.is-empty em { color: #a8b1bf; }
.console-page .cm-asset-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 9px; }
.console-page .cm-asset-box { padding: 8px 10px; border: 1px solid #e8edf5; border-radius: 8px; background: #f7f9fc; }
.console-page .cm-asset-box span { display: block; font-size: 10px; color: #8b97a8; }
.console-page .cm-asset-box b { display: block; margin-top: 2px; font-size: 16px; line-height: 1.1; font-variant-numeric: tabular-nums; color: #1f2937; }
.console-page .cm-asset-box small { display: block; margin-top: 2px; font-size: 9px; color: #9ca3af; }
.console-page .cm-asset-box.is-havoc { border-color: #f4dfb9; background: #fff8e9; }
.console-page .cm-asset-box.is-havoc b { color: #b86e00; }
.console-page .cm-asset-box.is-total { border-color: #c8e9dc; background: #ecf9f3; }
.console-page .cm-asset-box.is-total b { color: #12866f; }
.console-page .cm-hw-strip { margin-top: 9px; padding: 8px 9px; border: 1px solid #eef2f8; border-radius: 8px; background: #fcfdff; }
.console-page .cm-hw-strip { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px 12px; }
.console-page .cm-hw-metric-top { display: flex; align-items: center; justify-content: space-between; gap: 4px; font-size: 10px; color: #8b97a8; }
.console-page .cm-hw-metric-top b { color: #374151; font-size: 10px; font-weight: 600; font-variant-numeric: tabular-nums; }
.console-page .cm-hw-metric.is-warn .cm-hw-metric-top b { color: #d48806; }
.console-page .cm-hw-metric.is-danger .cm-hw-metric-top b { color: #e84545; }
.console-page .cm-meter { display: block; height: 3px; margin-top: 4px; overflow: hidden; border-radius: 999px; background: #e9eef5; }
.console-page .cm-meter i { display: block; height: 100%; border-radius: inherit; background: #67c23a; }
.console-page .cm-hw-metric.is-warn .cm-meter i { background: #e6a23c; }
.console-page .cm-hw-metric.is-danger .cm-meter i { background: #f56c6c; }
.console-page .cm-rows { display: flex; flex-direction: column; gap: 6px; padding: 0 16px 16px; }
.console-page .cm-device-row { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; padding: 10px 12px; border: 1px solid #e8edf5; border-radius: 9px; background: #fff; cursor: pointer; transition: border-color .18s ease, box-shadow .18s ease; }
.console-page .cm-device-row:hover { border-color: #cfe1ff; box-shadow: 0 5px 16px -12px rgba(30, 64, 175, .35); }
.console-page .cm-row-title { display: flex; flex-direction: column; gap: 1px; }
.console-page .cm-row-title b { font-size: 12px; color: #1f2937; }
.console-page .cm-row-title small { font-size: 10px; color: #9ca3af; }
.console-page .cm-row-chips { display: flex; flex-wrap: wrap; gap: 5px; flex: 1; }
.console-page .cm-row-chips span { padding: 2px 6px; border: 1px solid #e7ecf4; border-radius: 5px; background: #f7f9fc; color: #64748b; font-size: 10px; }
.console-page .cm-empty { padding: 34px 16px; text-align: center; font-size: 12px; color: #9ca3af; }
.console-page .cm-account-table { border-top: 1px solid #eef2f8; }
.console-page .cm-filter-note { display: flex; align-items: center; gap: 6px; padding: 8px 16px; border-top: 1px solid #eef2f8; background: #f8fbff; font-size: 11px; color: #64748b; }
.console-page .cm-total-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 14px; border: 1px solid var(--demo-border); border-radius: 10px; background: #fff; box-shadow: var(--demo-card-shadow); font-size: 12px; color: #4b5563; }
.console-page .cm-total-bar b { color: #1f2937; font-variant-numeric: tabular-nums; }

@media (max-width: 1080px) {
  .console-page .cm-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 720px) {
  .console-page .status-page { padding: 10px; gap: 10px; }
  .console-page .cm-summary-card { align-items: stretch; }
  .console-page .cm-summary-right { width: 100%; }
  .console-page .cm-summary-stat { flex: 1; min-width: 0; }
  .console-page .trend-kpis { grid-template-columns: 1fr; }
  .console-page .cm-grid { grid-template-columns: 1fr; padding: 0 10px 10px; }
  .console-page .cm-list-head { padding: 11px 10px 9px; }
  .console-page .cm-rows { padding: 0 10px 10px; }
}
@media (max-width: 540px) {
  .console-page .cm-grid { grid-template-columns: 1fr; }
  .console-page .cm-summary-right { flex-direction: column; }
  .console-page .cm-list-head-left { width: 100%; justify-content: space-between; }
}

</style>
