<script setup>
import { ref, computed } from "vue";
import { projectsData } from "../utils/projectsData";
import { getResourcesData } from "../utils/resourcesData";

// Components
import Lightbox from "../components/Lightbox/Lightbox.vue";
import ProjectModal from "../components/ProjectModal/ProjectModal.vue";
import ResourceModal from "../components/ResourceModal/ResourceModal.vue";
import ResourcePage from "../components/ResourcePage/ResourcePage.vue";
import SocialCard from "../components/SocialCard/SocialCard.vue";
import ResourcesTriggerCard from "../components/ResourcesTriggerCard/ResourcesTriggerCard.vue";
import ContactCard from "../components/ContactCard/ContactCard.vue";
import IntroCard from "../components/IntroCard/IntroCard.vue";
import ProfileCard from "../components/ProfileCard/ProfileCard.vue";
import AboutButtonCard from "../components/AboutButtonCard/AboutButtonCard.vue";
import NewsletterCard from "../components/NewsletterCard/NewsletterCard.vue";
import ProjectCard from "../components/ProjectCard/ProjectCard.vue";
import StackCard from "../components/StackCard/StackCard.vue";
import LanguageToggle from "../components/LanguageToggle/LanguageToggle.vue";
import ThemeToggle from "../components/ThemeToggle/ThemeToggle.vue";
import UpdateBadge from "../components/UpdateBadge/UpdateBadge.vue";

// Assets
const beachGif = new URL("../assets/beach.gif", import.meta.url).href;
const blogGif = new URL("../assets/blog.gif", import.meta.url).href;
const projectGif = new URL("../assets/vd2.gif", import.meta.url).href;

// State
const isModalOpen = ref(false);
const activeProjectKey = ref(null);
const activeProject = computed(() =>
  activeProjectKey.value ? projectsData[activeProjectKey.value] : null
);

const isLightboxOpen = ref(false);
const currentLightboxImage = ref(null);

const isResourceModalOpen = ref(false);
const isResourcePageOpen = ref(false);
const activeResourceId = ref(null);
const activeResource = computed(() => {
  if (!activeResourceId.value) return null;
  return getResourcesData().find((r) => r.id === activeResourceId.value) || null;
});

// Modal Logic
const openModal = (projectKey) => {
  if (projectsData[projectKey]) {
    activeProjectKey.value = projectKey;
    isModalOpen.value = true;
    document.body.style.overflow = "hidden";
  }
};

const closeModal = () => {
  isModalOpen.value = false;
  setTimeout(() => {
    activeProjectKey.value = null;
  }, 400);
  document.body.style.overflow = "";
};

// Resource Logic
const openResourceModal = () => {
  isResourceModalOpen.value = true;
  document.body.style.overflow = "hidden";
};

const closeResourceModal = () => {
  isResourceModalOpen.value = false;
  if (!isResourcePageOpen.value) {
    document.body.style.overflow = "";
  }
};

const openResourcePage = (resource) => {
  activeResourceId.value = resource.id;
  isResourcePageOpen.value = true;
  document.body.style.overflow = "hidden";
};

const closeResourcePage = () => {
  isResourcePageOpen.value = false;
  setTimeout(() => {
    activeResourceId.value = null;
  }, 400);
  if (!isResourceModalOpen.value) {
    document.body.style.overflow = "";
  }
};

// Lightbox Logic
const openLightbox = (imgData) => {
  currentLightboxImage.value = imgData;
  isLightboxOpen.value = true;
};

const closeLightbox = () => {
  isLightboxOpen.value = false;
  setTimeout(() => {
    currentLightboxImage.value = null;
  }, 300);
};
</script>

<template>
  <!-- Global Modals -->
  <Lightbox
    :isOpen="isLightboxOpen"
    :image="currentLightboxImage"
    @close="closeLightbox"
  />

  <ProjectModal
    :isOpen="isModalOpen"
    :project="activeProject"
    @close="closeModal"
    @open-lightbox="openLightbox"
  />

  <ResourceModal
    :isOpen="isResourceModalOpen"
    @close="closeResourceModal"
    @open-resource="openResourcePage"
  />

  <ResourcePage
    :isOpen="isResourcePageOpen"
    :resource="activeResource"
    @close="closeResourcePage"
  />

  <!-- Main Grid -->
  <main class="bento-container">
    <div class="bento-wrapper">
      <!-- Col 1: Social, Resources, Contact -->
      <div class="main-col flex-[0.9] social-col">
        <SocialCard />

        <ResourcesTriggerCard @click="openResourceModal" />

        <div class="card contact interactive-card card-contact">
          <ContactCard />
        </div>
      </div>

      <!-- Col 2: Intro, Profile, About, Newsletter -->
      <div class="main-col flex-[1.8]">
        <div class="card intro interactive-card">
          <IntroCard />
        </div>

        <div class="row-flex flex-[1]">
          <div class="card profile card-profile">
            <ProfileCard />
          </div>
          <AboutButtonCard @click="openModal('about')" />
        </div>

        <div class="card newsletter interactive-card card-newsletter">
          <NewsletterCard />
        </div>
      </div>

      <!-- Col 3: Projects, Stack & Preferences -->
      <div class="main-col flex-[1.7]">
        <div class="row-flex flex-[0.6]">
          <ProjectCard
            :title="$t('projects.contentCreator')"
            :bgImage="projectGif"
            customClass="card project-mobile interactive-card card-cashless"
            @click="openModal('mobile1')"
          />

          <ProjectCard
            :title="$t('projects.blogs')"
            :bgImage="blogGif"
            :hasUpdate="true"
            customClass="card project-mobile interactive-card card-blogs"
            @click="openModal('blogs')"
          />
        </div>

        <ProjectCard
          :title="$t('projects.visualPortfolio')"
          :bgImage="beachGif"
          customClass="card project-laptop flex-[0.6] interactive-card card-portfolio"
          @click="openModal('laptop')"
        />

        <!-- Stack e Toggles (Idioma + Tema) -->
        <div class="row-flex flex-[0.6] stack-toggle-container">
          <div class="card stack flex-[2] interactive-card card-stack">
            <StackCard />
          </div>

          <div class="card toggle flex-[1.5] card-toggle">
            <UpdateBadge variant="floating" />
            <div class="preferences-stack">
              <LanguageToggle />
              <div class="preferences-divider" aria-hidden="true"></div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
