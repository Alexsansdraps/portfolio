<script setup lang="ts">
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

/* Ancre de chaque service sur cette page (anciens liens en #…) : l'adresse de sa page dédiée, dans la langue de la page. */
const ancre = (id: string) => (en.value ? SERVICES_EN[id] ?? id : id)

/* Page récapitulative courte : les services rangés par famille, d'un coup d'œil.
   Le détail (ce qui est compris, exemples, questions) est sur la page de chaque service. */
const familles = computed(() => [
  { t: tr('Votre site', 'Your website'), ids: ['site-vitrine', 'boutique-en-ligne', 'refonte'] },
  { t: tr('Être visible en ligne', 'Being visible online'), ids: ['referencement', 'presence-en-ligne'] },
  { t: tr('Vos outils de travail', 'Your business tools'), ids: ['outils-sur-mesure'] },
].map(f => ({
  t: f.t,
  services: f.ids
    .map(id => c.value.services.find(s => s.id === id))
    .filter(s => s !== undefined)
    .map(s => ({ ...s, ancre: ancre(s.id) })),
})))
</script>

<template>
  <main>
    <section class="s-hero wrap">
      <h1 v-if="!en" class="s-h1 rise d1">Je peux m’occuper <em>de tout.</em></h1>
      <h1 v-else class="s-h1 rise d1">I can take care <em>of everything.</em></h1>
      <p class="lead rise d2">
        {{ tr(
          'Vous me confiez tout, ou seulement ce qui vous manque. Et si votre idée n’est pas dans la liste, parlez-m’en quand même.',
          'You can hand everything over to me, or just the part you’re missing. And if your idea isn’t on the list, tell me about it anyway.',
        ) }}
      </p>
      <NuxtLink :to="chemin('/realisations')" class="link s-real rise d3">{{ tr('Voir mes réalisations', 'See my work') }} →</NuxtLink>
    </section>

    <section class="wrap fams" :aria-label="tr('Mes services', 'My services')">
      <div v-for="(f, i) in familles" :key="f.t" class="fam" data-reveal>
        <h2 class="fam-t"><span class="fam-n">{{ String(i + 1).padStart(2, '0') }}</span>{{ f.t }}</h2>
        <ul class="fam-list">
          <li v-for="s in f.services" :id="s.ancre" :key="s.id">
            <NuxtLink :to="chemin(`/services/${s.id}`)" class="row">
              <span class="row-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" v-html="s.icon" />
              </span>
              <span>
                <span class="row-t">{{ s.title }}</span>
                <span class="row-d">{{ s.short }}</span>
              </span>
              <span class="arr" aria-hidden="true">→</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
      <div id="maintenance" class="fam" data-reveal>
        <h2 class="fam-t"><span class="fam-n">04</span>{{ tr('Le suivi', 'Ongoing care') }}</h2>
        <p class="fam-p">{{ c.maintenance.text }}</p>
      </div>
    </section>

    <CtaBand
      :title="tr('Chaque projet est différent, alors on en discute.', 'Every project is different, so let’s talk it through.')"
      :text="tr(
        'Je pars de votre budget : on peut commencer petit et faire grandir le projet ensuite. Le premier rendez-vous dure une heure, il est gratuit et sans engagement, en visio ou en vrai.',
        'I start from your budget: we can start small and grow the project later. The first meeting lasts one hour and is free with no obligation, by video call or in person.',
      )"
    />
  </main>
</template>

<style scoped>
.s-hero { padding-top: clamp(40px, 7vw, 96px); padding-bottom: clamp(36px, 5vw, 64px); }
.s-h1 {
  margin-top: 20px; font-weight: 800; font-stretch: 116%;
  font-size: clamp(40px, 6.2vw, 84px); line-height: .98; letter-spacing: -.03em; max-width: 16ch;
}
.s-h1 em { font-style: normal; color: var(--color-wine); }
.s-hero .lead { margin-top: 24px; max-width: 58ch; }
.s-real { display: inline-block; margin-top: 20px; }

/* une famille par ligne : son nom à gauche, ses services à droite */
.fam {
  display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.6fr); gap: 18px clamp(32px, 6vw, 96px);
  align-items: start; padding-block: clamp(28px, 4vw, 48px); border-top: 1px solid var(--color-line);
}
.fam-t { font-weight: 760; font-stretch: 112%; font-size: clamp(24px, 2.6vw, 34px); line-height: 1.1; letter-spacing: -.015em; }
.fam-n { display: block; margin-bottom: 8px; font-size: 14px; font-weight: 600; font-stretch: 100%; letter-spacing: 0; color: var(--color-wine); }
.fam-list { list-style: none; display: flex; flex-direction: column; }
.fam-list li + li { border-top: 1px solid var(--color-line); }
.row {
  display: grid; grid-template-columns: 48px minmax(0, 1fr) auto; gap: 18px; align-items: center;
  padding: 18px 0; color: var(--color-ink); text-decoration: none;
}
.fam-list li:first-child .row { padding-top: 0; }
.fam-list li:last-child .row { padding-bottom: 0; }
.row-ic { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--color-wine); color: #fff; }
.row-ic svg { width: 22px; height: 22px; }
.row-t { display: block; font-weight: 720; font-stretch: 108%; font-size: clamp(19px, 1.7vw, 22px); line-height: 1.2; letter-spacing: -.01em; transition: color .2s; }
.row-d { display: block; margin-top: 4px; font-size: 16px; line-height: 1.5; color: var(--color-graphite); }
.row .arr { font-size: 20px; font-weight: 700; color: var(--color-wine); transition: transform .2s; }
.row:hover .row-t { color: var(--color-wine); }
.row:hover .arr { transform: translateX(4px); }
.fam-p { font-size: 17px; line-height: 1.6; color: var(--color-graphite); max-width: 56ch; }

@media (max-width: 800px) { .fam { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) { .row-t, .row .arr { transition: none; } }
</style>
