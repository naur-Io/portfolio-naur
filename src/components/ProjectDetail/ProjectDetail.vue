<script setup>
defineProps({
  project: Object,
});
</script>

<template>
  <div class="project-detail-layout">
    <div class="modal-body-grid">
      <!-- Left Column: Meta -->
      <div class="modal-col-left">
        <div class="meta-item">
          <span class="meta-label">{{ $t("projectDetail.company") }}</span>
          <p>{{ project.company }}</p>
        </div>
        <div class="meta-item">
          <span class="meta-label">{{ $t("projectDetail.role") }}</span>
          <p>{{ project.role }}</p>
        </div>
        <div class="meta-item">
          <span class="meta-label">{{ $t("projectDetail.tools") }}</span>
          <ul class="tools-list">
            <li v-for="tool in project.tools" :key="tool">
              {{ tool }}
            </li>
          </ul>
        </div>
        <div class="meta-item">
          <span class="meta-label">{{ $t("projectDetail.timeline") }}</span>
          <p>{{ project.timeline }}</p>
        </div>
      </div>

      <!-- Right Column: Content -->
      <div class="modal-col-right">
        <div class="content-block">
          <span class="meta-label">{{ $t("projectDetail.description") }}</span>
          <p>{{ project.description }}</p>
        </div>
        <div class="content-block">
          <span class="meta-label">{{ $t("projectDetail.context") }}</span>
          <p>{{ project.context }}</p>
        </div>

        <div class="modal-actions">
          <a
            href="https://drive.google.com/drive/folders/1MHW7ZQP6iYoPCAlHS1IITBKaHJRq7mKh?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            class="check-app-btn"
          >
            {{ $t("projectDetail.thumbPortfolio") }} <span>↗</span>
          </a>

          <a
            href="https://www.behance.net/rickelmeramos"
            target="_blank"
            rel="noopener noreferrer"
            class="github-btn"
          >
            Behance <span>↗</span>
          </a>
        </div>
      </div>
    </div>

    <div class="modal-image-footer">
      <img :src="project.image" alt="Project Preview" />
    </div>
  </div>
</template>

<style scoped>
.modal-body-grid {
  max-width: 920px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 20px;
  align-items: start;
}

.modal-col-left,
.modal-col-right {
  display: flex;
  flex-direction: column;
  gap: 28px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 24px;
  padding: 32px;
}

.modal-image-footer {
  max-width: 920px;
  margin: 32px auto 0;
  height: 400px;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid var(--border-card);
}

.modal-image-footer img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.meta-label {
  letter-spacing: 1px;
  color: var(--text-muted);
  text-transform: uppercase;
  margin-bottom: 8px;
  display: block;
  font-size: var(--font-size-body-micro);
  font-weight: var(--font-weight-bold);
}

.meta-item p,
.tools-list li {
  color: var(--text-primary);
  margin: 0;
  font-size: var(--font-size-body-sm);
  font-weight: var(--font-weight-regular);
}

.tools-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.content-block p {
  line-height: 1.65;
  color: var(--text-secondary);
  margin: 0;
  font-size: var(--font-size-body-md);
  font-weight: var(--font-weight-regular);
}

.modal-actions {
  display: flex;
  flex-direction: row;
  gap: 14px;
  margin-top: 8px;
  flex-wrap: wrap;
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
}

.check-app-btn:hover {
  background: var(--btn-solid-hover);
}

.github-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 22px;
  background: var(--bg-subtle);
  color: var(--text-primary);
  text-decoration: none;
  border-radius: 50px;
  width: fit-content;
  transition: 0.25s ease;
  border: 1px solid var(--border-card);
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-semibold);
}

.github-btn:hover {
  background: var(--bg-pill);
  border-color: var(--border-hover);
}

@media (max-width: 900px) {
  .modal-body-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>
