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
      <img
        src="/img/profile-square.webp"
        :alt="t('about.photoAlt')"
        width="480"
        height="480"
        loading="lazy"
        class="portrait"
      />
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

.portrait {
  width: 100%;
  max-width: 220px;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border: 2px solid var(--ink);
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

  .side {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
  }

  .side .section-head {
    margin-bottom: 0;
  }

  .portrait {
    max-width: 120px;
  }
}
</style>
