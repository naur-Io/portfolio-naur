<script setup>
import UpdateBadge from "../UpdateBadge/UpdateBadge.vue";

defineProps({
  isOpen: Boolean,
  resource: Object,
});

const emit = defineEmits(["close"]);
</script>

<template>
  <Transition name="modal-fade-up">
    <div v-if="isOpen" class="modal-wrapper-fixed">
      <div class="modal-backdrop-bg" @click="emit('close')"></div>

      <div class="modal-card-frame" role="dialog" aria-modal="true">
        <button
          type="button"
          class="close-btn"
          aria-label="Close project details"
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

        <div class="modal-scroll-content" v-if="resource">
          <div class="resource-page-container">
            <div class="resource-header">
              <div class="resource-title-row">
                <h2>{{ resource.title }}</h2>
                <UpdateBadge
                  v-if="resource.isNew"
                  variant="inline"
                  labelKey="badge.new"
                />
                <UpdateBadge
                  v-else-if="resource.isUpdated"
                  variant="inline"
                  labelKey="badge.updated"
                />
              </div>
              <span class="resource-subtitle">{{ resource.subtitle }}</span>
              <div class="resource-meta-chips">
                <span class="resource-price">{{ resource.price }}</span>
                <span
                  v-for="tech in resource.techStack"
                  :key="tech"
                  class="tech-pill"
                >
                  {{ tech }}
                </span>
              </div>
            </div>

            <div class="resource-content-grid">
              <div class="resource-col-left">
                <div
                  class="resource-image-container"
                  :class="{ 'resource-image-container--contain': resource.imageContain }"
                >
                  <img :src="resource.image" :alt="resource.title" />
                </div>

                <div
                  v-if="resource.previewUrl || resource.getUrl"
                  class="resource-actions"
                >
                  <a
                    v-if="resource.previewUrl"
                    :href="resource.previewUrl"
                    class="check-app-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {{ $t("resourcePage.liveDeploy") }} <span>↗</span>
                  </a>
                  <a
                    v-if="resource.getUrl"
                    :href="resource.getUrl"
                    :class="resource.previewUrl ? 'github-btn' : 'check-app-btn'"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {{ $t("resourcePage.seeGithub") }} <span>↗</span>
                  </a>
                </div>

                <div v-else class="private-project-box">
                  <div class="private-project-badge">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                    <span>{{ $t("resourcePage.privateRepo") }}</span>
                  </div>
                  <p v-if="resource.privateNote" class="private-project-note">
                    {{ resource.privateNote }}
                  </p>
                </div>
              </div>

              <div class="resource-col-right">
                <div class="resource-description">
                  <h3>{{ $t("resourcePage.description") }}</h3>
                  <div
                    v-if="resource.descriptionParagraphs?.length"
                    class="description-paragraphs"
                  >
                    <p
                      v-for="(paragraph, pIdx) in resource.descriptionParagraphs"
                      :key="pIdx"
                      v-html="paragraph"
                    ></p>
                  </div>
                  <p v-else v-html="resource.description"></p>
                </div>

                <div class="resource-features">
                  <h3>{{ $t("resourcePage.features") }}</h3>
                  <ul class="features-list">
                    <li
                      v-for="(feature, index) in resource.features"
                      :key="index"
                      v-html="feature"
                    ></li>
                  </ul>
                </div>
              </div>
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
  z-index: 9995;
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

.resource-page-container {
  max-width: 980px;
  margin: 0 auto;
  width: 100%;
}

.resource-header {
  margin-bottom: 36px;
}

.resource-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 8px;
}

.resource-header h2 {
  color: var(--text-primary);
  margin: 0;
  font-size: var(--font-size-title-xl);
  font-weight: var(--font-weight-semibold);
}

.resource-subtitle {
  color: var(--text-muted);
  display: block;
  margin-bottom: 16px;
  font-size: var(--font-size-body-sm);
}

.resource-meta-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.resource-price {
  display: inline-block;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent-text);
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: var(--font-weight-bold);
  text-transform: uppercase;
}

.tech-pill {
  display: inline-block;
  background: var(--bg-card);
  border: 1px solid var(--border-card);
  color: var(--text-secondary);
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 11.5px;
  font-weight: var(--font-weight-medium);
}

.resource-content-grid {
  display: grid;
  grid-template-columns: 0.95fr 1.15fr;
  gap: 32px;
  margin-bottom: 40px;
  align-items: start;
}

.resource-col-left {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.resource-image-container {
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid var(--border-card);
  background-color: #111111;
}

.resource-image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.resource-image-container--contain {
  background-color: #ffffff;
  padding: 18px;
}

.resource-image-container--contain img {
  object-fit: contain;
}

.resource-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.private-project-box {
  background: var(--bg-card);
  border: 1px dashed var(--border-card);
  border-radius: 18px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.private-project-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text-primary);
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-semibold);
}

.private-project-note {
  margin: 0;
  color: var(--text-muted);
  font-size: var(--font-size-body-xs);
  line-height: 1.5;
}

.resource-col-right {
  display: flex;
  flex-direction: column;
  gap: 28px;
  background: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 24px;
  padding: 30px;
}

.resource-description h3,
.resource-features h3 {
  color: var(--text-primary);
  margin: 0 0 14px 0;
  font-size: var(--font-size-title-sm);
  font-weight: var(--font-weight-semibold);
}

.description-paragraphs {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.resource-description p {
  line-height: 1.68;
  color: var(--text-secondary);
  margin: 0;
  font-size: var(--font-size-body-md);
}

.resource-description :deep(strong),
.features-list :deep(strong) {
  color: var(--text-primary);
  font-weight: var(--font-weight-semibold);
}

.resource-description :deep(code) {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  font-size: 0.9em;
  color: var(--text-primary);
}

.features-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.features-list li {
  color: var(--text-secondary);
  padding-left: 22px;
  position: relative;
  font-size: var(--font-size-body-sm);
  line-height: 1.55;
}

.features-list li::before {
  content: "";
  position: absolute;
  left: 2px;
  top: 8px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--accent);
}

.check-app-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 22px;
  background: var(--btn-solid-bg);
  color: var(--btn-solid-text);
  text-decoration: none;
  border-radius: 50px;
  width: fit-content;
  transition: 0.25s ease;
  border: 1px solid transparent;
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-semibold);
  justify-content: center;
}

.check-app-btn:hover {
  background: var(--btn-solid-hover);
}

.github-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 22px;
  background: var(--bg-card);
  color: var(--text-primary);
  text-decoration: none;
  border-radius: 50px;
  width: fit-content;
  transition: 0.25s ease;
  border: 1px solid var(--border-card);
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-semibold);
  justify-content: center;
}

.github-btn:hover {
  background: var(--bg-card-hover);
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
  .resource-content-grid {
    grid-template-columns: 1fr;
    gap: 24px;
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
