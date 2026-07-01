// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: [
    'bootstrap/dist/css/bootstrap.min.css',
    '~/assets/css/variables.css',
    '~/assets/css/utilities.css',
    '~/assets/css/navbar.css',
    '~/assets/css/footer.css',
    '~/assets/css/hero.css',
    '~/assets/css/resume.css',
    '~/assets/css/projects.css',
    '~/assets/css/skills.css',
    '~/assets/css/contact.css',
  ],
  plugins: [
  ]
})
