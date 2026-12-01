<script setup>
import ytgif from "../../assets/social-assets/yt.gif";
import gitgif from "../../assets/social-assets/github.gif";
import behancegif from "../../assets/social-assets/be.gif";
import soundcloudgif from "../../assets/social-assets/sound.gif";
import linkedingif from "../../assets/social-assets/linkedin.gif";
import vsco from "../../assets/social-assets/vsco.png";
</script>

<template>
  <div class="card social-icons card-social">
    <div class="social-grid-inner">
      <!-- Youtube (Temporariamente Desabilitado) -->
      <div
        class="social-item social-item--disabled"
        aria-disabled="true"
        :title="`YouTube — ${$t('social.temporarilyDisabled')}`"
      >
        <img
          class="social-icon-gif disabled-gif"
          :src="ytgif"
          alt="YouTube (temporariamente indisponível)"
        />
      </div>

      <!-- Github -->
      <a
        href="https://github.com/naur-Io"
        target="_blank"
        rel="noopener noreferrer"
        class="social-item"
        aria-label="GitHub"
      >
        <img class="social-icon-gif" :src="gitgif" alt="GitHub" />
      </a>

      <!-- Behance -->
      <a
        href="https://www.behance.net/rickelmeramos"
        target="_blank"
        rel="noopener noreferrer"
        class="social-item"
        aria-label="Behance"
      >
        <img class="social-icon-gif" :src="behancegif" alt="Behance" />
      </a>

      <!-- LinkedIn -->
      <a
        href="https://www.linkedin.com/in/ruan-rickelme-ramos-387623232/"
        target="_blank"
        rel="noopener noreferrer"
        class="social-item"
        aria-label="LinkedIn"
      >
        <img class="social-icon-gif" :src="linkedingif" alt="LinkedIn" />
      </a>

      <!-- Soundcloud -->
      <a
        href="https://soundcloud.com/ruan-lucena-828574018"
        target="_blank"
        rel="noopener noreferrer"
        class="social-item"
        aria-label="SoundCloud"
      >
        <img class="social-icon-gif" :src="soundcloudgif" alt="SoundCloud" />
      </a>

      <!-- VSCO Cam (Temporariamente Desabilitado) -->
      <div
        class="social-item social-item--disabled"
        aria-disabled="true"
        :title="`VSCO — ${$t('social.temporarilyDisabled')}`"
      >
        <img
          class="vsco-img disabled-vsco"
          :src="vsco"
          alt="VSCO (temporariamente indisponível)"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.social-icons {
  background-color: transparent !important;
  border: none !important;
  padding: 0 !important;
}

.social-grid-inner {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  width: 100%;
  height: 100%;
  padding: 5px;
}

.social-item {
  background-color: var(--social-bg);
  border: 1px solid var(--border-card);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-primary);
  text-decoration: none;
  transition: all 0.3s ease;
  aspect-ratio: 1/1;
}

a.social-item:hover {
  background-color: var(--social-bg-hover);
  border-color: var(--border-hover);
  transform: translateY(-2px);
}

.social-icon-gif {
  width: 72px;
  height: 72px;
  object-fit: contain;
  transition: filter 0.3s ease, opacity 0.3s ease;
}

.vsco-img {
  width: 72px;
  height: auto;
  object-fit: contain;
  transition: filter 0.3s ease, opacity 0.3s ease;
}

/* Estado Cinza / Temporariamente Desabilitado (YouTube & VSCO) */
.social-item--disabled {
  background-color: var(--social-disabled-bg);
  border: 1px dashed var(--social-disabled-border);
  cursor: not-allowed;
  user-select: none;
}

.disabled-gif {
  filter: var(--disabled-gif-filter);
  opacity: var(--disabled-icon-opacity);
}

.disabled-vsco {
  filter: var(--disabled-vsco-filter);
  opacity: var(--disabled-icon-opacity);
}
</style>
