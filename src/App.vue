<script setup lang="ts">
import { useTheme } from './composables/useTheme'

useTheme()
</script>

<template>
  <!-- Granulado dinâmico (chiado em movimento contínuo — estética StudioNaur) -->
  <div class="noise-wrapper" aria-hidden="true">
    <div class="noise-overlay"></div>
  </div>

  <transition name="fade" mode="out-in">
    <router-view></router-view>
  </transition>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.6s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
