<template>
  <header class="fixed w-full bg-white shadow-md z-50">
    <nav class="container mx-auto flex items-center justify-between py-4 px-6">
      <div class="text-2xl font-bold text-gray-900 cursor-pointer">
        R.J Photography
      </div>
      <ul class="hidden md:flex space-x-8 text-gray-700 font-medium">
        <li><a href="#hero" class="hover:text-indigo-600 transition">Home</a></li>
        <li><a href="#portfolio" class="hover:text-indigo-600 transition">Portfolio</a></li>
        <li><a href="#about" class="hover:text-indigo-600 transition">About</a></li>
        <li><a href="#contact" class="hover:text-indigo-600 transition">Contact</a></li>
      </ul>
      <button
        @click="isOpen = !isOpen"
        class="md:hidden focus:outline-none"
        aria-label="Toggle Menu"
      >
        <svg v-if="!isOpen" xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8h16M4 16h16" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <div v-if="isOpen" class="md:hidden bg-white shadow-lg">
      <ul class="flex flex-col px-6 py-4 space-y-4 text-gray-700 font-medium">
        <li><a href="#hero" @click="isOpen = false">Home</a></li>
        <li><a href="#portfolio" @click="isOpen = false">Portfolio</a></li>
        <li><a href="#about" @click="isOpen = false">About</a></li>
        <li><a href="#contact" @click="isOpen = false">Contact</a></li>
      </ul>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue';
const isOpen = ref(false);
</script>

<style scoped>
/* Nothing additional needed for now */
</style>
