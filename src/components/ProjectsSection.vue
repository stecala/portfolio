<script setup>
import { useI18n } from 'vue-i18n'
import { projects } from '../data.js'

const { t } = useI18n()
const range = (n) => Array.from({ length: n }, (_, i) => i)
</script>

<template>
  <section id="projects" class="container section">
    <div class="section-head">
      <span class="section-number" aria-hidden="true">04</span>
      <h2 class="section-title">{{ t('projects.title') }}</h2>
    </div>

    <article v-for="project in projects" :key="project.key" class="project">
      <a :href="project.url" target="_blank" rel="noopener" class="shot" tabindex="-1">
        <img
          :src="project.image"
          :alt="t(`projects.items.${project.key}.imageAlt`)"
          width="1280"
          height="808"
          loading="lazy"
        />
      </a>
      <div class="body">
        <p class="kind">{{ t(`projects.items.${project.key}.kind`) }}</p>
        <h3 class="title">{{ t(`projects.items.${project.key}.title`) }}</h3>
        <p class="summary">{{ t(`projects.items.${project.key}.summary`) }}</p>
        <ul class="highlights">
          <li v-for="i in range(project.highlights)" :key="i">
            {{ t(`projects.items.${project.key}.highlights.${i}`) }}
          </li>
        </ul>
        <ul class="stack">
          <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
        </ul>
        <a :href="project.url" target="_blank" rel="noopener" class="btn btn-solid visit">
          {{ t('projects.visit') }} <span aria-hidden="true">&nbsp;↗</span>
        </a>
      </div>
    </article>
  </section>
</template>

<style scoped>
.project {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 32px 48px;
  align-items: start;
}

.shot {
  display: block;
  border: 2px solid var(--ink);
  overflow: hidden;
}

.shot img {
  width: 100%;
  height: auto;
  transition: transform 0.4s ease;
}

.shot:hover img {
  transform: scale(1.02);
}

@media (prefers-reduced-motion: reduce) {
  .shot img {
    transition: none;
  }
}

.body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.kind {
  font-size: 14px;
  color: var(--muted);
}

.title {
  font-family: var(--font-display);
  font-size: 32px;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.summary {
  font-size: 18px;
  font-weight: 500;
}

.highlights {
  margin: 4px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: var(--ink-soft);
}

.highlights li {
  position: relative;
  padding-left: 20px;
}

.highlights li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.7em;
  width: 8px;
  height: 2px;
  background: var(--accent);
}

.stack {
  list-style: none;
  margin: 6px 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.stack li {
  padding: 3px 10px;
  background: var(--paper-dark);
  font-size: 13px;
}

.visit {
  align-self: flex-start;
  margin-top: 10px;
}

@media (max-width: 900px) {
  .project {
    grid-template-columns: 1fr;
  }
}
</style>
