<template>
  <div class="min-h-screen bg-dark-900 text-gray-100">
    <!-- 导航栏 -->
    <nav class="fixed top-0 left-0 right-0 z-50 glass-effect">
      <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center">
            <span class="text-white font-bold text-sm">G</span>
          </div>
          <span class="font-semibold text-lg">GLM Design to Code</span>
          <span class="text-xs px-2 py-0.5 rounded-full bg-accent-purple/20 text-accent-purple border border-accent-purple/30">Mode 1</span>
        </div>

        <div class="flex items-center gap-4">
          <span class="text-xs text-gray-500">
            今日剩余 <span :class="dailyCount >= DAILY_LIMIT ? 'text-red-400' : 'text-accent-green'">{{ DAILY_LIMIT - dailyCount }}</span>/{{ DAILY_LIMIT }} 次
          </span>
          <a href="https://github.com/OreeeeeeeoMax/glm-design-to-code" target="_blank" class="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1.5">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            GitHub
          </a>
        </div>
      </div>
    </nav>

    <!-- 主内容区 -->
    <main class="pt-20 pb-12 px-6">
      <div class="max-w-7xl mx-auto">

        <!-- Hero 区域 -->
        <section class="text-center mb-16 animate-fade-in">
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span class="gradient-text">参考设计风格</span>
            <span class="text-white"> → </span>
            <span class="text-gray-300">生成全新网页</span>
          </h1>
          <p class="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            上传你喜欢的网站截图或设计图，<span class="text-accent-blue font-medium">GLM-5V-Turbo</span> 理解其视觉风格后，
            生成<span class="text-accent-green font-medium">同风格的全新可运行网页</span> — 不是像素复刻，而是灵感再创造
          </p>

          <!-- 特性标签 -->
          <div class="flex flex-wrap justify-center gap-3 mb-10">
            <span class="px-4 py-2 rounded-full glass-effect text-sm text-gray-300 flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-accent-green"></span>
              风格理解
            </span>
            <span class="px-4 py-2 rounded-full glass-effect text-sm text-gray-300 flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-accent-blue"></span>
              灵感再创造
            </span>
            <span class="px-4 py-2 rounded-full glass-effect text-sm text-gray-300 flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-accent-purple"></span>
              代码生成
            </span>
            <span class="px-4 py-2 rounded-full glass-effect text-sm text-gray-300 flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-accent-yellow"></span>
              实时预览
            </span>
          </div>
        </section>

        <!-- 核心工作区：左右分栏对比 -->
        <section class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">

          <!-- 左侧：上传区域 + 原图展示 -->
          <div class="glass-effect rounded-2xl p-6">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-lg font-semibold flex items-center gap-2">
                <svg class="w-5 h-5 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                风格参考图
              </h2>
              <span v-if="originalImage" class="text-xs text-gray-500">{{ originalImageName }}</span>
            </div>

            <!-- 上传区域 -->
            <div
              v-if="!originalImage"
              @dragover.prevent="onDragOver"
              @dragleave.prevent="onDragLeave"
              @drop.prevent="onDrop"
              @click="$refs.fileInput.click()"
              :class="[
                'border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300',
                isDragging ? 'border-accent-blue bg-accent-blue/5' : 'border-dark-500 hover:border-gray-600'
              ]"
            >
              <input ref="fileInput" type="file" accept="image/*" @change="onFileSelect" class="hidden" />
              <svg class="w-16 h-16 mx-auto mb-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>
              <p class="text-gray-400 mb-2">拖拽或点击上传你喜欢的网站截图 / 设计图</p>
              <p class="text-xs text-gray-600">AI 将理解其风格，生成同类型的全新网页</p>
            </div>

            <!-- 图片预览 -->
            <div v-else class="relative group">
              <img :src="originalImage" alt="风格参考图" class="w-full rounded-xl border border-dark-500" />
              <button
                @click="clearImage"
                class="absolute top-3 right-3 p-2 rounded-lg bg-dark-900/80 text-gray-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
              <!-- 使用示例图片按钮 -->
              <button
                @click="useDemoImage"
                class="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-accent-purple/90 text-white text-xs font-medium hover:bg-accent-purple transition-colors opacity-0 group-hover:opacity-100 transition-all"
              >
                使用示例参考图
              </button>
            </div>
          </div>

          <!-- 右侧：生成结果 + 预览 -->
          <div class="glass-effect rounded-2xl p-6">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-lg font-semibold flex items-center gap-2">
                <svg class="w-5 h-5 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
                AI 生成结果
              </h2>
              <div v-if="generatedCode" class="flex gap-2">
                <button @click="activeTab = 'preview'" :class="['px-3 py-1 rounded-md text-xs font-medium transition-colors', activeTab === 'preview' ? 'bg-accent-green/20 text-accent-green' : 'text-gray-500 hover:text-gray-300']">预览</button>
                <button @click="activeTab = 'code'" :class="['px-3 py-1 rounded-md text-xs font-medium transition-colors', activeTab === 'code' ? 'bg-accent-blue/20 text-accent-blue' : 'text-gray-500 hover:text-gray-300']">代码</button>
              </div>
            </div>

            <!-- 等待状态 / 生成中 / 结果展示 -->
            <div v-if="!generatedCode && !isGenerating" class="flex flex-col items-center justify-center h-96 text-gray-600">
              <svg class="w-20 h-20 mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
              <p class="text-sm">上传参考图后，AI 将基于其风格生成全新网页</p>
            </div>

            <!-- 生成中动画 -->
            <div v-else-if="isGenerating" class="flex flex-col items-center justify-center h-96 px-4">
              <!-- 进度环 -->
              <div class="relative w-24 h-24 mb-6">
                <svg class="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke-width="4" class="stroke-dark-500"/>
                  <circle cx="50" cy="50" r="42" fill="none" stroke-width="4" stroke-linecap="round"
                    class="transition-all duration-1000 ease-out"
                    :class="progressColor"
                    :stroke-dasharray="264"
                    :stroke-dashoffset="264 - (264 * progress / 100)"
                  />
                </svg>
                <div class="absolute inset-0 flex items-center justify-center">
                  <span class="text-xl font-bold" :class="progressColor">{{ Math.round(progress) }}%</span>
                </div>
              </div>

              <!-- 进度条 -->
              <div class="w-full max-w-xs mb-4">
                <div class="h-1.5 rounded-full bg-dark-500 overflow-hidden">
                  <div class="h-full rounded-full transition-all duration-1000 ease-out"
                    :class="progressColor"
                    :style="{ width: progress + '%' }"
                  />
                </div>
              </div>

              <p class="text-sm text-gray-300 mb-1">GLM-5V-Turbo 正在理解设计风格...</p>
              <p class="text-xs text-gray-500 mb-1">{{ generatingStatus }}</p>
              <p class="text-xs text-gray-600">预计剩余 {{ estimatedTime }}s</p>
            </div>

            <!-- 预览模式 -->
            <div v-else-if="activeTab === 'preview'" class="rounded-xl overflow-hidden border border-dark-500 bg-white" style="height: 480px;">
              <iframe :srcdoc="generatedCode" class="w-full h-full border-0" sandbox="allow-scripts" title="生成的网页预览"></iframe>
            </div>

            <!-- 代码模式 -->
            <div v-else class="rounded-xl overflow-hidden border border-dark-500 bg-dark-800" style="max-height: 480px; overflow: auto;">
              <pre class="code-block p-4 text-gray-300 whitespace-pre-wrap break-words"><code>{{ generatedCode }}</code></pre>
            </div>

            <!-- 操作按钮 -->
            <div v-if="generatedCode" class="flex gap-3 mt-4">
              <button @click="copyCode" class="flex-1 px-4 py-2.5 rounded-xl bg-accent-blue hover:bg-accent-blue/90 text-white text-sm font-medium transition-colors flex items-center justify-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                {{ copied ? '已复制!' : '复制代码' }}
              </button>
              <button @click="downloadHtml" class="px-4 py-2.5 rounded-xl bg-dark-600 hover:bg-dark-500 text-white text-sm font-medium transition-colors flex items-center justify-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                下载 HTML
              </button>
            </div>
          </div>
        </section>

        <!-- 生成按钮（在图片上传后显示） -->
        <div v-if="originalImage && !generatedCode && !isGenerating" class="text-center mb-12">
          <button
            @click="generateCode"
            class="px-8 py-4 rounded-2xl bg-gradient-to-r from-accent-purple via-accent-blue to-accent-green text-white font-semibold text-lg hover:shadow-lg hover:shadow-accent-blue/25 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <span class="flex items-center gap-3">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              基于参考图风格生成网页
            </span>
          </button>
          <p class="text-xs text-gray-600 mt-3">Powered by GLM-5V-Turbo 多模态大模型</p>

          <!-- 错误提示 -->
          <div v-if="errorMessage" class="mt-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center max-w-md mx-auto">
            {{ errorMessage }}
          </div>
        </div>

        <!-- 技术说明区域 -->
        <section class="glass-effect rounded-2xl p-8 mb-12">
          <h2 class="text-xl font-bold mb-6 text-center">工作原理</h2>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div class="text-center">
              <div class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-accent-purple/10 flex items-center justify-center">
                <span class="text-2xl font-bold text-accent-purple">1</span>
              </div>
              <h3 class="font-semibold mb-2 text-sm">上传风格参考</h3>
              <p class="text-xs text-gray-500 leading-relaxed">丢一张你喜欢的网站截图、设计稿或手绘草图</p>
            </div>
            <div class="text-center">
              <div class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-accent-blue/10 flex items-center justify-center">
                <span class="text-2xl font-bold text-accent-blue">2</span>
              </div>
              <h3 class="font-semibold mb-2 text-sm">AI 理解风格</h3>
              <p class="text-xs text-gray-500 leading-relaxed">GLM-5V-Turbo 读懂配色、排版、布局调性和组件风格</p>
            </div>
            <div class="text-center">
              <div class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-accent-green/10 flex items-center justify-center">
                <span class="text-2xl font-bold text-accent-green">3</span>
              </div>
              <h3 class="font-semibold mb-2 text-sm">灵感再创造</h3>
              <p class="text-xs text-gray-500 leading-relaxed">基于理解的风格，生成同类型全新可运行网页代码</p>
            </div>
            <div class="text-center">
              <div class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-accent-yellow/10 flex items-center justify-center">
                <span class="text-2xl font-bold text-accent-yellow">4</span>
              </div>
              <h3 class="font-semibold mb-2 text-sm">预览 & 导出</h3>
              <p class="text-xs text-gray-500 leading-relaxed">实时预览效果，一键复制代码或下载完整 HTML 文件</p>
            </div>
          </div>
        </section>

        <!-- Demo 展示区：Linear 官网复刻 -->
        <section id="demo" class="mb-12">
          <div class="text-center mb-8">
            <h2 class="text-2xl font-bold mb-3">Demo 演示：参考 <span class="gradient-text">Linear 官网</span> 风格生成</h2>
            <p class="text-gray-500 text-sm">以 Linear 官网为风格参考，GLM-5V-Turbo 生成了以下同风格的全新页面（非像素复刻）</p>
          </div>

          <div class="glass-effect rounded-2xl overflow-hidden">
            <!-- Demo 导航栏 -->
            <div class="bg-dark-800 px-6 py-3 flex items-center justify-between border-b border-dark-600">
              <div class="flex items-center gap-4">
                <div class="flex gap-1.5">
                  <span class="w-3 h-3 rounded-full bg-red-500/80"></span>
                  <span class="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                  <span class="w-3 h-3 rounded-full bg-green-500/80"></span>
                </div>
                <span class="text-xs text-gray-500 font-mono">linear-app-clone.html</span>
              </div>
              <div class="flex gap-2">
                <button @click="openDemoInNewTab" class="px-3 py-1 rounded-md bg-dark-600 text-xs text-gray-400 hover:text-white transition-colors">新窗口打开</button>
                <button @click="copyDemoCode" class="px-3 py-1 rounded-md bg-accent-purple/20 text-xs text-accent-purple hover:bg-accent-purple/30 transition-colors">复制代码</button>
              </div>
            </div>

            <!-- Demo 内容 iframe -->
            <iframe
              ref="demoIframe"
              :srcdoc="demoLinearPage"
              class="w-full border-0"
              style="height: 800px; background: white;"
              sandbox="allow-scripts allow-same-origin"
              title="Linear 官网复刻演示"
            ></iframe>
          </div>
        </section>

        <!-- 页脚 -->
        <footer class="text-center text-gray-600 text-sm pt-8 border-t border-dark-700">
          <p>Built with <span class="text-accent-red">&hearts;</span> using GLM-5V-Turbo & Vue 3 & Tailwind CSS</p>
          <p class="mt-2 text-xs">开源项目 · MIT License · <a href="https://github.com/OreeeeeeeoMax/glm-design-to-code" class="text-accent-blue hover:underline">GitHub</a></p>
        </footer>

      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import demoLinearPage from './assets/demo-linear.html?raw'

