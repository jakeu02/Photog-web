<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
    <!-- Close button -->
    <button 
      @click="close" 
      class="absolute top-6 right-6 text-white text-3xl font-bold hover:text-gray-400"
    >
      ✕
    </button>

    <!-- Prev button -->
    <button 
      v-if="hasPrev" 
      @click="$emit('prev')" 
      class="absolute left-4 md:left-8 text-white text-4xl font-bold hover:text-gray-400"
    >
      ‹
    </button>

    <!-- Image -->
    <img :src="image" alt="lightbox" class="max-h-[90%] max-w-[90%] object-contain" />

    <!-- Next button -->
    <button 
      v-if="hasNext" 
      @click="$emit('next')" 
      class="absolute right-4 md:right-8 text-white text-4xl font-bold hover:text-gray-400"
    >
      ›
    </button>
  </div>
</template>

<script>
export default {
  props: {
    isOpen: Boolean,
    image: String,
    hasPrev: Boolean,
    hasNext: Boolean
  },
  emits: ["close", "prev", "next"],
  mounted() {
    window.addEventListener("keydown", this.handleKey)
  },
  beforeUnmount() {
    window.removeEventListener("keydown", this.handleKey)
  },
  methods: {
    handleKey(e) {
      if (!this.isOpen) return
      if (e.key === "Escape") this.$emit("close")
      if (e.key === "ArrowLeft") this.$emit("prev")
      if (e.key === "ArrowRight") this.$emit("next")
    },
    close() {
      this.$emit("close")
    }
  }
}
</script>
