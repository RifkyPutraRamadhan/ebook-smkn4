<template>
  <Nav />
  <router-view />
  <Footer />
</template>

<script setup>
import { onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import Nav from "./components/Index/Nav.vue";
import Footer from "./components/Index/Footer.vue";
import { initAnimations, refreshAnimations } from "./utils/animation.js";

const route = useRoute();

onMounted(() => {
  initAnimations();
});

watch(
  () => route.path,
  () => {
    refreshAnimations();
  }
);
</script>

<style src="./assets/main.css"></style>