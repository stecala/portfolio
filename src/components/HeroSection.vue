<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section id="top" class="container hero">
    <div class="hero-title">
      <img
        src="/img/profile-square.webp"
        :alt="t('about.photoAlt')"
        width="480"
        height="480"
        class="portrait"
      />
      <p class="label eyebrow">{{ t('hero.eyebrow') }}</p>
      <h1>
        <span class="greeting">{{ t('hero.greeting') }}</span>
        Stefano Calarota<span class="dot">.</span>
      </h1>
    </div>
    <div class="hero-text">
      <p class="role">{{ t('hero.role') }}</p>
      <p class="intro">{{ t('hero.intro') }}</p>
      <div class="actions">
        <a href="#contact" class="btn btn-solid">{{ t('hero.ctaContact') }}</a>
        <a href="#experience" class="btn btn-outline">{{ t('hero.ctaExperience') }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: 48px;
  align-items: end;
  padding-block: clamp(64px, 10vw, 112px) clamp(56px, 8vw, 88px);
}

.hero-title {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.portrait {
  width: clamp(88px, 10vw, 120px);
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border: 2px solid var(--ink);
}

.eyebrow {
  color: var(--muted);
}

h1 {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(48px, 7.5vw, 100px);
  line-height: 0.95;
  letter-spacing: -0.04em;
}

.greeting {
  display: block;
  margin-bottom: 12px;
  font-size: clamp(20px, 2.4vw, 26px);
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--muted);
}

.dot {
  color: var(--accent);
}

.hero-text {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.role {
  font-family: var(--font-display);
  font-size: clamp(22px, 2.4vw, 28px);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.intro {
  font-size: 18px;
  color: var(--ink-soft);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 4px;
}
</style>
