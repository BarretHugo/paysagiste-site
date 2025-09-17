// nuxt.config.ts
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/icon',
    '@nuxt/image'
  ],

  // auto-import des composants sans préfixe de sous-dossier
  components: [{ path: '~/components', pathPrefix: false }],

  runtimeConfig: {
    MONGO_URI: process.env.MONGO_URI,
    ADMIN_USER: process.env.ADMIN_USER,
    ADMIN_PASS: process.env.ADMIN_PASS,
    SESSION_SECRET: process.env.SESSION_SECRET,
    public: {}
  },

  app: {
    head: {
      title: 'Mathis Paysagiste',
      meta: [
        { name: 'description', content: 'Création & entretien de jardins en Provence' }
      ]
    }
  }
})
