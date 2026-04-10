import type { VercelRequest, VercelResponse } from '@vercel/node'

const ZHIPU_API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions'

// 每日免费次数限制
const DAILY_LIMIT = 5

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // 只允许 POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.ZHIPU_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' })
  }

  try {
    const { image, dailyCount } = req.body

    if (!image) {
      return res.status(400).json({ error: 'No image provided' })
    }

    // 每日次数检查（前端传过来的计数，后端也做一次校验）
    if (dailyCount >= DAILY_LIMIT) {
      return res.status(429).json({
        error: `今日免费次数已用完（${DAILY_LIMIT}次/天），明天再来吧！`,
        limitReached: true
      })
    }

    const systemPrompt = `你是一个专业的前端开发专家。用户会给你一张网站截图或设计稿，你需要：

1. 仔细观察这张图片的设计风格（配色、排版、布局调性、组件类型）
2. 基于理解的设计风格，生成一个全新的、同风格的完整可运行网页
3. 不是像素级复刻，而是灵感再创造 — 保持风格一致但内容可以不同

要求：
- 输出完整的单个 HTML 文件，包含所有 CSS 和 JavaScript
- 使用 Tailwind CSS CDN（<script src="https://cdn.tailwindcss.com"></script>）
- 使用 Inter 字体（<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">）
- 代码整洁、语义化 HTML
- 响应式设计，适配桌面和移动端
- 只输出 HTML 代码，不要任何解释文字
- 不要用 markdown 代码块包裹，直接输出纯 HTML`

    const response = await fetch(ZHIPU_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'glm-5v-turbo',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: {
                  url: image
                }
              },
              {
                type: 'text',
                text: '请基于这张图片的设计风格，生成一个同风格的全新网页。保持配色、排版和组件风格一致，但内容可以是新的。只输出 HTML 代码。'
              }
            ]
          }
        ],
        temperature: 0.7,
        max_tokens: 16384
      })
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Zhipu API error:', response.status, errorData)
      return res.status(502).json({ error: 'AI service temporarily unavailable' })
    }

    const data = await response.json()
    let htmlContent = data.choices?.[0]?.message?.content || ''

    // 清理可能的 markdown 代码块包裹
    htmlContent = htmlContent.trim()
    if (htmlContent.startsWith('```html')) {
      htmlContent = htmlContent.slice(7)
    } else if (htmlContent.startsWith('```')) {
      htmlContent = htmlContent.slice(3)
    }
    if (htmlContent.endsWith('```')) {
      htmlContent = htmlContent.slice(0, -3)
    }
    htmlContent = htmlContent.trim()

    return res.status(200).json({
      code: htmlContent,
      usage: data.usage
    })
  } catch (error) {
    console.error('Generate error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
