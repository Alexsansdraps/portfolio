import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

/**
 * Images en plusieurs tailles, fabriquées au build : le navigateur charge la plus petite qui suffit à la taille
 * d'affichage (srcset + sizes) au lieu de l'original. Import : '~/assets/img/….webp?capture' → { src, w, h, srcset }
 * (src, w, h : la plus grande taille). Types dans app/imagetools.d.ts.
 */
const variantes: Record<string, string> = {
  capture: '480;720;960;1200;1440', // captures ordinateur, 1440 × 900
  telephone: '200;300;400;600', // captures téléphone, 600 × 1200
  portrait: '360;540;720', // portrait, 720 × 900
}

/**
 * URL canonique du site — UNE seule source de vérité
 * (canonical, données structurées, sitemap, OG images).
 * Surchargeable via NUXT_PUBLIC_SITE_URL sur l'hébergeur.
 */
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://alexandraporhansl.com'

/** Adresse qui reçoit les messages du formulaire de contact (doit être vérifiée dans Cloudflare Email Routing). */
const contactTo = 'a.porhansl96@gmail.com'

/**
 * Build Cloudflare (Workers Builds pose WORKERS_CI) : `cloudflare:email` est fourni par le runtime.
 * Partout ailleurs (dev, build local), on le remplace par une imitation qui n'envoie rien.
 */
const cloudflareBuild = !!process.env.WORKERS_CI || (process.env.NITRO_PRESET || '').startsWith('cloudflare')

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxtjs/sitemap'],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [
      tailwindcss(),
      imagetools({
        defaultDirectives: (url) => {
          const type = Object.keys(variantes).find(k => url.searchParams.has(k))
          return type ? new URLSearchParams({ w: variantes[type]!, as: 'img' }) : new URLSearchParams()
        },
      }),
    ],
  },

  site: {
    url: siteUrl,
    name: 'Alexandra Porhansl, développeuse web freelance',
    defaultLocale: 'fr',
  },

  runtimeConfig: {
    public: {
      siteUrl,
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#f6f2ec' },
        { name: 'author', content: 'Alexandra Porhansl' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        { rel: 'preload', href: '/fonts/archivo.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', type: 'image/png', href: '/favicon-48.png', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },

  sitemap: {
    exclude: ['/contact/merci', '/en/contact/thank-you'],
  },

  /*
   * Version anglaise (13/11/2026) : chaque page existe aussi sous /en, avec des adresses anglaises.
   * Mêmes fichiers de pages : la page lit la langue dans l'adresse (composables/useLangue.ts,
   * qui contient aussi la correspondance des adresses, à garder synchro avec celle-ci).
   */
  hooks: {
    'pages:extend'(pages) {
      const en: Record<string, string> = {
        'index': '/en',
        'services': '/en/services',
        'services-id': '/en/services/:id',
        'realisations': '/en/projects',
        'realisations-slug': '/en/projects/:slug',
        'parcours': '/en/about',
        'contact': '/en/contact',
        'contact-merci': '/en/contact/thank-you',
        'mentions-legales': '/en/legal-notice',
      }
      for (const p of [...pages]) {
        const path = p.name ? en[p.name] : undefined
        if (path) pages.push({ ...p, name: `en-${p.name}`, path })
      }
    },
  },

  /* Anciennes adresses (ancien site trilingue, CV) → 301 vers leur équivalent, pour garder le référencement acquis. */
  routeRules: {
    '/de': { redirect: { to: '/', statusCode: 301 } },
    '/de/**': { redirect: { to: '/', statusCode: 301 } },
    '/cv/**': { redirect: { to: '/parcours', statusCode: 301 } },
    // l'audit gratuit a été retiré (13/11/2026) : le premier rendez-vous offert se réserve depuis /contact
    '/audit-gratuit': { redirect: { to: '/contact', statusCode: 301 } },
  },

  nitro: {
    alias: cloudflareBuild ? {} : { 'cloudflare:email': '~~/server/shims/cloudflare-email' },
    // Toutes les pages sont pré-générées au build (rapides à servir) ; seul /api/contact tourne dans le Worker.
    prerender: {
      crawlLinks: true,
      routes: ['/', '/en', '/sitemap.xml'],
      // /parcours.html plutôt que /parcours/index.html : Cloudflare sert alors /parcours tel quel,
      // sans redirection vers /parcours/ (une seule URL par page, celle du canonical).
      autoSubfolderIndex: false,
      // Les anciennes adresses restent des vraies 301 servies par le Worker, pas des pages HTML de redirection.
      ignore: [/^\/(de|cv)(\/|$)/, /^\/audit-gratuit$/],
    },
    // Build Cloudflare Workers : Nitro génère la config wrangler, on y ajoute l'envoi d'e-mail
    // (Cloudflare Email Routing). destination_address verrouille le destinataire côté Cloudflare.
    cloudflare: {
      wrangler: {
        // nom du Worker dans le tableau de bord Cloudflare (sinon Nitro en déduit un du dépôt Git)
        name: 'portfolio',
        send_email: [{ name: 'CONTACT_EMAIL', destination_address: contactTo }],
        vars: { CONTACT_TO: contactTo },
      },
    },
  },
})
