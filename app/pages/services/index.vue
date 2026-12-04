<script setup lang="ts">
import { business } from '~/data/site'

const { tr, chemin, en } = useLangue()
const c = useContenu()

usePageSeo({
  title: tr('Services : site internet, SEO et réseaux sociaux à Mulhouse', 'Services: websites, SEO and social media in Mulhouse, Alsace'),
  description: tr(
    'Site vitrine, boutique en ligne, référencement (SEO), réseaux sociaux, refonte Wix ou Shopify, logiciel métier : tout ce que je fais, en freelance à Mulhouse.',
    'Business websites, online shops, SEO, social media, Wix or Shopify redesigns, custom software: everything I do as a freelance web developer in Mulhouse.',
  ),
  path: '/services',
})

/* Le détail de chaque service (données structurées Service comprises) est sur sa propre page. */
useJsonLd([
  breadcrumb([[tr('Accueil', 'Home'), '/'], ['Services', '/services']]),
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'itemListElement': c.value.services.map((s, i) => ({
      '@type': 'ListItem',
      'position': i + 1,
      'url': absoluteUrl(chemin(`/services/${s.id}`)),
      'name': s.title,
    })),
  },
])

/* Ancre de chaque service sur cette page : l'adresse de sa page dédiée, dans la langue de la page. */
const ancre = (id: string) => (en.value ? SERVICES_EN[id] ?? id : id)
const list = computed(() => c.value.services.map(s => ({
  ...s,
  ancre: ancre(s.id),
  ref: s.project ? c.value.projects.find(p => p.slug === s.project) : undefined,
})))
</script>

<template>
  <main>
    <section class="s-hero wrap">
      <h1 v-if="!en" class="s-h1 rise d1">Je peux m’occuper <em>de tout.</em></h1>
      <h1 v-else class="s-h1 rise d1">I can take care <em>of everything.</em></h1>
      <p class="lead rise d2">
        {{ tr(
          'Un site, une boutique en ligne, votre référencement, vos réseaux sociaux, une refonte, un logiciel pour votre métier : vous me confiez tout, ou seulement ce qui vous manque. Et si votre idée n’est pas dans la liste, parlez-m’en quand même.',
          'A website, an online shop, your search rankings, your social media, a redesign, software for your business: you can hand it all over to me, or just the part you’re missing. And if your idea isn’t on the list, tell me about it anyway.',
        ) }}
      </p>
      <nav class="s-toc rise d3" aria-label="Services">
        <a v-for="(s, i) in list" :key="s.id" :href="`#${s.ancre}`">
          <span>{{ String(i + 1).padStart(2, '0') }}</span>{{ s.title }}
        </a>
      </nav>
    </section>

    <section class="wrap s-rdv" :aria-label="tr('Premier rendez-vous gratuit', 'Free first meeting')">
      <div class="s-rdv-in" data-reveal>
        <div>
          <p class="s-rdv-t">{{ tr('Chaque projet est différent, alors on commence par en discuter.', 'Every project is different, so we start by talking it through.') }}</p>
          <p class="s-rdv-p">{{ tr('Je pars de votre budget : on peut commencer petit et faire grandir le projet ensuite. Le premier rendez-vous dure une heure, il est gratuit et sans engagement, en visio ou en vrai.', 'I start from your budget: we can start small and grow the project later. The first meeting lasts one hour and is free with no obligation, by video call or in person.') }}</p>
        </div>
        <a :href="business.booking" class="btn" target="_blank" rel="noopener">{{ tr('Réserver mon rendez-vous', 'Book my meeting') }} <span class="arr" aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section v-for="(s, i) in list" :id="s.ancre" :key="s.id" class="s-block" :class="{ alt: i % 2 === 1 }" :aria-labelledby="`${s.ancre}-t`">
      <div class="wrap s-grid">
        <div class="s-main" data-reveal>
          <span class="s-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h2 :id="`${s.ancre}-t`" class="h2"><NuxtLink :to="chemin(`/services/${s.id}`)" class="s-h2-link">{{ s.title }}</NuxtLink></h2>
          <p class="lead">{{ s.long }}</p>
          <div class="s-actions">
            <a :href="business.booking" class="btn" target="_blank" rel="noopener">{{ tr('Parlons de votre projet', 'Let’s talk about your project') }} <span class="arr" aria-hidden="true">↗</span></a>
            <NuxtLink :to="chemin(`/services/${s.id}`)" class="link">{{ s.linkText }} →</NuxtLink>
          </div>
        </div>
        <div class="s-side" data-reveal>
          <p class="s-label">{{ tr('Ce qui est compris', 'What’s included') }}</p>
          <ul class="s-list">
            <li v-for="it in s.includes" :key="it">{{ it }}</li>
          </ul>
          <NuxtLink v-if="s.ref" :to="chemin(`/realisations/${s.ref.slug}`)" class="s-ref">
            <img :src="s.ref.cover.src" :alt="''" width="1440" height="900" loading="lazy" decoding="async">
            <span class="s-ref-t">
              <small>{{ tr('Exemple', 'Example') }}</small>
              {{ s.ref.name }}
              <span class="arr" aria-hidden="true">→</span>
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section id="maintenance" class="wrap s-maint" data-reveal>
      <h2 class="h2">{{ c.maintenance.title }}</h2>
      <p class="lead">{{ c.maintenance.text }}</p>
    </section>

    <section class="section wrap" aria-labelledby="m-title">
      <div class="sec-head" data-reveal>
        <h2 id="m-title" class="h2">{{ tr('Comment on travaille ensemble', 'How we work together') }}</h2>
      </div>
      <MethodSteps />
    </section>

    <section class="section wrap faq-sec" aria-labelledby="f-title">
      <div class="sec-head" data-reveal>
        <h2 id="f-title" class="h2">{{ tr('Questions fréquentes', 'Frequently asked questions') }}</h2>
      </div>
      <FaqList :schema="false" />
    </section>

    <CtaBand />
  </main>
