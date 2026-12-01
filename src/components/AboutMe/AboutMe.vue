<script setup>
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import UpdateBadge from "../UpdateBadge/UpdateBadge.vue";

const { t } = useI18n();

const props = defineProps({
  data: Object,
});

const contactMessage = ref("");

const contactMe = async () => {
  try {
    await navigator.clipboard.writeText("ruanrickelmeramos@gmail.com");
    contactMessage.value = t("contact.emailCopiedShort");
    setTimeout(() => {
      contactMessage.value = "";
    }, 2200);
  } catch {
    window.location.href = "mailto:ruanrickelmeramos@gmail.com";
  }
};

const currentSkill = ref(0);
const skillTransition = ref(false);

const changeSkill = (nextIdx) => {
  if (!props.data?.skills?.length) return;
  const total = props.data.skills.length;
  const normalized = ((nextIdx % total) + total) % total;
  if (normalized === currentSkill.value) return;

  skillTransition.value = true;
  setTimeout(() => {
    currentSkill.value = normalized;
    setTimeout(() => {
      skillTransition.value = false;
    }, 50);
  }, 140);
};

const prevSkill = () => changeSkill(currentSkill.value - 1);
const nextSkill = () => changeSkill(currentSkill.value + 1);

const touchStartX = ref(0);
const touchEndX = ref(0);
const touchStartY = ref(0);
const touchEndY = ref(0);

const handleSkillTouchStart = (e) => {
  touchStartX.value = e.touches[0].clientX;
  touchStartY.value = e.touches[0].clientY;
};

const handleSkillTouchMove = (e) => {
  touchEndX.value = e.touches[0].clientX;
  touchEndY.value = e.touches[0].clientY;
};

const handleSkillTouchEnd = () => {
  if (!props.data?.skills) return;

  const minSwipeDistance = 50;
  const swipeDistanceX = touchEndX.value - touchStartX.value;
  const swipeDistanceY = touchEndY.value - touchStartY.value;

  if (
    Math.abs(swipeDistanceX) > Math.abs(swipeDistanceY) &&
    Math.abs(swipeDistanceX) > minSwipeDistance
  ) {
    if (swipeDistanceX > 0) {
      prevSkill();
    } else {
      nextSkill();
    }
  }

  touchStartX.value = 0;
  touchEndX.value = 0;
  touchStartY.value = 0;
  touchEndY.value = 0;
};
</script>

