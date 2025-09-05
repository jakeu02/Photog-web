<template>
  <section class="py-20 relative overflow-hidden" :id="id">
    <!-- Advanced Animated Background -->
    <div class="absolute inset-0 bg-gradient-to-br from-slate-900 via-gray-900 to-black"></div>
    
    <!-- Floating Particles -->
    <div class="absolute inset-0 overflow-hidden">
      <div v-for="i in 20" :key="i" 
           class="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
           :style="getParticleStyle(i)"></div>
    </div>
    
    <!-- Dynamic Gradient Orbs -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 3s;"></div>
      <div class="absolute top-3/4 left-1/2 w-64 h-64 bg-gradient-to-r from-emerald-500/8 to-teal-500/8 rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 6s;"></div>
    </div>
    
    <!-- Geometric Background Pattern -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute inset-0" style="background-image: radial-gradient(circle at 25% 25%, white 2px, transparent 2px), radial-gradient(circle at 75% 75%, white 2px, transparent 2px); background-size: 50px 50px;"></div>
    </div>
    
    <div class="relative z-10 max-w-7xl mx-auto px-6">
      <!-- Enhanced Section Header -->
      <div class="text-center mb-20">
        <div class="relative inline-block">
          <h2 class="retro-title text-5xl md:text-7xl font-black uppercase tracking-wider mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 via-cyan-400 to-emerald-400 animate-rainbow-text">
            {{ title }}
          </h2>
          
          <!-- Animated Underline -->
          <div class="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
            <div class="w-32 h-1 bg-gradient-to-r from-transparent via-pink-500 to-transparent animate-expand-line"></div>
            <div class="w-24 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent mt-1 mx-auto animate-expand-line" style="animation-delay: 0.5s;"></div>
          </div>
        </div>
        
        <p class="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mt-8 animate-fade-in-up" style="animation-delay: 0.3s;">
          Immerse yourself in a curated collection of visual stories that capture emotions, moments, and artistic vision through cutting-edge presentation.
        </p>
      </div>

      <!-- Enhanced Gallery Grid with Masonry Layout -->
      <div class="gallery-container">
        <div 
          v-for="(img, i) in images" 
          :key="i" 
          class="gallery-item group relative overflow-hidden rounded-3xl cursor-pointer transform transition-all duration-700 hover:scale-[1.02] hover:-translate-y-2"
          :class="getItemClass(i)"
          :style="{ 
            animationDelay: `${i * 0.15}s`,
            '--hover-delay': `${i * 0.05}s` 
          }"
          @click="openLightbox(i)"
          @mouseenter="handleItemHover(i)"
          @mouseleave="handleItemLeave(i)"
        >
          <!-- Enhanced Image with Parallax Effect -->
          <div class="image-container relative overflow-hidden h-full">
            <img 
              :src="img.url || img" 
              :alt="img.title || `Gallery image ${i + 1}`"
              class="w-full h-full object-cover transition-all duration-1000 group-hover:scale-125"
              :class="{ 'blur-sm': !loadedImages.has(i) }"
              @load="handleImageLoad(i)"
              @error="handleImageError(i)"
            />
            
            <!-- Multi-layer Gradient Overlays -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
            <div class="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-transparent to-cyan-500/20 opacity-0 group-hover:opacity-70 transition-all duration-700"></div>
            
            <!-- Animated Border Effects -->
            <div class="absolute inset-0 border-2 border-transparent group-hover:border-pink-400/50 transition-all duration-700 rounded-3xl"></div>
            <div class="absolute inset-1 border border-transparent group-hover:border-white/30 transition-all duration-700 rounded-3xl"></div>
            
            <!-- Dynamic Glow Effect -->
            <div class="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:shadow-2xl group-hover:shadow-pink-500/25"></div>
          </div>
          
          <!-- Enhanced Hover Content with Staggered Animations -->
          <div class="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-700">
            <!-- Content Background -->
            <div class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 to-transparent rounded-b-3xl"></div>
            
            <div class="relative z-10 transform translate-y-8 group-hover:translate-y-0 transition-all duration-700" style="transition-delay: var(--hover-delay)">
              <h3 v-if="img.title" class="text-white font-bold text-xl mb-3 transform translate-y-4 group-hover:translate-y-0 transition-all duration-700" style="transition-delay: 0.1s;">
                {{ img.title }}
              </h3>
              <p v-if="img.description" class="text-gray-300 text-sm mb-6 line-clamp-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-700" style="transition-delay: 0.2s;">
                {{ img.description }}
              </p>
              
              <!-- Enhanced Action Buttons -->
              <div class="flex justify-center space-x-4 transform translate-y-4 group-hover:translate-y-0 transition-all duration-700" style="transition-delay: 0.3s;">
                <button class="action-button bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 hover:border-pink-400/50 hover:shadow-lg hover:shadow-pink-400/25">
                  <i class="fas fa-expand text-sm"></i>
                </button>
                <button class="action-button bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 hover:border-red-400/50 hover:shadow-lg hover:shadow-red-400/25">
                  <i class="fas fa-heart text-sm"></i>
                </button>
                <button class="action-button bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-400/25">
                  <i class="fas fa-share-alt text-sm"></i>
                </button>
              </div>
            </div>
          </div>
          
          <!-- Enhanced Loading Effect -->
          <div class="absolute inset-0 bg-gray-800/90 backdrop-blur-sm flex items-center justify-center transition-all duration-700 rounded-3xl" 
               :class="{ 'opacity-0 pointer-events-none': loadedImages.has(i) }" 
               v-if="!loadedImages.has(i)">
            <div class="relative">
              <div class="loader-modern"></div>
              <div class="absolute inset-0 loader-modern-glow"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Ultra-Enhanced Lightbox -->
      <transition name="lightbox" appear>
        <div 
          v-if="lightboxOpen" 
          class="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
          @click.self="closeLightbox"
        >
          <!-- Enhanced Close Button -->
          <button 
            @click="closeLightbox"
            class="absolute top-6 right-6 w-14 h-14 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:border-red-400/50 transition-all duration-300 z-10 transform hover:scale-110 hover:rotate-90 group"
          >
            <i class="fas fa-times text-xl group-hover:scale-110 transition-transform duration-300"></i>
          </button>
          
          <!-- Enhanced Navigation Buttons -->
          <button 
            v-if="hasPrev"
            @click="prevImage"
            class="absolute left-6 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:border-pink-400/50 transition-all duration-300 hover:scale-110 group"
          >
            <i class="fas fa-chevron-left text-lg group-hover:-translate-x-0.5 transition-transform duration-300"></i>
          </button>
          
          <button 
            v-if="hasNext"
            @click="nextImage"
            class="absolute right-6 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:border-pink-400/50 transition-all duration-300 hover:scale-110 group"
          >
            <i class="fas fa-chevron-right text-lg group-hover:translate-x-0.5 transition-transform duration-300"></i>
          </button>
          
          <!-- Enhanced Image Container -->
          <div class="relative max-w-6xl max-h-[90vh] mx-auto">
            <div class="relative overflow-hidden rounded-2xl shadow-2xl">
              <img 
                :src="currentImage.url || currentImage" 
                :alt="currentImage.title || 'Gallery image'"
                class="max-w-full max-h-full object-contain transition-all duration-500"
                :class="{ 'scale-105': imageLoaded }"
                @load="imageLoaded = true"
              />
              
              <!-- Image Info Panel -->
              <div v-if="currentImage.title || currentImage.description" 
                   class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent backdrop-blur-sm p-8 rounded-b-2xl transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 v-if="currentImage.title" class="text-white font-bold text-2xl mb-3 animate-fade-in-up">{{ currentImage.title }}</h3>
                <p v-if="currentImage.description" class="text-gray-300 text-lg leading-relaxed animate-fade-in-up" style="animation-delay: 0.2s;">{{ currentImage.description }}</p>
              </div>
            </div>
            
            <!-- Enhanced Loading Spinner -->
            <div v-if="!imageLoaded" class="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm rounded-2xl">
              <div class="relative">
                <div class="loader-lightbox"></div>
                <div class="absolute inset-0 loader-lightbox-glow"></div>
              </div>
            </div>
          </div>
          
          <!-- Enhanced Image Counter -->
          <div class="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white/10 backdrop-blur-xl border border-white/20 text-white px-6 py-3 rounded-full text-lg font-medium">
            <span class="text-pink-400 font-bold">{{ currentIndex + 1 }}</span>
            <span class="mx-2 text-gray-400">/</span>
            <span>{{ images.length }}</span>
          </div>
        </div>
      </transition>
    </div>
  </section>
