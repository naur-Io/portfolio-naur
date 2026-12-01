<script setup lang="ts">
import { useI18n } from 'vue-i18n'

withDefaults(
  defineProps<{
    variant?: 'floating' | 'inline' | 'overlay'
    labelKey?: 'badge.new' | 'badge.updated'
  }>(),
  {
    variant: 'floating',
    labelKey: 'badge.new'
  }
)

const { t } = useI18n()
</script>

<template>
  <span class="update-badge" :class="`update-badge--${variant}`">
    <span class="update-badge__dot" aria-hidden="true"></span>
    <span class="update-badge__text">{{ t(labelKey) }}</span>
  </span>
</template>

<style scoped>
.update-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent-text);
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.3px;
  white-space: nowrap;
  z-index: 6;
  pointer-events: none;
  backdrop-filter: blur(8px);
}

.update-badge--floating {
  position: absolute;
  top: 16px;
  right: 16px;
}

.update-badge--overlay {
  position: absolute;
  top: 16px;
  right: 16px;
  background-color: rgba(15, 13, 11, 0.78);
  border-color: rgba(242, 135, 5, 0.55);
  color: #ffb85c;
}

.update-badge--inline {
  position: relative;
  padding: 3px 9px;
  font-size: 10.5px;
}

.update-badge__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--accent);
  box-shadow: 0 0 8px var(--accent);
  flex-shrink: 0;
}
</style>
