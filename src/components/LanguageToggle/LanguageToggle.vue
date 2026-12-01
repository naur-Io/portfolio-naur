<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()

const setLanguage = (lang: 'en' | 'pt-BR') => {
  locale.value = lang
}
</script>

<template>
  <div class="language-toggle-group">
    <span class="toggle-title">{{ t('language.label') }}</span>

    <div class="toggle-buttons" role="group" :aria-label="t('language.label')">
      <button
        type="button"
        class="lang-btn"
        :class="{ active: locale === 'en' }"
        :aria-pressed="locale === 'en'"
        aria-label="Switch language to English"
        @click="setLanguage('en')"
      >
        {{ t('language.en') }}
      </button>
      <button
        type="button"
        class="lang-btn"
        :class="{ active: locale === 'pt-BR' }"
        :aria-pressed="locale === 'pt-BR'"
        aria-label="Switch language to Portuguese"
        @click="setLanguage('pt-BR')"
      >
        {{ t('language.pt') }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.language-toggle-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 100%;
}

.toggle-title {
  color: var(--text-muted);
  font-size: var(--font-size-body-micro, 12px);
  font-weight: 500;
}

.toggle-buttons {
  display: inline-flex;
  background: var(--bg-pill);
  border: 1px solid var(--border-card);
  border-radius: 20px;
  padding: 3px;
  gap: 4px;
}

.lang-btn {
  background: transparent;
  border: 1px solid transparent;
  color: var(--text-muted);
  font-size: 11px;
  font-weight: 600;
  padding: 5px 13px;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.25s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.lang-btn:hover {
  color: var(--text-primary);
}

.lang-btn.active {
  background: var(--bg-pill-active);
  color: var(--text-primary);
  border-color: var(--border-active);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
}
</style>
