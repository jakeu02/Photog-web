<template>
  <div 
    v-if="loading" 
    class="fixed inset-0 flex items-center justify-center bg-black z-50 transition-opacity duration-700"
    :class="{ 'opacity-0 pointer-events-none': !loading }"
  >
    <!-- Loader animation -->
    <div class="animate-spin rounded-full h-16 w-16 border-t-4 border-white border-opacity-80"></div>
  </div>
</template>

<script>
export default {
  data() {
    return { loading: true }
  },
  mounted() {
    // simulate loading delay (you can tie this to assets loading if needed)
    setTimeout(() => {
      this.loading = false
    }, 1200)
  }
}
</script>
