<script setup>
import { ref, onMounted, onUnmounted } from "vue";

defineProps({
  gallery: Array,
  scrollText: Array,
});

const emit = defineEmits(["open-lightbox"]);

const textObserver = ref(null);

const initObserver = () => {
  if (textObserver.value) textObserver.value.disconnect();

  const scrollContainer = document.querySelector(".modal-scroll-content");

  const options = {
    root: scrollContainer || null,
    threshold: 0.4,
    rootMargin: "-10% 0px -10% 0px",
  };

  textObserver.value = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      } else {
        entry.target.classList.remove("in-view");
      }
    });
  }, options);

  const elements = document.querySelectorAll(".reveal-text");
  elements.forEach((el) => textObserver.value.observe(el));
};

onMounted(() => {
  setTimeout(initObserver, 100);
});

onUnmounted(() => {
  if (textObserver.value) textObserver.value.disconnect();
});
</script>

<template>
  <div class="visual-gallery-layout">
    <div class="scroll-text-section">
      <p v-for="(text, index) in scrollText" :key="index" class="reveal-text">
        {{ text }}
      </p>
    </div>

    <div class="gallery-section-title">
      <h3>{{ $t("visualGallery.recentShoots") }}</h3>
      <div class="divider"></div>
    </div>

    <div class="visual-grid">
      <div
        v-for="img in gallery"
        :key="img.id"
        class="visual-item"
        @click="emit('open-lightbox', img)"
      >
        <img :src="img.src" alt="Portfolio Work" />
        <div class="visual-overlay">
          <span>{{ $t("visualGallery.viewFullscreen") }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.visual-gallery-layout {
  max-width: 920px;
  margin: 0 auto;
  padding-bottom: 60px;
}

.scroll-text-section {
  padding: 48px 0;
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.reveal-text {
  transition: color 1.2s ease-out, opacity 1.2s ease-out;
  margin: 0;
  letter-spacing: 0.4px;
  color: var(--text-muted);
  opacity: 0.45;
  font-weight: var(--font-weight-regular);
  line-height: 1.45;
  font-size: 36px;
}

.reveal-text.in-view {
  color: var(--text-primary);
  opacity: 1;
}

.gallery-section-title {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 48px 0 36px;
}

.gallery-section-title h3 {
  color: var(--text-primary);
  text-transform: uppercase;
  letter-spacing: 1px;
  white-space: nowrap;
  font-size: var(--font-size-title-sm);
  font-weight: var(--font-weight-semibold);
}

.gallery-section-title .divider {
  height: 1px;
  background-color: var(--border-card);
  width: 100%;
}

.visual-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  flex-direction: column-reverse;
}

.visual-item {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  border: 1px solid var(--border-card);
}

.visual-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.visual-item:hover img {
  transform: scale(1.04);
}

.visual-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.visual-item:hover .visual-overlay {
  opacity: 1;
}

.visual-overlay span {
  background: rgba(20, 20, 20, 0.65);
  backdrop-filter: blur(10px);
  padding: 10px 20px;
  border-radius: 50px;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.3);
  font-size: var(--font-size-body-sm);
}

@media (max-width: 768px) {
  .scroll-text-section {
    padding: 32px 0;
    gap: 32px;
  }
  .reveal-text {
    font-size: 22px;
  }
}
</style>
