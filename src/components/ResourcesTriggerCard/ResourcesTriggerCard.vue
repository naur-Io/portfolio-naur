<script setup>
import UpdateBadge from "../UpdateBadge/UpdateBadge.vue";

defineEmits(["click"]);
</script>

<template>
  <div
    class="card resources interactive-card card-resources bg"
    @click="$emit('click')"
  >
    <div class="bg-scrim" aria-hidden="true"></div>
    <UpdateBadge variant="overlay" />

    <div class="resources-content">
      <h2>{{ $t("recentProjects.title") }}</h2>
      <p>{{ $t("recentProjects.subtitle") }}</p>
    </div>
    <div class="resources-arrow-circle" aria-hidden="true">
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
.bg {
  background-image: url(../../assets/code-coding2.gif);
  background-size: cover;
  background-position: center;
  transition: all 0.5s;
}

.bg-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(9, 9, 9, 0.55) 0%,
    rgba(9, 9, 9, 0.78) 100%
  );
  z-index: 1;
}

.resources-content {
  padding: 12px 16px;
  position: relative;
  z-index: 2;
  width: 100%;
}

.resources-content > h2 {
  color: #f3f1f1;
  margin-bottom: 10px;
  font-size: 24px;
  font-weight: var(--font-weight-medium);
}

.resources-content > p {
  line-height: 1.35;
  color: #d0d4d9;
  font-size: var(--font-size-body-md);
  font-weight: var(--font-weight-regular);
  max-width: 24ch;
}

.resources-arrow-circle {
  position: absolute;
  bottom: 24px;
  right: 24px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.28);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  transition: all 0.3s ease;
  background: rgba(15, 15, 15, 0.45);
  backdrop-filter: blur(4px);
  z-index: 2;
}

.card:hover .resources-arrow-circle {
  border-color: #ffffff;
  transform: scale(1.08);
}
</style>