</template>

<script>
export default {
  name: 'EnhancedGallerySection',
  props: {
    title: {
      type: String,
      default: 'Gallery'
    },
    images: {
      type: Array,
      required: true
    },
    id: {
      type: String,
      default: 'gallery'
    }
  },
  data() {
    return {
      lightboxOpen: false,
      currentIndex: 0,
      imageLoaded: false,
      loadedImages: new Set(),
      hoveredItems: new Set()
    }
  },
  computed: {
    currentImage() {
      return this.images[this.currentIndex] || {};
    },
    hasPrev() {
      return this.currentIndex > 0;
    },
    hasNext() {
      return this.currentIndex < this.images.length - 1;
    }
  },
  methods: {
    getItemClass(index) {
      const heights = [
        'h-72 sm:h-80', 
        'h-80 sm:h-96', 
        'h-64 sm:h-72', 
        'h-96 sm:h-[28rem]', 
        'h-72 sm:h-84'
      ];
      return `${heights[index % heights.length]} opacity-0 animate-fade-in-scale gallery-item-${index % 3}`;
    },
    
    getParticleStyle(index) {
      return {
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 10}s`,
        animationDuration: `${15 + Math.random() * 10}s`
      };
    },
    
    handleItemHover(index) {
      this.hoveredItems.add(index);
    },
    
    handleItemLeave(index) {
      this.hoveredItems.delete(index);
    },
    
    openLightbox(index) {
      this.currentIndex = index;
      this.lightboxOpen = true;
      this.imageLoaded = false;
      document.body.style.overflow = 'hidden';
    },
    
    closeLightbox() {
      this.lightboxOpen = false;
      this.imageLoaded = false;
      document.body.style.overflow = 'auto';
    },
    
    prevImage() {
      if (this.hasPrev) {
        this.currentIndex--;
        this.imageLoaded = false;
      }
    },
    
    nextImage() {
      if (this.hasNext) {
        this.currentIndex++;
        this.imageLoaded = false;
      }
    },
    
    handleKeydown(e) {
      if (!this.lightboxOpen) return;
      
      switch(e.key) {
        case 'Escape':
          this.closeLightbox();
          break;
        case 'ArrowLeft':
          this.prevImage();
          break;
        case 'ArrowRight':
          this.nextImage();
          break;
      }
    },
    
    observeGalleryItems() {
      const items = document.querySelectorAll('.gallery-item');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0');
            entry.target.classList.add('animate-fade-in-scale');
          }
        });
      }, { threshold: 0.1 });
      
      items.forEach(item => observer.observe(item));
    },
    
    handleImageLoad(index) {
      this.loadedImages.add(index);
      this.$forceUpdate();
    },
    
    handleImageError(index) {
      console.warn(`Failed to load image at index ${index}`);
      this.loadedImages.add(index);
      this.$forceUpdate();
    }
  },
  
  mounted() {
    // Add Font Awesome
    if (!document.querySelector('link[href*="font-awesome"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
      document.head.appendChild(link);
    }
    
    window.addEventListener('keydown', this.handleKeydown);
    this.observeGalleryItems();
  },
  
  beforeUnmount() {
    window.removeEventListener('keydown', this.handleKeydown);
    document.body.style.overflow = 'auto';
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Inter:wght@300;400;500;600;700&display=swap');

.retro-title {
  font-family: 'Orbitron', monospace;
  letter-spacing: 0.1em;
}

/* Enhanced Gallery Layout */
.gallery-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .gallery-container {
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2rem;
  }
}

@media (min-width: 1024px) {
  .gallery-container {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* Advanced Animations */
@keyframes rainbow-text {
  0% { 
    background-position: 0% 50%; 
    filter: hue-rotate(0deg) drop-shadow(0 0 20px rgba(255, 107, 107, 0.4));
  }
  25% { 
    background-position: 100% 50%; 
    filter: hue-rotate(90deg) drop-shadow(0 0 25px rgba(147, 51, 234, 0.4));
  }
  50% { 
    background-position: 100% 50%; 
    filter: hue-rotate(180deg) drop-shadow(0 0 30px rgba(6, 182, 212, 0.4));
  }
  75% { 
    background-position: 0% 50%; 
    filter: hue-rotate(270deg) drop-shadow(0 0 25px rgba(16, 185, 129, 0.4));
  }
  100% { 
    background-position: 0% 50%; 
    filter: hue-rotate(360deg) drop-shadow(0 0 20px rgba(255, 107, 107, 0.4));
  }
}

@keyframes fade-in-scale {
  0% {
    opacity: 0;
    transform: translateY(60px) scale(0.8) rotateX(15deg);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1) rotateX(0deg);
  }
}

@keyframes expand-line {
  0% {
    width: 0;
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    width: 100%;
    opacity: 0.8;
  }
}

@keyframes float {
  0%, 100% { 
    transform: translateY(0px) rotate(0deg); 
    opacity: 0.4;
  }
  50% { 
    transform: translateY(-20px) rotate(180deg); 
    opacity: 0.8;
  }
}

@keyframes pulse-slow {
  0%, 100% { 
    transform: scale(1); 
    opacity: 0.3;
  }
  50% { 
    transform: scale(1.1); 
    opacity: 0.6;
  }
}

/* Animation Classes */
.animate-rainbow-text {
  animation: rainbow-text 6s ease-in-out infinite;
  background-size: 400% 400%;
}

.animate-fade-in-scale {
  animation: fade-in-scale 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animate-expand-line {
  animation: expand-line 2s ease-out forwards;
}

.animate-float {
  animation: float linear infinite;
}

.animate-pulse-slow {
  animation: pulse-slow 8s ease-in-out infinite;
}

/* Enhanced Button Styles */
.action-button {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white transition-all duration-500 transform hover:scale-110 hover:-translate-y-1;
}

/* Enhanced Loading Animations */
.loader-modern {
  width: 40px;
  height: 40px;
  border: 3px solid transparent;
  border-top: 3px solid #ff6b6b;
  border-right: 3px solid #4ecdc4;
  border-radius: 50%;
  animation: spin-modern 1s linear infinite;
}

.loader-modern-glow {
  border: 3px solid transparent;
  border-top: 3px solid rgba(255, 107, 107, 0.3);
  border-right: 3px solid rgba(78, 205, 196, 0.3);
  border-radius: 50%;
  animation: spin-modern 1s linear infinite reverse;
}

.loader-lightbox {
  width: 60px;
  height: 60px;
  border: 4px solid rgba(255, 255, 255, 0.1);
  border-top: 4px solid #ff6b6b;
  border-right: 4px solid #4ecdc4;
  border-radius: 50%;
  animation: spin-modern 1.2s linear infinite;
}

.loader-lightbox-glow {
  border: 4px solid transparent;
  border-top: 4px solid rgba(255, 107, 107, 0.3);
  border-right: 4px solid rgba(78, 205, 196, 0.3);
  border-radius: 50%;
  animation: spin-modern 1.2s linear infinite reverse;
}

@keyframes spin-modern {
  0% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(180deg) scale(1.1); }
  100% { transform: rotate(360deg) scale(1); }
}

/* Gallery Item Enhancements */
.gallery-item {
  perspective: 1000px;
  transform-style: preserve-3d;
}

.gallery-item-0 { animation-delay: 0s; }
.gallery-item-1 { animation-delay: 0.15s; }
.gallery-item-2 { animation-delay: 0.3s; }

.gallery-item::before {
  content: '';
  position: absolute;
  inset: -2px;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4);
  border-radius: 24px;
  opacity: 0;
  z-index: -1;
  transition: opacity 0.6s ease;
  animation: gradient-rotate 3s linear infinite;
}

.gallery-item:hover::before {
  opacity: 0.7;
}

@keyframes gradient-rotate {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* Lightbox Enhancements */
.lightbox-enter-active, .lightbox-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.lightbox-enter-from, .lightbox-leave-to {
  opacity: 0;
  backdrop-filter: blur(0px);
  transform: scale(0.9);
}

.lightbox-enter-to, .lightbox-leave-from {
  opacity: 1;
  backdrop-filter: blur(20px);
  transform: scale(1);
}

/* Utility Classes */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Responsive Enhancements */
@media (max-width: 640px) {
  .gallery-container {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .retro-title {
    font-size: 2.5rem !important;
  }
  
  .action-button {
    width: 2.5rem;
    height: 2.5rem;
  }
}
</style>