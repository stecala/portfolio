<script setup>
import { useI18n } from 'vue-i18n'
import { EMAIL, socials } from '../data.js'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer id="contact" class="contact">
    <div class="container inner">
      <span class="section-number" aria-hidden="true">04</span>
      <h2 class="title">{{ t('contact.title') }}</h2>
      <p class="text">{{ t('contact.text') }}</p>
      <div class="mail">
        <a :href="`mailto:${EMAIL}`" class="btn mail-btn">{{ t('contact.button') }}</a>
        <a :href="`mailto:${EMAIL}`" class="mail-address">{{ EMAIL }}</a>
      </div>
      <nav class="socials" :aria-label="t('contact.social')">
        <a v-for="s in socials" :key="s.name" :href="s.url" target="_blank" rel="noopener">
          {{ s.name }} <span aria-hidden="true">↗</span>
        </a>
      </nav>
      <div class="bottom">
        <p>© {{ year }} Stefano Calarota · {{ t('footer.built') }}</p>
        <a href="#top">{{ t('footer.top') }} <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.contact {
  background: var(--ink);
  color: var(--paper);
}

.inner {
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding-block: clamp(72px, 10vw, 104px) 32px;
}

.title {
  font-family: var(--font-display);
  font-size: clamp(42px, 6vw, 80px);
  line-height: 1;
  letter-spacing: -0.04em;
}

.text {
  max-width: 560px;
  font-size: 18px;
  color: #d6d3cb;
}

.mail {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 24px;
}

.mail-btn {
  background: var(--paper);
  border-color: var(--paper);
  color: var(--ink);
}

.mail-btn:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}

.mail-address {
  font-weight: 500;
  user-select: all;
}

.contact a:hover {
  color: #ff6a5f;
}

.socials {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
  margin-top: 24px;
  padding-top: 28px;
  border-top: 1px solid #444;
  font-weight: 500;
}

.socials a {
  padding-block: 10px;
}

.bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  margin-top: 32px;
  font-size: 14px;
  color: #a9a59c;
}

.bottom a {
  text-decoration: none;
}
</style>
