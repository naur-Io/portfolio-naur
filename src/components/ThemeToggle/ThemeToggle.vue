<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useTheme } from '../../composables/useTheme'

const { t } = useI18n()
const { theme, setTheme } = useTheme()
</script>

<template>
  <div class="theme-toggle-group">
    <span class="toggle-title">{{ t('theme.label') }}</span>

    <div class="toggle-buttons" role="group" :aria-label="t('theme.label')">
      <button
        type="button"
        class="theme-btn"
        :class="{ active: theme === 'dark' }"
        :aria-pressed="theme === 'dark'"
        :aria-label="t('theme.switchToDark')"
        @click="setTheme('dark')"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
        <span>{{ t('theme.dark') }}</span>
      </button>

      <button
        type="button"
        class="theme-btn"
        :class="{ active: theme === 'light' }"
        :aria-pressed="theme === 'light'"
        :aria-label="t('theme.switchToLight')"
        @click="setTheme('light')"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
        <span>{{ t('theme.light') }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.theme-toggle-group {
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

.theme-btn {
  background: transparent;
  border: 1px solid transparent;
  color: var(--text-muted);
  font-size: 11px;
  font-weight: 600;
  padding: 5px 11px;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.25s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.theme-btn:hover {
  color: var(--text-primary);
}

.theme-btn.active {
  background: var(--bg-pill-active);
  color: var(--text-primary);
  border-color: var(--border-active);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
}
</style>
