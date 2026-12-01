<script setup>
import AboutMe from "../AboutMe/AboutMe.vue";
import BlogList from "../BlogList/BlogList.vue";
import VisualGallery from "../VisualGallery/VisualGallery.vue";
import ProjectDetail from "../ProjectDetail/ProjectDetail.vue";

defineProps({
  isOpen: Boolean,
  project: Object,
});

const emit = defineEmits(["close", "open-lightbox"]);
</script>

<template>
  <Transition name="modal-fade-up">
    <div v-if="isOpen && project" class="modal-wrapper-fixed">
      <div class="modal-backdrop-bg" @click="emit('close')"></div>

      <div class="modal-card-frame" role="dialog" aria-modal="true">
        <button
          type="button"
          class="close-btn"
          aria-label="Close modal"
          @click="emit('close')"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div class="modal-scroll-content">
          <!-- About Me Bento Layout -->
          <div v-if="project.type === 'about-me'" class="about-me-container">
            <AboutMe :data="project" />
          </div>

          <!-- Other Layouts -->
          <div v-else class="standard-content-wrapper">
            <div class="modal-header">
              <h2>{{ project.title }}</h2>
              <span>{{ project.subtitle }}</span>
            </div>

            <!-- Blog List -->
            <div
              v-if="project.type === 'blog-list'"
              class="blog-grid-container"
            >
              <BlogList />
            </div>

            <!-- Visual Gallery -->
            <div
              v-else-if="project.type === 'visual-gallery'"
              class="visual-gallery-layout"
            >
              <VisualGallery
                :gallery="project.gallery"
                :scrollText="project.scrollText"
                @open-lightbox="(img) => emit('open-lightbox', img)"
              />
            </div>

            <!-- Default Project Detail -->
            <div v-else class="project-detail-layout">
              <ProjectDetail :project="project" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.modal-wrapper-fixed {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 9990;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.modal-backdrop-bg {
  position: absolute;
  inset: 0;
  background-color: var(--modal-backdrop);
  backdrop-filter: blur(4px);
}

.modal-card-frame {
  position: absolute;
  top: 20px;
  bottom: 20px;
  left: 20px;
  right: 20px;
  background-color: var(--bg-page);
  border: 1px solid var(--border-card);
  border-radius: 32px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-soft);
}

.modal-scroll-content {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  padding: 90px 20px 32px 20px;
  box-sizing: border-box;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.modal-scroll-content::-webkit-scrollbar {
  display: none;
}

.close-btn {
  position: absolute;
  top: 24px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--bg-card);
  border: 1px solid var(--border-card);
  color: var(--text-primary);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  z-index: 50;
  backdrop-filter: blur(6px);
}

.close-btn:hover {
  background: var(--btn-solid-bg);
  color: var(--btn-solid-text);
  transform: translateX(-50%) rotate(90deg);
}

.modal-header {
  max-width: 920px;
  margin: 0 auto 32px;
}

.modal-header h2 {
  color: var(--text-primary);
  margin: 0;
  font-size: var(--font-size-title-xl);
  font-weight: var(--font-weight-medium);
}

.modal-header span {
  color: var(--text-muted);
  display: block;
  margin-top: 8px;
  font-size: var(--font-size-body-sm);
}

.modal-fade-up-enter-active {
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.modal-fade-up-leave-active {
  transition: all 0.35s ease;
}
.modal-fade-up-enter-from {
  opacity: 0;
  transform: translateY(32px) scale(0.98);
}
.modal-fade-up-enter-to {
  opacity: 1;
  transform: translateY(0) scale(1);
}
.modal-fade-up-leave-from {
  opacity: 1;
  transform: translateY(0);
}
.modal-fade-up-leave-to {
  opacity: 0;
  transform: scale(0.98);
}

@media (max-width: 900px) {
  .modal-card-frame {
    top: 10px;
    left: 10px;
    right: 10px;
    bottom: 10px;
  }
  .modal-scroll-content {
    padding: 84px 14px 24px 14px;
  }
}
</style>
