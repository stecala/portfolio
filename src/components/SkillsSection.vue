<script setup>
import { useI18n } from 'vue-i18n'
import { frontend, backend, softSkills, languages } from '../data.js'

const { t } = useI18n()
</script>

<template>
  <section id="skills" class="container section">
    <div class="section-head">
      <span class="section-number" aria-hidden="true">02</span>
      <h2 class="section-title">{{ t('skills.title') }}</h2>
    </div>

    <div class="columns">
      <div class="col">
        <h3 class="label">{{ t('skills.frontend') }}</h3>
        <ul>
          <li v-for="item in frontend" :key="item">{{ item }}</li>
        </ul>
      </div>
      <div class="col">
        <h3 class="label">{{ t('skills.backend') }}</h3>
        <ul>
          <li v-for="item in backend" :key="item">{{ item }}</li>
        </ul>
      </div>
      <div class="col col-wide">
        <h3 class="label">{{ t('skills.languages') }}</h3>
        <dl class="langs">
          <div v-for="lang in languages" :key="lang">
            <dt>{{ t(`skills.langs.${lang}.name`) }}</dt>
            <dd>{{ t(`skills.langs.${lang}.level`) }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <div class="soft">
      <h3 class="label">{{ t('skills.soft') }}</h3>
      <div class="soft-groups">
        <div v-for="(items, group) in softSkills" :key="group">
          <p class="group">{{ t(`skills.groups.${group}`) }}</p>
          <ul class="chips">
            <li v-for="item in items" :key="item">{{ t(`skills.softItems.${item}`) }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.columns {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-left: 2px solid var(--ink);
}

.col {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 0 24px 8px;
  border-right: 2px solid var(--ink);
}

.col-wide {
  grid-column: span 2;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.langs {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.langs dt {
  font-weight: 600;
}

.langs dd {
  margin: 0;
  font-size: 15px;
  color: var(--muted);
}

.soft {
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--rule);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.soft-groups {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 24px 32px;
}

.group {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 20px;
  margin-bottom: 12px;
}

.chips {
  flex-direction: row;
  flex-wrap: wrap;
}

.chips li {
  padding: 6px 12px;
  border: 1px solid var(--ink);
  font-size: 14px;
}

@media (max-width: 860px) {
  .columns {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 32px;
  }
}

@media (max-width: 520px) {
  .columns {
    grid-template-columns: 1fr;
    border-left: 0;
  }

  .col {
    border-right: 0;
    border-left: 2px solid var(--ink);
  }

  .col-wide {
    grid-column: auto;
  }
}
</style>
