<template>
  <footer class="relative bg-gray-900 border-t border-gray-800 overflow-hidden">
    <!-- Animated Background -->
    <div class="absolute inset-0 bg-gradient-to-t from-black via-gray-900 to-gray-900"></div>
    <div class="absolute inset-0 grid-pattern opacity-5"></div>
    
    <!-- Floating Elements -->
    <div class="absolute top-10 left-1/4 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl animate-float"></div>
    <div class="absolute bottom-10 right-1/4 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl animate-float-delayed"></div>
    
    <div class="relative z-10">
      <!-- Main Footer Content -->
      <div class="max-w-7xl mx-auto px-6 py-16">
        <div class="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          
          <!-- Brand Section -->
          <div class="lg:col-span-2 space-y-6">
            <div>
              <h3 class="retro-logo text-3xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 mb-4 animate-glow-subtle">
                CREATINK
              </h3>
              <p class="text-gray-400 leading-relaxed text-lg max-w-md">
                Transforming moments into timeless memories through the art of photography. 
                Every frame tells a story, every story deserves to be told beautifully.
              </p>
            </div>
            
            <!-- Social Media -->
            <div>
              <h4 class="text-white font-bold mb-4 uppercase tracking-wider">Follow the Journey</h4>
              <div class="flex space-x-4">
                <a v-for="social in socialLinks" :key="social.name"
                   :href="social.url" target="_blank"
                   class="social-icon w-12 h-12 bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl flex items-center justify-center text-gray-400 hover:from-pink-500 hover:to-cyan-500 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-pink-500/25 border border-gray-700 hover:border-transparent">
                  <i :class="social.icon" class="text-lg"></i>
                </a>
              </div>
            </div>
            
            <!-- Contact Info -->
           
          </div>
          
          <!-- Quick Links -->
          <div>
            <h4 class="text-white font-bold mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul class="space-y-3">
              <li v-for="link in quickLinks" :key="link.name">
                <a :href="link.href" 
                   class="text-gray-400 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-400 hover:to-cyan-400 transition-all duration-300 flex items-center space-x-2 group">
                  <i class="fas fa-chevron-right text-xs text-pink-500 transform group-hover:translate-x-1 transition-transform duration-300"></i>
                  <span>{{ link.name }}</span>
                </a>
              </li>
            </ul>
          </div>
          
          <!-- Services -->
          <div>
            <h4 class="text-white font-bold mb-6 uppercase tracking-wider">Services</h4>
            <ul class="space-y-3">
              <li v-for="service in services" :key="service">
                <div class="text-gray-400 flex items-center space-x-2">
                  <i class="fas fa-camera text-xs text-cyan-500"></i>
                  <span>{{ service }}</span>
                </div>
              </li>
            </ul>
            
            <!-- Availability Badge -->
            <div class="mt-8 p-4 bg-gradient-to-r from-green-500/10 to-cyan-500/10 rounded-xl border border-green-500/30">
              <div class="flex items-center space-x-2">
                <div class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span class="text-green-400 font-semibold text-sm">Available for Bookings</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Newsletter Section -->
      <div class="border-t border-gray-800">
        <div class="max-w-7xl mx-auto px-6 py-12">
          <div class="text-center mb-8">
            <h4 class="text-2xl font-bold text-white mb-2">Stay in the Frame</h4>
            <p class="text-gray-400">Get updates on latest work, photography tips, and exclusive behind-the-scenes content.</p>
          </div>
          
          <form @submit.prevent="subscribeNewsletter" class="max-w-md mx-auto">
            <div class="flex gap-4">
              <input
                v-model="email"
                type="email"
                placeholder="Enter your email"
                required
                class="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 focus:outline-none transition-all duration-300"
              >
              <button
                type="submit"
                :disabled="isSubscribing"
                class="px-6 py-3 bg-gradient-to-r from-pink-500 to-cyan-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
              >
                <i v-if="isSubscribing" class="fas fa-spinner fa-spin"></i>
                <i v-else class="fas fa-paper-plane"></i>
              </button>
            </div>
          </form>
          
          <!-- Success Message -->
          <transition name="fade">
            <div v-if="subscribed" class="mt-4 text-center text-green-400 font-semibold">
              <i class="fas fa-check-circle mr-2"></i>
              Thanks for subscribing!
            </div>
          </transition>
        </div>
      </div>
      
      <!-- Bottom Bar -->
      <div class="border-t border-gray-800 bg-black/50">
        <div class="max-w-7xl mx-auto px-6 py-6">
          <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            
            <!-- Copyright -->
            <div class="text-gray-400 text-sm text-center md:text-left">
              <p>&copy; {{ currentYear }} Jonathan Davis Photography. All rights reserved.</p>
              <p class="mt-1">Crafted with <i class="fas fa-heart text-pink-500 animate-pulse"></i> and creativity</p>
            </div>
            
            <!-- Legal Links -->
            <div class="flex space-x-6 text-sm">
              <a href="#" class="text-gray-400 hover:text-pink-400 transition-colors duration-300">Privacy Policy</a>
              <a href="#" class="text-gray-400 hover:text-cyan-400 transition-colors duration-300">Terms of Service</a>
              <a href="#" class="text-gray-400 hover:text-purple-400 transition-colors duration-300">Cookie Policy</a>
            </div>
            
            <!-- Back to Top -->
            <button @click="scrollToTop" 
                    class="w-10 h-10 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full flex items-center justify-center text-white hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1">
              <i class="fas fa-arrow-up text-sm"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return {
      email: '',
      isSubscribing: false,
      subscribed: false,
      currentYear: new Date().getFullYear(),
      socialLinks: [
        { name: "Instagram", icon: "fab fa-instagram", url: "https://instagram.com/creatink" },
        { name: "Behance", icon: "fab fa-behance", url: "https://behance.net/creatink" },
        { name: "LinkedIn", icon: "fab fa-linkedin", url: "https://linkedin.com/in/creatink" },
        { name: "Twitter", icon: "fab fa-twitter", url: "https://twitter.com/creatink" },
        { name: "YouTube", icon: "fab fa-youtube", url: "https://youtube.com/@creatink" }
      ],
      quickLinks: [
        { name: "Home", href: "#hero" },
        { name: "Portfolio", href: "#portfolio" },
        { name: "About", href: "#about" },
        { name: "Contact", href: "#contact" },
        { name: "Gallery", href: "#gallery" },
        { name: "Blog", href: "#blog" }
      ],
      services: [
        "Portrait Photography",
        "Wedding Photography", 
        "Event Coverage",
        "Commercial Shoots",
        "Photo Editing",
        "Creative Direction"
      ]
    }
  },
  methods: {
    async subscribeNewsletter() {
      if (!this.email) return;
      
      this.isSubscribing = true;
      
      try {
        // Simulate newsletter subscription
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        this.subscribed = true;
        this.email = '';
        
        // Hide success message after 3 seconds
        setTimeout(() => {
          this.subscribed = false;
        }, 3000);
        
      } catch (error) {
        console.error('Newsletter subscription error:', error);
      } finally {
        this.isSubscribing = false;
      }
    },
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  },
  mounted() {
    // Add Font Awesome for icons
    if (!document.querySelector('link[href*="font-awesome"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css';
      document.head.appendChild(link);
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');

.retro-logo {
  font-family: 'Orbitron', monospace;
}

.grid-pattern {
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
  background-size: 30px 30px;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(180deg); }
}

@keyframes glowSubtle {
  0%, 100% { 
    text-shadow: 0 0 10px rgba(255, 107, 107, 0.3), 0 0 20px rgba(255, 107, 107, 0.2); 
  }
  50% { 
    text-shadow: 0 0 15px rgba(78, 205, 196, 0.3), 0 0 25px rgba(78, 205, 196, 0.2); 
  }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float 6s ease-in-out infinite 3s;
}

.animate-glow-subtle {
  animation: glowSubtle 4s ease-in-out infinite;
}

.social-icon {
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

/* Fade transition for success message */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* Custom focus styles */
input:focus {
  box-shadow: 0 0 0 3px rgba(236, 72, 153, 0.1);
}

/* Hover effects for links */
a {
  position: relative;
}

a::after {
  content: '';
  position: absolute;
  width: 0;
  height: 1px;
  bottom: -2px;
  left: 0;
  background: linear-gradient(to right, #ec4899, #06b6d4);
  transition: width 0.3s ease;
}

a:hover::after {
  width: 100%;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .retro-logo {
    font-size: 2rem;
  }
  
  .social-icon {
    width: 2.5rem;
    height: 2.5rem;
  }
}

/* Smooth scroll behavior for the back to top button */
html {
  scroll-behavior: smooth;
}
</style>