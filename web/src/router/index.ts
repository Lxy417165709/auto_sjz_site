import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/HomePage.vue'),
    meta: { title: 'AZ - 三角洲业务自动化管理平台', description: '面向三角洲业务：一个号 3 元/月，设备不按台收费。管理台统一管理设备与账号，自动完成生产、出售、购买、库存与仓库统计，异常通知，授权按账号结算。' },
  },
  {
    path: '/features',
    name: 'features',
    component: () => import('@/pages/FeaturesPage.vue'),
    meta: { title: '业务能力 - AZ', description: '按号收费、统一管理、业务自动化、库存与仓库统计、监控通知与到期保留账号，了解 AZ 能解决哪些业务问题。' },
  },
  {
    path: '/pricing',
    name: 'pricing',
    component: () => import('@/pages/PricingPage.vue'),
    meta: { title: '按号收费 - AZ', description: '3 元/号/月，按账号实例计费，设备台数不计费。一台设备 5 个号即 15 元/月。' },
  },
  {
    path: '/start',
    name: 'start',
    component: () => import('@/pages/StartPage.vue'),
    meta: { title: '设备接入流程 - AZ', description: '图解设备扫码接入中台：网页端生成二维码、设备端扫码、网页端放行、配置账号与模块、设备自动同步运行。' },
  },
  {
    path: '/guide',
    name: 'guide',
    component: () => import('@/pages/GuidePage.vue'),
    meta: { title: '脚本使用说明 - AZ', description: '按手机系统和型号查看脚本使用说明：顶部是整体使用大流程，下方按小米、华为及具体型号拆开说明，其他机型使用默认步骤。' },
  },
  {
    path: '/tech',
    name: 'tech',
    component: () => import('@/pages/TechPage.vue'),
    meta: { title: '技术接入 - AZ', description: '面向技术评估与部署负责人：了解独立部署形态、节点扩展、授权边界、数据归属与监控能力。' },
  },
  {
    path: '/console',
    name: 'console',
    component: () => import('@/pages/ConsolePage.vue'),
    meta: { title: '管理台演示 - AZ', description: '可交互的 AZ 管理台示意：业务配置（设备、账号、业务模块）与业务状态（在线、执行、异常通知）。' },
  },
  {
    path: '/deploy',
    name: 'deploy',
    component: () => import('@/pages/DeployPage.vue'),
    meta: { title: '部署方式 - AZ', description: '独立部署客户管理系统：支持单机起步与多节点扩展，管理台、设备与数据都在自己的环境中。' },
  },
  {
    path: '/docs',
    name: 'docs',
    component: () => import('@/pages/DocsPage.vue'),
    meta: { title: '使用文档 - AZ', description: '业务快速开始、业务模块、授权计费、配置同步与监控通知，面向业务配置与日常运营。' },
  },
  {
    path: '/faq',
    name: 'faq',
    component: () => import('@/pages/FaqPage.vue'),
    meta: { title: '常见问题 - AZ', description: '按号收费、授权到期、业务模块、批量管理、监控通知与部署相关问题。' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/pages/ContactPage.vue'),
    meta: { title: '联系与咨询 - AZ', description: '咨询报价、接入方案与独立部署。' },
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]