// 状态管理
const originalImage = ref(null)
const originalImageName = ref('')
const generatedCode = ref('')
const isGenerating = ref(false)
const isDragging = ref(false)
const activeTab = ref('preview')
const copied = ref(false)
const generatingStatus = ref('正在连接 GLM-5V-Turbo...')
const progress = ref(0)
const estimatedTime = ref(30)
const startTime = ref(0)
const progressTimer = ref(null)
const fileInput = ref(null)
const demoIframe = ref(null)

// 文件处理
const onDragOver = () => { isDragging.value = true }
const onDragLeave = () => { isDragging.value = false }

const onDrop = (e) => {
  isDragging.value = false
  const file = e.dataTransfer.files[0]
  if (file && file.type.startsWith('image/')) {
    handleFile(file)
  }
}

const onFileSelect = (e) => {
  const file = e.target.files[0]
  if (file) handleFile(file)
}

const handleFile = (file) => {
  const reader = new FileReader()
  reader.onload = (e) => {
    originalImage.value = e.target.result
    originalImageName.value = file.name
  }
  reader.readAsDataURL(file)
}

const clearImage = () => {
  originalImage.value = null
  originalImageName.value = ''
  generatedCode.value = ''
}

const useDemoImage = () => {
  // 使用 Linear 官网的 OG 图片作为示例
  originalImage.value = 'https://linear.app/static/og/homepage.jpg'
  originalImageName.value = 'linear-homepage.jpg'
}

