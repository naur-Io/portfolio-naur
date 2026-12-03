<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { getResourcesData } from "../../utils/resourcesData";
import UpdateBadge from "../UpdateBadge/UpdateBadge.vue";

defineProps({
  isOpen: Boolean,
});

const emit = defineEmits(["close", "open-resource"]);
const { locale } = useI18n();

const resourcesList = computed(() => {
  void locale.value;
  return getResourcesData();
});
</script>

<template>
  <Transition name="modal-fade-up">
    <div v-if="isOpen" class="modal-wrapper-fixed">
      <div class="modal-backdrop-bg" @click="emit('close')"></div>

      <div class="modal-card-frame" role="dialog" aria-modal="true">
        <button
          type="button"
          class="close-btn"
          aria-label="Close projects modal"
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
          <div class="modal-header">
            <div class="header-title-row">
              <h2>{{ $t("resourceModal.title") }}</h2>
              <UpdateBadge variant="inline" />
            </div>
            <span>{{ $t("resourceModal.subtitle") }}</span>
          </div>

          <div class="projects-grid">
            <article
              class="project-item-card interactive-card"
              v-for="resource in resourcesList"
              :key="resource.id"
              @click="emit('open-resource', resource)"
            >
              <div
                class="project-thumb"
                :class="{ 'project-thumb--contain': resource.imageContain }"
              >
                <img :src="resource.image" :alt="resource.title" />
                <UpdateBadge
                  v-if="resource.isNew"
                  variant="overlay"
                  labelKey="badge.new"
                />
                <UpdateBadge
                  v-else-if="resource.isUpdated"
                  variant="overlay"
                  labelKey="badge.updated"
                />
              </div>

              <div class="project-content">
                <div class="project-tags-row">
                  <span class="project-chip">{{ resource.price }}</span>
                  <span class="project-chip">{{ resource.area }}</span>
                </div>

                <h3>{{ resource.title }}</h3>
                <p>{{ resource.subtitle }}</p>

                <span class="read-more">
                  {{ $t("resourceModal.learnMore") }} <span aria-hidden="true">→</span>
                </span>
              </div>
            </article>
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
  padding: 90px 32px 40px 32px;
  box-sizing: border-box;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.modal-scroll-content::-webkit-scrollbar {
  display: none;
}

.modal-header {
  max-width: 980px;
  margin: 0 auto 32px;
}

.header-title-row {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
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

.projects-grid {
  max-width: 980px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  padding-bottom: 40px;
}

.project-item-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 24px;
  overflow: hidden;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    background-color 0.25s ease;
  display: flex;
  flex-direction: column;
  cursor: pointer;
}

.project-item-card:hover {
  transform: translateY(-4px);
  border-color: var(--border-hover);
  background-color: var(--bg-card-hover);
}

.project-thumb {
  width: 100%;
  height: 196px;
  overflow: hidden;
  position: relative;
  background-color: #111111;
}

.project-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.project-thumb--contain {
  background-color: #ffffff;
  padding: 12px;
}

.project-thumb--contain img {
  object-fit: contain;
}

.project-item-card:hover .project-thumb img {
  transform: scale(1.04);
}

.project-content {
  padding: 22px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.project-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.project-chip {
  color: var(--text-secondary);
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  padding: 4px 9px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: var(--font-weight-semibold);
}

.project-content h3 {
  color: var(--text-primary);
  margin: 0 0 8px 0;
  line-height: 1.35;
  font-size: var(--font-size-title-sm);
  font-weight: var(--font-weight-semibold);
}

.project-content p {
  color: var(--text-secondary);
  line-height: 1.55;
  margin: 0 0 20px 0;
  flex: 1;
  font-size: var(--font-size-body-sm);
}

.read-more {
  color: var(--text-primary);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: gap 0.2s ease, border-color 0.2s ease;
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-semibold);
  padding: 9px 16px;
  border-radius: 32px;
  width: fit-content;
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-card);
}

.project-item-card:hover .read-more {
  gap: 12px;
  border-color: var(--border-hover);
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
  .projects-grid {
    grid-template-columns: 1fr;
  }
  .modal-card-frame {
    top: 10px;
    left: 10px;
    right: 10px;
    bottom: 10px;
  }
  .modal-scroll-content {
    padding: 84px 16px 32px 16px;
  }
}
</style>