</template>

<style scoped>
.s-hero { padding-top: clamp(40px, 7vw, 96px); padding-bottom: clamp(48px, 6vw, 80px); }
.s-h1 {
  margin-top: 20px; font-weight: 800; font-stretch: 116%;
  font-size: clamp(40px, 6.2vw, 84px); line-height: .98; letter-spacing: -.03em; max-width: 16ch;
}
.s-h1 em { font-style: normal; color: var(--color-wine); }
.s-hero .lead { margin-top: 24px; }
.s-toc { margin-top: 36px; display: flex; flex-wrap: wrap; gap: 10px; }
.s-toc a {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 10px 16px; border-radius: 999px; border: 1px solid var(--color-line);
  color: var(--color-ink); text-decoration: none; font-weight: 560; font-size: 15px;
  transition: border-color .2s, background .2s;
}
.s-toc a span { font-size: 14px; color: var(--color-wine); }
.s-toc a:hover { border-color: var(--color-wine); background: #fff; }

.s-rdv { padding-bottom: clamp(40px, 6vw, 72px); }
.s-rdv-in {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px 32px;
  padding: clamp(24px, 3.5vw, 40px); border-radius: 24px; background: var(--color-blush);
}
.s-rdv-t { margin-top: 10px; font-weight: 760; font-stretch: 110%; font-size: clamp(22px, 2.4vw, 30px); line-height: 1.15; letter-spacing: -.015em; max-width: 30ch; }
.s-rdv-p { margin-top: 8px; color: var(--color-graphite); }
.s-block { padding-block: clamp(56px, 8vw, 104px); border-top: 1px solid var(--color-line); }
.s-block.alt { background: var(--color-sand); }
.s-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: clamp(32px, 6vw, 96px); align-items: start; }
.s-num { font-size: 14px; color: var(--color-wine); }
.s-main .h2 { margin-top: 10px; }
.s-main .lead { margin-top: 20px; }
.s-actions { margin-top: 28px; display: flex; flex-wrap: wrap; align-items: center; gap: 14px 24px; }
.s-h2-link { color: inherit; text-decoration: none; }
.s-h2-link:hover { color: var(--color-wine); }
.s-label { font-weight: 650; font-size: 14.5px; color: var(--color-mute); }
.s-list { list-style: none; margin-top: 16px; display: flex; flex-direction: column; }
.s-list li {
  position: relative; padding: 13px 0 13px 32px; border-bottom: 1px solid var(--color-line);
  font-size: 16.5px; line-height: 1.5;
}
.s-list li::before {
  content: "✓"; position: absolute; left: 0; top: 14px;
  display: grid; place-items: center; width: 20px; height: 20px; border-radius: 50%;
  background: var(--color-wine); color: #fff; font-size: 11px; font-weight: 700;
}
.s-ref {
  margin-top: 24px; display: grid; grid-template-columns: 120px 1fr; gap: 16px; align-items: center;
  padding: 10px; border-radius: 16px; background: #fff; border: 1px solid var(--color-line);
  color: var(--color-ink); text-decoration: none; transition: border-color .2s;
}
.s-ref:hover { border-color: var(--color-wine); }
.s-ref img { width: 120px; height: 75px; object-fit: cover; object-position: top; border-radius: 9px; }
.s-ref-t { font-weight: 700; font-size: 17px; }
.s-ref-t small { display: block; font-weight: 400; font-size: 14.5px; color: var(--color-mute); margin-bottom: 2px; }
.s-ref-t .arr { color: var(--color-wine); }

.s-maint {
  margin-top: clamp(48px, 7vw, 88px);
  padding: clamp(28px, 4vw, 48px); border-radius: 24px; background: var(--color-blush);
}
.s-maint .lead { margin-top: 12px; color: var(--color-ink); }
.faq-sec { padding-bottom: clamp(24px, 4vw, 48px); }

@media (max-width: 900px) { .s-grid { grid-template-columns: 1fr; } }
</style>
