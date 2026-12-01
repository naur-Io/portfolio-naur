<script setup>
import UpdateBadge from "../UpdateBadge/UpdateBadge.vue";

defineEmits(["click"]);
</script>

<template>
  <div class="card about interactive-card card-about" @click="$emit('click')">
    <UpdateBadge variant="floating" />

    <div class="about-content">
      <h2 class="about-title">{{ $t('about.title') }}</h2>
      <p class="about-description">
        {{ $t('about.description') }}
      </p>
    </div>

    <div class="about-arrow-circle" aria-hidden="true">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.about-content {
  padding: 12px 16px;
  position: relative;
  z-index: 2;
  width: 100%;
}

.about-title {
  color: var(--text-primary);
  margin-bottom: 10px;
  font-size: 24px;
  font-weight: var(--font-weight-medium);
}

.about-description {
  line-height: 1.45;
  color: var(--text-secondary);
  font-size: var(--font-size-body-md);
  font-weight: var(--font-weight-regular);
  max-width: 28ch;
}

.about-arrow-circle {
  position: absolute;
  bottom: 24px;
  right: 24px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid var(--border-card);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-primary);
  transition: all 0.3s ease;
  background: var(--bg-subtle);
  z-index: 2;
}

.card:hover .about-arrow-circle {
  border-color: var(--text-primary);
  transform: scale(1.08);
}
</style>