/* MAIN LAYOUT STRUCTURE */
.bento-container {
  display: flex;
  flex-direction: row;
  padding: 8px;
  background-color: var(--bg-page);
  min-height: 100vh;
  height: auto;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
  font-family: "DM Sans", "Ubuntu", sans-serif;
  -webkit-font-smoothing: antialiased;
  transition: background-color 0.3s ease;
}

.bento-wrapper {
  flex: 1;
  display: flex;
  flex-direction: row;
  gap: 16px;
  border: 1px solid var(--border-card);
  border-radius: 32px;
  background-color: var(--bg-wrapper);
  overflow: visible;
  padding: 12px;
  overflow-x: hidden;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

.main-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
  min-width: 0;
}

.row-flex {
  display: flex;
  flex-direction: row;
  gap: 16px;
}

/* CARD BASE STYLE */
.card {
  border: 1px solid var(--border-card);
  border-radius: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  padding: 20px;
  overflow: hidden;
  background-color: var(--bg-card);
  position: relative;
  transition: background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  background-color: var(--bg-card-hover);
}

.card-toggle {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  text-align: center;
  padding: 38px 14px 18px;
}

.preferences-stack {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.preferences-divider {
  width: 64%;
  height: 1px;
  background-color: var(--border-subtle);
}

/* INTERACTIVE CARD UTILITY (Shared) */
.interactive-card {
  cursor: pointer;
  border: 1px solid var(--border-card);
  position: relative;
}

.interactive-card:hover {
  border-color: var(--border-hover);
}

/* CARD SIZING (FLEX) */
.intro {
  flex: 1.5;
}
.profile {
  flex: 1;
  aspect-ratio: 1/1;
}
.about {
  flex: 2;
  color: var(--text-primary);
}
.newsletter {
  flex: 1.2;
}
.project-mobile {
  flex: 1;
}
.project-laptop {
  flex: 0.6;
}
.resources {
  flex: 1.3;
}
.contact {
  flex: 0.9;
}
.stack {
  flex: 2;
}
.toggle {
  flex: 1.5;
}

/* RESPONSIVE LAYOUT */
@media (min-width: 1201px) {
  .bento-wrapper {
    display: flex;
    flex-direction: row;
  }
  .main-col {
    display: flex;
  }
  .row-flex {
    display: flex;
  }
}

@media (max-width: 1200px) {
  .bento-container {
    height: auto;
    overflow-y: auto;
    padding: 0;
    border: none;
  }
  .bento-wrapper {
    flex-direction: column;
    height: auto;
    overflow: visible;
    gap: 16px;
    border: none;
  }

  .main-col,
  .row-flex {
    display: contents;
  }

  .card {
    width: 100%;
    min-height: 200px;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  /* ORDERING */
  .card-social {
    order: 2;
  }
  .card-about {
    order: 2;
  }
  .card-profile {
    order: 6;
    aspect-ratio: auto;
    height: 250px;
  }
  .card-cashless {
    order: 2;
    min-height: 270px;
  }
  .card-blogs {
    order: 5;
    min-height: 180px;
  }
  .card-portfolio {
    order: 2;
  }
  .card-resources {
    order: 2;
    min-height: 270px;
  }

  .stack-toggle-container {
    display: flex;
    flex-direction: row;
    gap: 16px;
    width: 100%;
    order: 8;
  }
  .stack-toggle-container .card {
    flex: 1;
    min-height: 196px;
  }
  .card-stack {
    order: 1;
  }
  .card-toggle {
    order: 2;
  }

  .card-newsletter {
    order: 9;
  }
  .card-contact {
    order: 10;
  }
}

@media (max-width: 768px) {
  .bento-container {
    flex-direction: column;
    padding: 4px;
  }

  .bento-wrapper {
    overflow-x: hidden;
    overflow-y: hidden;
    width: 100%;
    flex-direction: column;
  }

  .stack-toggle-container {
    flex-direction: column;
  }

  .card {
    padding: 16px;
  }

  .card-toggle {
    padding: 40px 14px 18px;
  }
}
</style>
