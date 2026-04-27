import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'FuseCodeAI Docs',
  description: 'Documentation for FuseCodeAI products and APIs.',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/markdown-examples' },
      { text: 'GitHub', link: 'https://github.com/FuseCodeAI/docs' }
    ],

    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/FuseCodeAI/docs' }
    ],

    search: {
      provider: 'local'
    }
  }
})
