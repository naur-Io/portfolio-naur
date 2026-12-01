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
const currentAboutImage = ref(0);
const skillTransition = ref(false);
const imageTransition = ref(false);

const setSkill = (i) => {
  if (i === currentSkill.value) return;
  skillTransition.value = true;
  setTimeout(() => {
    currentSkill.value = i;
    setTimeout(() => {
      skillTransition.value = false;
    }, 50);
  }, 150);
};

const nextAboutImage = () => {
  if (!props.data?.gallery) return;
  imageTransition.value = true;
  setTimeout(() => {
    currentAboutImage.value =
      (currentAboutImage.value + 1) % props.data.gallery.length;
    setTimeout(() => {
      imageTransition.value = false;
    }, 50);
  }, 150);
};

const prevAboutImage = () => {
  if (!props.data?.gallery) return;
  imageTransition.value = true;
  setTimeout(() => {
    currentAboutImage.value =
      (currentAboutImage.value - 1 + props.data.gallery.length) %
      props.data.gallery.length;
    setTimeout(() => {
      imageTransition.value = false;
    }, 50);
  }, 150);
};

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
    skillTransition.value = true;

    setTimeout(() => {
      if (swipeDistanceX > 0) {
        currentSkill.value =
          (currentSkill.value - 1 + props.data.skills.length) %
          props.data.skills.length;
      } else {
        currentSkill.value =
          (currentSkill.value + 1) % props.data.skills.length;
      }

      setTimeout(() => {
        skillTransition.value = false;
      }, 50);
    }, 150);
  }

  touchStartX.value = 0;
  touchEndX.value = 0;
  touchStartY.value = 0;
  touchEndY.value = 0;
};

const imageTouchStartX = ref(0);
const imageTouchEndX = ref(0);
const imageTouchStartY = ref(0);
const imageTouchEndY = ref(0);

const handleImageTouchStart = (e) => {
  imageTouchStartX.value = e.touches[0].clientX;
  imageTouchStartY.value = e.touches[0].clientY;
};

const handleImageTouchMove = (e) => {
  imageTouchEndX.value = e.touches[0].clientX;
  imageTouchEndY.value = e.touches[0].clientY;
};

const handleImageTouchEnd = () => {
  if (!props.data?.gallery) return;

  const minSwipeDistance = 50;
  const swipeDistanceX = imageTouchEndX.value - imageTouchStartX.value;
  const swipeDistanceY = imageTouchEndY.value - imageTouchStartY.value;

  if (
    Math.abs(swipeDistanceX) > Math.abs(swipeDistanceY) &&
    Math.abs(swipeDistanceX) > minSwipeDistance
  ) {
    imageTransition.value = true;

    setTimeout(() => {
      if (swipeDistanceX > 0) {
        currentAboutImage.value =
          (currentAboutImage.value - 1 + props.data.gallery.length) %
          props.data.gallery.length;
      } else {
        currentAboutImage.value =
          (currentAboutImage.value + 1) % props.data.gallery.length;
      }

      setTimeout(() => {
        imageTransition.value = false;
      }, 50);
    }, 150);
  }

  imageTouchStartX.value = 0;
  imageTouchEndX.value = 0;
  imageTouchStartY.value = 0;
  imageTouchEndY.value = 0;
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
          <p class="story-text">{{ data.story }}</p>

          <h3 class="about-section-heading label-mt">{{ $t("aboutMe.labelCurrent") }}</h3>
          <p class="story-text">{{ data.current }}</p>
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

        <!-- Certifications & Academic Research Card -->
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
        <!-- What I Do Best -->
        <div class="about-card skills-card">
          <div class="section-header-row">
            <h3 class="about-section-heading no-mb">{{ $t("aboutMe.whatIDoBest") }}</h3>
            <UpdateBadge
              v-if="data.skills[currentSkill]?.isNew"
              variant="inline"
            />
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
              <p class="skill-desc">
                {{ data.skills[currentSkill].desc }}
              </p>
            </div>
          </div>

          <div class="carousel-dots">
            <button
              v-for="(skill, index) in data.skills"
              :key="index"
              type="button"
              class="dot"
              :class="{ active: index === currentSkill }"
              :aria-label="skill.title"
              @click="setSkill(index)"
            ></button>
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

        <!-- Bottom Split -->
        <div class="about-bottom-split">
          <!-- Image Slider -->
          <div
            class="about-card image-carousel-card"
            @touchstart.passive="handleImageTouchStart"
            @touchmove.passive="handleImageTouchMove"
            @touchend="handleImageTouchEnd"
          >
            <div
              class="image-slide"
              :class="{ 'image-transition': imageTransition }"
            >
              <img
                :src="data.gallery[currentAboutImage]"
                alt="Ruan Rickelme (Naur)"
                class="about-image-cover"
              />
            </div>

            <div class="image-nav-overlay">
              <button
                type="button"
                class="nav-btn prev"
                aria-label="Previous photo"
                @click.stop="prevAboutImage"
              >
                ‹
              </button>
              <div class="image-dots">
                <span
                  v-for="(_, idx) in data.gallery"
                  :key="idx"
                  class="dot-small"
                  :class="{ active: idx === currentAboutImage }"
                ></span>
              </div>
              <button
                type="button"
                class="nav-btn next"
                aria-label="Next photo"
                @click.stop="nextAboutImage"
              >
                ›
              </button>
            </div>
          </div>

          <!-- Contact -->
          <div class="about-card contact-card">
            <h3 class="contact-title">{{ $t("contact.anyIdeas") }}</h3>
            <button type="button" class="copy-email-btn" @click="contactMe">
              <span>{{ contactMessage || $t("contact.contactMe") }}</span>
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
}

