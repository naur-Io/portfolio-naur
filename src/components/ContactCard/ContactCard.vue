<script setup>
import { ref } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const contactMessage = ref("");

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText("ruanrickelmeramos@gmail.com");
    contactMessage.value = t("contact.emailCopied");

    setTimeout(() => {
      contactMessage.value = "";
    }, 2000);
  } catch {
    contactMessage.value = t("contact.copyFailed");

    setTimeout(() => {
      contactMessage.value = "";
    }, 2000);
  }
};
</script>

<template>
  <div class="contact-content">
    <div class="contact-text">
      <h3 class="contact-title">{{ $t("contact.title") }}</h3>
      <p class="contact-subtitle">{{ $t("contact.subtitle") }}</p>
      <div class="contact-actions">
        <button type="button" class="contact-link" @click="copyEmail">
          <span>ruanrickelmeramos@gmail.com</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="copy-icon"
            aria-hidden="true"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path
              d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
            ></path>
          </svg>
        </button>
      </div>
    </div>

    <div class="contact-message" v-if="contactMessage">
      {{ contactMessage }}
    </div>
  </div>
</template>

<style scoped>
.contact-content {
  width: 100%;
}

.contact-text {
  flex: 1;
}

.contact-title {
  color: var(--text-primary);
  margin: 0 0 8px 0;
  line-height: 1.3;
  letter-spacing: -0.2px;
  font-size: var(--font-size-title-xs);
  font-weight: var(--font-weight-semibold);
}

.contact-subtitle {
  line-height: 1.5;
  color: var(--text-muted);
  margin: 0;
  max-width: 90%;
  font-size: var(--font-size-body-sm);
  font-weight: var(--font-weight-regular);
}

.contact-actions {
  display: flex;
  flex-direction: column;
  gap: 16px;
  justify-content: space-between;
  padding-top: 12px;
}

.contact-link {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 12px 14px;
  border-radius: 10px;
  transition: all 0.2s ease;
  border: 1px solid var(--border-subtle);
  background: var(--bg-subtle);
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-semibold);
}

.contact-link:hover {
  color: var(--text-primary);
  background: var(--bg-pill);
  border-color: var(--border-hover);
}

.contact-link .copy-icon {
  opacity: 0.7;
  flex-shrink: 0;
  transition: opacity 0.2s ease;
}

.contact-link:hover .copy-icon {
  opacity: 1;
  color: var(--text-primary);
}

.contact-message {
  color: var(--accent-text);
  margin-top: 8px;
  padding: 6px 10px;
  background: var(--accent-soft);
  border-radius: 8px;
  border: 1px solid var(--accent-border);
  animation: fadeIn 0.3s ease;
  text-align: center;
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-medium);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 1200px) {
  .contact-title {
    font-size: var(--font-size-title-sm);
  }
  .contact-subtitle {
    font-size: var(--font-size-body-xs);
  }
}

@media (max-width: 768px) {
  .contact-content {
    gap: 15px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  .contact-title {
    font-size: var(--font-size-title-xs);
    text-align: center;
  }
  .contact-subtitle {
    font-size: var(--font-size-body-xxs);
    max-width: 100%;
    text-align: center;
  }
  .contact-link {
    font-size: var(--font-size-body-xs);
    justify-content: center;
  }
  .contact-message {
    font-size: 11px;
    padding: 4px 8px;
    margin-top: 4px;
  }
}
</style>
