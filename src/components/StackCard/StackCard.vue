<script setup>
import { bentoStackTech } from "../../utils/bentoStackData";
import UpdateBadge from "../UpdateBadge/UpdateBadge.vue";

const bentoInfiniteTech = [...bentoStackTech, ...bentoStackTech];
</script>

<template>
  <div class="stack-content">
    <UpdateBadge variant="floating" />

    <div class="stack-header">
      <h3 class="stack-title">{{ $t("stack.title") }}</h3>
    </div>
    <div class="stack-carousel-container">
      <div class="stack-carousel-track">
        <div
          v-for="(tech, index) in bentoInfiniteTech"
          :key="`bento-tech-${index}`"
          class="tech-item"
          :title="tech.name"
        >
          <div class="tech-icon">
            <img :src="tech.icon" :alt="tech.name" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stack-content {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 2;
  padding: 12px;
  justify-content: center;
}

.stack-header {
  margin-bottom: 16px;
  padding-right: 76px;
}

.stack-title {
  color: var(--text-primary);
  margin: 0 0 4px 0;
  line-height: 1.3;
  font-size: 22px;
  font-weight: var(--font-weight-medium);
}

.stack-carousel-container {
  width: 100%;
  height: 118px;
  overflow: hidden;
  position: relative;
  border-radius: 16px;
  mask-image: linear-gradient(
    to right,
    transparent,
    black 10%,
    black 90%,
    transparent
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent,
    black 10%,
    black 90%,
    transparent
  );
}

.stack-carousel-track {
  display: flex;
  position: absolute;
  top: 10px;
  left: 0;
  gap: 18px;
  animation: scrollTechHorizontal 24s linear infinite;
  animation-play-state: running;
  flex-direction: row;
  width: max-content;
  will-change: transform;
}

@keyframes scrollTechHorizontal {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.tech-item {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5px;
  border-radius: 14px;
  min-width: 92px;
  min-height: 92px;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.tech-item:hover {
  background: var(--bg-subtle);
  transform: translateY(-2px);
}

.tech-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
}

.tech-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

@media (max-width: 1200px) {
  .stack-carousel-container {
    height: 140px;
  }
  .tech-item {
    min-width: 110px;
    padding: 6px 10px;
  }
  .stack-title {
    font-size: var(--font-size-title-sm);
  }
  .stack-carousel-track {
    animation-duration: 18s;
  }
}

@media (max-width: 768px) {
  .stack-header {
    padding-right: 0;
    margin-top: 18px;
  }
  .stack-title {
    text-align: center;
    font-size: var(--font-size-title-xs);
  }
  .stack-content {
    gap: 2px;
    padding: 4px;
  }
  .stack-carousel-container {
    height: 100px;
  }
  .tech-item {
    padding: 0;
    min-width: 80px;
    min-height: 80px;
  }
  .stack-carousel-track {
    animation-duration: 15s;
  }
}
</style>
