<script setup>
import { useI18n } from 'vue-i18n'
import { LOCALES, applyLocale } from '../i18n.js'

const { t, locale } = useI18n()

const links = [
  { id: 'about', key: 'nav.about' },
  { id: 'skills', key: 'nav.skills' },
  { id: 'experience', key: 'nav.experience' },
  { id: 'projects', key: 'nav.projects' },
  { id: 'contact', key: 'nav.contact' },
]
</script>

<template>
  <header class="header">
    <div class="container header-inner">
      <a href="#top" class="logo">Stefano Calarota<span class="dot">.</span></a>

      <nav class="nav" :aria-label="t('nav.main')">
        <a v-for="link in links" :key="link.id" :href="`#${link.id}`">{{ t(link.key) }}</a>
      </nav>

      <div class="langs" role="group" :aria-label="t('nav.language')">
        <button
          v-for="l in LOCALES"
          :key="l.code"
          type="button"
          :lang="l.code"
          :aria-pressed="locale === l.code"
          :title="l.name"
          @click="applyLocale(l.code)"
        >
          {{ l.label }}
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--paper);
  border-bottom: 2px solid var(--ink);
}

.header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 32px;
  padding-block: 14px;
}

.logo {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 22px;
  letter-spacing: -0.02em;
  text-decoration: none;
  margin-right: auto;
}

.dot {
  color: var(--accent);
}

.nav {
  display: flex;
  gap: 28px;
  font-size: 15px;
  font-weight: 500;
}

.nav a {
  text-decoration: none;
  white-space: nowrap;
  padding-block: 10px;
}

@media (max-width: 760px) {
  .nav a {
    padding-block: 6px;
  }
}

.langs {
  display: flex;
  border: 2px solid var(--ink);
}

.langs button {
  min-width: 44px;
  min-height: 40px;
  border: 0;
  background: transparent;
  color: var(--ink);
  font: 600 13px/1 var(--font-body);
  letter-spacing: 0.08em;
  cursor: pointer;
}

.langs button + button {
  border-left: 2px solid var(--ink);
}

.langs button[aria-pressed='true'] {
  background: var(--ink);
  color: var(--paper);
}

.langs button:not([aria-pressed='true']):hover {
  color: var(--accent);
}

/* On small screens the links move to their own scrollable row under the logo. */
@media (max-width: 760px) {
  .nav {
    order: 3;
    width: 100%;
    flex-wrap: wrap;
    gap: 0 18px;
    font-size: 14px;
  }
}
</style>
