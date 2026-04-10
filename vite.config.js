import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'api-proxy',
      configureServer(server) {
        server.middlewares.use('/api/generate', async (req, res, next) => {
          if (req.method !== 'POST') {
            res.writeHead(405, { 'Content-Type': 'application/json' })
            return res.end(JSON.stringify({ error: 'Method not allowed' }))
          }

          const chunks = []
          for await (const chunk of req) chunks.push(chunk)
          const body = JSON.parse(Buffer.concat(chunks).toString())

          // 模拟 Vercel serverless 的 req 对象
          const event = {
            body,
            headers: req.headers,
            method: req.method,
            socket: { remoteAddress: req.socket?.remoteAddress }
          }

          // 模拟 Vercel serverless 的 res 对象
          let statusCode = 200
          let responseBody = {}
          const mockRes = {
            status(code) { statusCode = code; return mockRes },
            json(data) { responseBody = data; return mockRes }
          }

          const { default: handler } = await import('./api/generate.js')
          await handler(event, mockRes)

          res.writeHead(statusCode, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify(responseBody))
        })
      }
    }
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  server: {
    port: 3000,
    host: true
  }
})