.about-column-left,
.about-column-right {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.about-column-left {
  flex: 1.4;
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
  margin-bottom: 28px;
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
  margin: 0 0 10px 0;
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-bold);
}

.about-section-heading.no-mb {
  margin-bottom: 0;
}

.label-mt {
  margin-top: 24px;
}

.story-text {
  line-height: 1.65;
  color: var(--text-secondary);
  margin: 0;
  max-width: 68ch;
  font-size: var(--font-size-body-md);
}

/* Experience List */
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

/* Skills Cards */
.skills-card {
  min-height: 230px;
  justify-content: space-between;
  position: relative;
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
  line-height: 1.55;
  margin: 0;
  font-size: var(--font-size-body-md);
}

.carousel-dots {
  display: flex;
  gap: 8px;
  margin-top: 20px;
}

.dot {
  width: 9px;
  height: 9px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: var(--border-card);
  cursor: pointer;
  transition: all 0.25s ease;
}

.dot.active {
  background: var(--accent);
  transform: scale(1.25);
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

/* Bottom Split */
.about-bottom-split {
  display: flex;
  gap: 20px;
}

.about-bottom-split > * {
  flex: 1;
}

.image-carousel-card {
  padding: 0;
  overflow: hidden;
  position: relative;
  min-height: 210px;
  aspect-ratio: 1/1;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
}

.image-carousel-card:active {
  cursor: grabbing;
}

.image-slide {
  width: 100%;
  height: 100%;
  opacity: 1;
  transform: scale(1);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.image-slide.image-transition {
  opacity: 0;
  transform: scale(0.95);
}

.about-image-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-nav-overlay {
  position: absolute;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(12, 12, 12, 0.65);
  backdrop-filter: blur(6px);
  padding: 6px 12px;
  border-radius: 20px;
}

.nav-btn {
  background: none;
  border: none;
  color: #ffffff;
  font-size: 20px;
  cursor: pointer;
  line-height: 1;
  padding: 0 4px;
}

.image-dots {
  display: flex;
  gap: 5px;
}

.dot-small {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.35);
}

.dot-small.active {
  background: #ffffff;
}

.contact-card {
  justify-content: center;
  align-items: flex-start;
  gap: 20px;
  aspect-ratio: 1/1;
}

.contact-title {
  color: var(--text-primary);
  line-height: 1.3;
  font-size: var(--font-size-title-sm);
  width: 100%;
  margin: 0;
}

.copy-email-btn {
  background: var(--btn-solid-bg);
  border: 1px solid transparent;
  color: var(--btn-solid-text);
  width: 100%;
  padding: 12px 16px;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-semibold);
}

.copy-email-btn:hover {
  background: var(--btn-solid-hover);
}

@media (max-width: 768px) {
  .about-grid {
    flex-direction: column;
  }
  .about-bottom-split {
    flex-direction: column;
  }
  .contact-card {
    aspect-ratio: auto;
    align-items: center;
  }
  .contact-title {
    text-align: center;
  }
}
</style>
