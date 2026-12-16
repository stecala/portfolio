<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section id="about" class="container section about">
    <div class="side">
      <div class="section-head">
        <span class="section-number" aria-hidden="true">01</span>
        <h2 class="section-title">{{ t('about.title') }}</h2>
      </div>
    </div>
    <div class="text">
      <p class="lead">{{ t('about.lead') }}</p>
      <p>{{ t('about.p2') }}</p>
      <p>{{ t('about.p3') }}</p>
      <p>{{ t('about.p4') }}</p>
    </div>
  </section>
</template>

<style scoped>
.about {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 48px 64px;
}

.side .section-head {
  flex-direction: column;
  gap: 12px;
  margin-bottom: 28px;
}

.text {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 680px;
  padding-top: 8px;
  color: var(--ink-soft);
}

.lead {
  font-size: clamp(19px, 2vw, 22px);
  line-height: 1.45;
  font-weight: 500;
  color: var(--ink);
}

@media (max-width: 800px) {
  .about {
    grid-template-columns: 1fr;
  }
}
</style>
