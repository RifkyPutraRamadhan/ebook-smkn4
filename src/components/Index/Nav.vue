<template>
  <header id="header" class="header fixed-top d-flex align-items-center">
    <div class="container-fluid container-xl d-flex align-items-center justify-content-between">
      
      <router-link to="/" class="logo d-flex align-items-center">
        <img src="../../assets/ebook-smkn4.png" alt="Logo SMKN 4">
        <span class="ms-2 fw-bold">E-book SMKN4</span>
      </router-link>

      <nav id="navbar" :class="{'navbar': true, 'navbar-mobile': isMobileMenuOpen}">
        <ul>
          <li><router-link to="/" class="nav-link" active-class="active" @click="closeMenu">Beranda</router-link></li>
          <li><router-link to="/dashboard" class="nav-link" active-class="active" @click="closeMenu">Dashboard</router-link></li>
        </ul>
        <i 
          :class="['bi', isMobileMenuOpen ? 'bi-x' : 'bi-list', 'mobile-nav-toggle']" 
          @click="toggleMenu"
        ></i>
      </nav>

    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue';

const isMobileMenuOpen = ref(false);

const toggleMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const closeMenu = () => {
  isMobileMenuOpen.value = false;
};
</script>

<style src="../../assets/main.css"></style>