<script setup>
const profileImage = new URL("../../assets/eu.jpeg", import.meta.url).href;
</script>

<template>
  <img :src="profileImage" alt="Ruan Rickelme (Naur)" class="profile-image" />
</template>

<style scoped>
.profile-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 18%;
  display: block;
  pointer-events: none;
}
</style>
