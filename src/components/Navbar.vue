<template>
  <header
    :class="[
      'fixed top-0 w-full z-50 transition-all duration-500 ease-in-out',
      scrolled ? 'bg-gray-900 bg-opacity-95 backdrop-blur-md shadow-lg shadow-purple-500/20 border-b border-purple-500/30' : 'bg-transparent'
    ]"
  >
    <div class="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
      <!-- Logo -->
      <a
        href="#hero"
        class="retro-logo text-2xl font-black tracking-wider uppercase transition-all duration-300 transform hover:scale-110"
        :class="scrolled ? 'text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400' : 'text-white'"
      >
        <span class="animate-glow-subtle">R.J Photography</span>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex space-x-8">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          class="relative group text-sm font-bold tracking-wider uppercase transition-all duration-300"
          :class="[
            activeSection === link.id
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400'
              : scrolled 
                ? 'text-gray-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-400 hover:to-cyan-400' 
                : 'text-gray-200 hover:text-white'
          ]"
          @click="closeMenu"
        >
          {{ link.label }}
          
          <!-- Animated underline -->
          <span 
            class="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-pink-400 to-cyan-400 transform origin-left transition-all duration-300 group-hover:scale-x-100"
            :class="activeSection === link.id ? 'scale-x-100' : 'scale-x-0'"
          ></span>
          
          <!-- Hover glow effect -->
          <span 
            class="absolute inset-0 bg-gradient-to-r from-pink-400/20 to-cyan-400/20 rounded transform scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"
          ></span>
        </a>
      </nav>

      <!-- Social Icons (Desktop) -->
      <div class="hidden md:flex space-x-4">
        <a 
          v-for="social in socialLinks" 
          :key="social.name"
          :href="social.url" 
          target="_blank"
          class="social-icon w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center transition-all duration-300 hover:border-transparent hover:bg-gradient-to-r hover:from-pink-500 hover:to-cyan-500 hover:shadow-lg hover:shadow-pink-500/25 transform hover:scale-110 hover:-translate-y-1"
          :class="scrolled ? 'text-gray-400 hover:text-white' : 'text-gray-300 hover:text-white'"
        >
          <i :class="social.icon" class="text-sm"></i>
        </a>
      </div>

      <!-- Mobile Menu Button -->
      <button
        @click="toggleMobile"
        class="md:hidden relative w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center transition-all duration-300 focus:outline-none"
        :class="[
          mobileOpen ? 'border-pink-400 bg-gradient-to-r from-pink-500/20 to-cyan-500/20' : '',
          scrolled ? 'text-gray-400 hover:text-white hover:border-pink-400' : 'text-gray-300 hover:text-white hover:border-cyan-400'
        ]"
      >
        <div class="hamburger-lines">
          <span :class="mobileOpen ? 'rotate-45 translate-y-2' : ''" class="block w-5 h-0.5 bg-current transition-all duration-300"></span>
          <span :class="mobileOpen ? 'opacity-0' : ''" class="block w-5 h-0.5 bg-current mt-1 transition-all duration-300"></span>
          <span :class="mobileOpen ? '-rotate-45 -translate-y-2' : ''" class="block w-5 h-0.5 bg-current mt-1 transition-all duration-300"></span>
        </div>
      </button>
    </div>

    <!-- Mobile Menu -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 transform -translate-y-4"
      enter-to-class="opacity-100 transform translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 transform translate-y-0"
      leave-to-class="opacity-0 transform -translate-y-4"
    >
      <div 
        v-if="mobileOpen" 
        class="md:hidden bg-gray-900 bg-opacity-98 backdrop-blur-md border-t border-purple-500/30"
      >
        <nav class="px-6 py-8 space-y-6">
          <a
            v-for="link in links"
            :key="link.id"
            :href="`#${link.id}`"
            class="block text-lg font-bold text-center uppercase tracking-wider py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
            :class="[
              activeSection === link.id
                ? 'text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 bg-gradient-to-r from-pink-500/20 to-cyan-500/20'
                : 'text-gray-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-400 hover:to-cyan-400 hover:bg-gradient-to-r hover:from-pink-500/10 hover:to-cyan-500/10'
            ]"
            @click="closeMenu"
          >
            {{ link.label }}
          </a>
          
          <!-- Mobile Social Links -->
          <div class="flex justify-center space-x-6 pt-6 border-t border-gray-700">
            <a 
              v-for="social in socialLinks" 
              :key="social.name"
              :href="social.url" 
              target="_blank"
              class="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:border-transparent hover:bg-gradient-to-r hover:from-pink-500 hover:to-cyan-500 hover:text-white transition-all duration-300 transform hover:scale-110"
            >
              <i :class="social.icon"></i>
            </a>
          </div>
        </nav>
      </div>
    </transition>
  </header>
</template>

<script>
export default {
  name: 'Navbar',
  data() {
    return {
      activeSection: "hero",
      mobileOpen: false,
      scrolled: false,
      links: [
        { id: "hero", label: "Home" },
        { id: "portfolio", label: "Portfolio" },
        { id: "gallery", label: "Gallery" },
        { id: "about", label: "About" },
        { id: "contact", label: "Contact" },
      ],
      socialLinks: [
        { name: "Instagram", icon: "fab fa-instagram", url: "https://instagram.com" },
        { name: "Twitter", icon: "fab fa-twitter", url: "https://twitter.com" },
        { name: "Facebook", icon: "fab fa-facebook", url: "https://facebook.com" },
        { name: "Behance", icon: "fab fa-behance", url: "https://behance.net" }
      ]
    }
  },
  methods: {
    toggleMobile() {
      this.mobileOpen = !this.mobileOpen;
    },
    closeMenu() {
      this.mobileOpen = false;
    },
    handleScroll() {
      this.scrolled = window.scrollY > 50;
      
      // Update active section based on scroll position
      const sections = this.links.map(link => document.getElementById(link.id));
      const scrollPos = window.scrollY + 100;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          this.activeSection = this.links[i].id;
          break;
        }
      }
    },
  },
  mounted() {
    window.addEventListener("scroll", this.handleScroll);
    
    // Add Font Awesome for icons
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css';
    document.head.appendChild(link);
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');

.retro-logo {
  font-family: 'Orbitron', monospace;
  letter-spacing: 0.2em;
}

@keyframes glowSubtle {
  0%, 100% { 
    text-shadow: 0 0 10px rgba(255, 107, 107, 0.5), 0 0 20px rgba(255, 107, 107, 0.3); 
  }
  50% { 
    text-shadow: 0 0 15px rgba(78, 205, 196, 0.5), 0 0 25px rgba(78, 205, 196, 0.3); 
  }
}

.animate-glow-subtle {
  animation: glowSubtle 3s ease-in-out infinite;
}

.social-icon {
  backdrop-filter: blur(10px);
}

.hamburger-lines span {
  transform-origin: center;
}

/* Custom scrollbar for webkit browsers */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #1f2937;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(45deg, #ec4899, #06b6d4);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(45deg, #db2777, #0891b2);
}
</style>