// 每日使用次数管理
const DAILY_LIMIT = 2
const getDailyCount = () => {
  const today = new Date().toISOString().slice(0, 10)
  const stored = localStorage.getItem('glm-dtc-daily')
  if (stored) {
    const { date, count } = JSON.parse(stored)
    if (date === today) return count
  }
  return 0
}
const incrementDailyCount = () => {
  const today = new Date().toISOString().slice(0, 10)
  const count = getDailyCount() + 1
  localStorage.setItem('glm-dtc-daily', JSON.stringify({ date: today, count }))
  return count
}
const dailyCount = ref(getDailyCount())

// 进度条颜色
const progressColor = computed(() => {
  if (progress.value < 30) return 'stroke-accent-blue text-accent-blue bg-accent-blue'
  if (progress.value < 70) return 'stroke-accent-purple text-accent-purple bg-accent-purple'
  return 'stroke-accent-green text-accent-green bg-accent-green'
})

// 错误提示
const errorMessage = ref('')

// 代码生成（调用真实 GLM-5V-Turbo API）
const generateCode = async () => {
  // 检查每日次数
  if (dailyCount.value >= DAILY_LIMIT) {
    errorMessage.value = `今日免费次数已用完（${DAILY_LIMIT}次/天），明天再来吧！`
    return
  }

  isGenerating.value = true
  errorMessage.value = ''
  progress.value = 0
  startTime.value = Date.now()

  const steps = [
    { at: 0,  text: '正在连接 GLM-5V-Turbo...' },
    { at: 8,  text: '正在理解设计风格...' },
    { at: 20, text: '识别配色方案和排版调性...' },
    { at: 35, text: '分析组件类型与布局结构...' },
    { at: 55, text: '生成全新页面 HTML 结构...' },
    { at: 75, text: '应用 Tailwind CSS 样式...' },
    { at: 88, text: '优化响应式适配...' },
  ]
  const estimatedTotal = 35 // 预估总秒数

  // 平滑进度推进（基于时间）
  progressTimer.value = setInterval(() => {
    const elapsed = (Date.now() - startTime.value) / 1000
    const remaining = Math.max(0, Math.ceil(estimatedTotal - elapsed))
    estimatedTime.value = remaining

    // 用 ease-out 曲线：前期快、后期慢，卡在 90%
    if (elapsed < estimatedTotal * 0.7) {
      // 前 70% 时间推进到 85%
      progress.value = (elapsed / (estimatedTotal * 0.7)) * 85
    } else {
      // 后 30% 时间从 85% 缓慢到 92%
      const extraElapsed = elapsed - estimatedTotal * 0.7
      progress.value = 85 + (extraElapsed / (estimatedTotal * 0.3)) * 7
    }
    progress.value = Math.min(progress.value, 92)

    // 更新步骤文字
    for (let i = steps.length - 1; i >= 0; i--) {
      if (progress.value >= steps[i].at) {
        generatingStatus.value = steps[i].text
        break
      }
    }
  }, 200)

  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        image: originalImage.value,
        dailyCount: dailyCount.value
      })
    })

    clearInterval(progressTimer.value)

    if (!response.ok) {
      const data = await response.json()
      if (data.limitReached) {
        errorMessage.value = data.error
      } else {
        errorMessage.value = data.error || '生成失败，请稍后重试'
      }
      progress.value = 0
      return
    }

    // 完成动画
    progress.value = 92
    generatingStatus.value = '即将完成...'
    await new Promise(r => setTimeout(r, 300))
    progress.value = 96
    await new Promise(r => setTimeout(r, 200))
    progress.value = 100
    await new Promise(r => setTimeout(r, 300))

    const data = await response.json()
    generatedCode.value = data.code
    activeTab.value = 'preview'
    dailyCount.value = incrementDailyCount()
  } catch (error) {
    clearInterval(progressTimer.value)
    errorMessage.value = '网络错误，请检查网络后重试'
    progress.value = 0
    console.error('Generate error:', error)
  } finally {
    isGenerating.value = false
  }
}

onUnmounted(() => {
  if (progressTimer.value) clearInterval(progressTimer.value)
})

// 复制代码
const copyCode = async () => {
  try {
    await navigator.clipboard.writeText(generatedCode.value)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  } catch (err) {
    console.error('复制失败:', err)
  }
}

// 下载 HTML
const downloadHtml = () => {
  const blob = new Blob([generatedCode.value], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'generated-page.html'
  a.click()
  URL.revokeObjectURL(url)
}

// Demo 相关方法
const openDemoInNewTab = () => {
  const win = window.open('', '_blank')
  win.document.write(demoLinearPage)
  win.document.close()
}

const copyDemoCode = async () => {
  try {
    await navigator.clipboard.writeText(demoLinearPage)
    alert('Demo 代码已复制到剪贴板！')
  } catch (err) {
    console.error('复制失败:', err)
  }
}
</script>