<template>
  <div class="about-me-container">
    <div class="about-grid">
      <!-- Left Col -->
      <div class="about-column-left">
        <!-- Story Card -->
        <div class="about-card story-card">
          <div class="card-top-row">
            <h2 class="about-title">{{ $t("aboutMe.title") }}</h2>
            <UpdateBadge variant="inline" labelKey="badge.updated" />
          </div>

          <h3 class="about-section-heading">{{ $t("aboutMe.labelAbout") }}</h3>
          <div class="story-paragraphs">
            <p
              v-for="(paragraph, idx) in data.storyParagraphs"
              :key="idx"
              class="story-text"
              v-html="paragraph"
            ></p>
          </div>
        </div>

        <!-- Experience Card -->
        <div class="about-card experience-card">
          <div class="section-header-row">
            <h3 class="about-section-heading no-mb">{{ $t("aboutMe.companyExperience") }}</h3>
            <UpdateBadge variant="inline" />
          </div>

          <ul class="experience-list">
            <li
              v-for="(job, index) in data.experience"
              :key="index"
              class="job-item"
            >
              <div class="job-header">
                <span class="job-role">{{ job.role }}</span>
                <span class="job-at">{{ $t("aboutMe.at") }} {{ job.company }}</span>
                <UpdateBadge v-if="job.isNew" variant="inline" />
              </div>
              <div class="job-date">{{ job.date }}</div>
            </li>
          </ul>
        </div>

        <!-- Certifications & Academic Background Card -->
        <div v-if="data.certifications?.length" class="about-card certifications-card">
          <div class="section-header-row">
            <h3 class="about-section-heading no-mb">{{ $t("aboutMe.certificationsTitle") }}</h3>
            <UpdateBadge variant="inline" />
          </div>

          <ul class="cert-list">
            <li
              v-for="(cert, idx) in data.certifications"
              :key="idx"
              class="cert-item"
            >
              <div class="cert-title-row">
                <span class="cert-title">{{ cert.title }}</span>
                <UpdateBadge v-if="cert.isNew" variant="inline" />
              </div>
              <span class="cert-issuer">{{ cert.issuer }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Right Col -->
      <div class="about-column-right">
        <!-- What I Do Best (com setas de avançar e voltar) -->
        <div class="about-card skills-card">
          <div class="section-header-row">
            <h3 class="about-section-heading no-mb">{{ $t("aboutMe.whatIDoBest") }}</h3>
            <span class="carousel-counter">
              {{ currentSkill + 1 }} / {{ data.skills.length }}
            </span>
          </div>

          <div
            class="skills-carousel-content"
            @touchstart.passive="handleSkillTouchStart"
            @touchmove.passive="handleSkillTouchMove"
            @touchend="handleSkillTouchEnd"
          >
            <div
              class="carousel-slide"
              :class="{ 'slide-transition': skillTransition }"
            >
              <h4 class="skill-title">
                {{ data.skills[currentSkill].title }}
              </h4>
              <p class="skill-desc" v-html="data.skills[currentSkill].desc"></p>
            </div>
          </div>

          <div class="carousel-controls">
            <button
              type="button"
              class="skill-arrow-btn"
              aria-label="Slide anterior"
              @click="prevSkill"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>

            <div class="carousel-dots">
              <button
                v-for="(skill, index) in data.skills"
                :key="index"
                type="button"
                class="dot"
                :class="{ active: index === currentSkill }"
                :aria-label="skill.title"
                @click="changeSkill(index)"
              ></button>
            </div>

            <button
              type="button"
              class="skill-arrow-btn"
              aria-label="Próximo slide"
              @click="nextSkill"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Stack -->
        <div class="about-card stack-card">
          <div class="section-header-row">
            <h3 class="stack-title">{{ $t("aboutMe.stackUse") }}</h3>
            <UpdateBadge variant="inline" />
          </div>
          <div class="stack-icons-wrapper">
            <div
              class="stack-icon-box"
              v-for="tool in data.stack"
              :key="tool.name"
              :title="tool.name"
            >
              <img :src="tool.icon" :alt="tool.name" />
            </div>
          </div>
        </div>

        <!-- Card Contato (largura total da coluna, altura proporcional sem esticar) -->
        <div class="about-card contact-card-compact">
          <div class="contact-compact-body">
            <h3 class="contact-title">{{ $t("contact.anyIdeas") }}</h3>
            <p class="contact-compact-desc" v-html="data.contactSubtitle"></p>
          </div>

          <div class="contact-compact-actions">
            <span class="contact-email-pill">ruanrickelmeramos@gmail.com</span>
            <button type="button" class="copy-email-btn" @click="contactMe">
              <span>{{ contactMessage || $t("contact.contactMe") }}</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-me-container {
  width: 82%;
  max-width: 1120px;
  margin: 0 auto;
  padding-bottom: 32px;
}

@media (max-width: 1200px) {
  .about-me-container {
    width: 94%;
  }
}

@media (max-width: 768px) {
  .about-me-container {
    width: 100%;
  }
}

.about-grid {
  display: flex;
  flex-direction: row;
  gap: 24px;
  align-items: flex-start;
}

.about-column-left,
.about-column-right {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.about-column-left {
  flex: 1.35;
}

.about-column-right {
  flex: 1;
}

.about-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 24px;
  padding: 28px;
  display: flex;
  flex-direction: column;
}

.card-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.section-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.about-title {
  color: var(--text-primary);
  margin: 0;
  font-size: var(--font-size-title-xl);
  font-weight: var(--font-weight-semibold);
}

.about-section-heading {
  letter-spacing: 0.8px;
  color: var(--text-muted);
  text-transform: uppercase;
  margin: 0 0 12px 0;
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-bold);
}

.about-section-heading.no-mb {
  margin-bottom: 0;
}

