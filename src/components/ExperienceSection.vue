<script setup>
import { useI18n } from 'vue-i18n'
import { jobs } from '../data.js'

const { t } = useI18n()
const paragraphs = ['p1', 'p2', 'p3', 'p4']
</script>

<template>
  <section id="experience" class="container section">
    <div class="section-head">
      <span class="section-number" aria-hidden="true">03</span>
      <h2 class="section-title">{{ t('experience.title') }}</h2>
    </div>

    <article v-for="job in jobs" :key="job.key" class="job">
      <div class="job-head">
        <p class="mode">{{ t(`experience.jobs.${job.key}.mode`) }}</p>
        <h3 class="company">{{ job.company }}</h3>
        <p class="role">{{ t(`experience.jobs.${job.key}.role`) }}</p>
        <ul class="stack">
          <li v-for="tech in job.stack" :key="tech">{{ tech }}</li>
        </ul>
      </div>
      <div class="job-body">
        <p v-for="p in paragraphs" :key="p">{{ t(`experience.jobs.${job.key}.${p}`) }}</p>
        <a :href="job.url" target="_blank" rel="noopener" class="link">
          {{ t('experience.companyLink') }} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  </section>
</template>

<style scoped>
.job {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 24px 64px;
  padding-bottom: 48px;
}

.job + .job {
  padding-top: 48px;
  border-top: 1px solid var(--rule);
}

.job:last-child {
  padding-bottom: 0;
}

.mode {
  font-size: 14px;
  color: var(--muted);
}

.company {
  margin-top: 4px;
  font-family: var(--font-display);
  font-size: 28px;
  letter-spacing: -0.01em;
}

.role {
  margin-top: 4px;
  font-weight: 600;
}

.stack {
  list-style: none;
  margin: 16px 0 0;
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

.job-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 720px;
  color: var(--ink-soft);
}

.link {
  align-self: flex-start;
  font-weight: 600;
  color: var(--ink);
  padding-block: 8px;
}

@media (max-width: 800px) {
  .job {
    grid-template-columns: 1fr;
  }
}
</style>