.story-paragraphs {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.story-text {
  line-height: 1.7;
  color: var(--text-secondary);
  margin: 0;
  max-width: 68ch;
  font-size: var(--font-size-body-md);
}

.story-text :deep(strong),
.skill-desc :deep(strong),
.contact-compact-desc :deep(strong) {
  color: var(--text-primary);
  font-weight: var(--font-weight-semibold);
}

/* Experience & Certifications Lists */
.experience-list,
.cert-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.job-item,
.cert-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-subtle);
}

.job-item:last-child,
.cert-item:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.job-header,
.cert-title-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.job-role,
.cert-title {
  color: var(--text-primary);
  font-size: var(--font-size-body-sm);
  font-weight: var(--font-weight-medium);
}

.job-at {
  color: var(--text-secondary);
  font-size: var(--font-size-body-sm);
}

.job-date,
.cert-issuer {
  color: var(--text-muted);
  font-size: var(--font-size-body-xs);
}

/* Skills Carousel with Arrows */
.skills-card {
  min-height: 240px;
  justify-content: space-between;
  position: relative;
}

.carousel-counter {
  color: var(--text-muted);
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-semibold);
  font-variant-numeric: tabular-nums;
}

.skills-carousel-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  overflow: hidden;
  padding: 6px 0;
}

.skills-carousel-content:active {
  cursor: grabbing;
}

.carousel-slide {
  opacity: 1;
  transform: translateX(0);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.carousel-slide.slide-transition {
  opacity: 0;
  transform: translateX(-10px);
}

.skill-title {
  color: var(--text-primary);
  margin: 0 0 10px 0;
  font-size: var(--font-size-title-md);
  font-weight: var(--font-weight-semibold);
}

.skill-desc {
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
  font-size: var(--font-size-body-md);
}

.carousel-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--border-subtle);
}

.skill-arrow-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--border-card);
  background: var(--bg-subtle);
  color: var(--text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.22s ease;
}

.skill-arrow-btn:hover {
  background: var(--btn-solid-bg);
  color: var(--btn-solid-text);
  border-color: var(--btn-solid-bg);
  transform: scale(1.05);
}

.carousel-dots {
  display: flex;
  align-items: center;
  gap: 10px;
}

.dot {
  width: 10px;
  height: 10px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: var(--border-card);
  cursor: pointer;
  transition: all 0.25s ease;
}

.dot.active {
  width: 24px;
  background: var(--accent);
}

/* Stack */
.stack-card {
  gap: 8px;
}

.stack-title {
  color: var(--text-primary);
  margin: 0;
  font-size: 22px;
  font-weight: var(--font-weight-medium);
}

.stack-icons-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.stack-icon-box {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: var(--bg-elevated-subtle);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border-subtle);
}

.stack-icon-box img {
  width: 34px;
  height: 34px;
  object-fit: contain;
}

/* Proportional Full-Width Contact Card */
.contact-card-compact {
  flex: 0 0 auto;
  width: 100%;
  padding: 24px 28px;
  gap: 18px;
}

.contact-compact-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.contact-title {
  color: var(--text-primary);
  line-height: 1.25;
  font-size: var(--font-size-title-md);
  font-weight: var(--font-weight-semibold);
  margin: 0;
}

.contact-compact-desc {
  color: var(--text-secondary);
  line-height: 1.55;
  font-size: var(--font-size-body-sm);
  margin: 0;
}

.contact-compact-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  width: 100%;
}

.contact-email-pill {
  flex: 1;
  min-width: 190px;
  display: inline-flex;
  align-items: center;
  padding: 11px 14px;
  border-radius: 12px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  color: var(--text-muted);
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-medium);
}

.copy-email-btn {
  background: var(--btn-solid-bg);
  border: 1px solid transparent;
  color: var(--btn-solid-text);
  padding: 11px 18px;
  border-radius: 12px;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-semibold);
  white-space: nowrap;
}

.copy-email-btn:hover {
  background: var(--btn-solid-hover);
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .about-grid {
    flex-direction: column;
  }
  .contact-compact-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .copy-email-btn {
    width: 100%;
  }
}
</style>
