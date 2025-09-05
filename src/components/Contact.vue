<template>
  <section id="contact" class="py-20 relative overflow-hidden">
    <!-- Animated Background -->
    <div class="absolute inset-0 bg-slate-900"></div>
    
    <!-- Floating Elements -->
    <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-pink-500/5 to-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
    <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/5 to-yellow-500/5 rounded-full blur-3xl animate-pulse" style="animation-delay: 2s;"></div>
    
    <!-- Grid Pattern -->
    <div class="absolute inset-0 grid-pattern opacity-5"></div>
    
    <div class="relative z-10 max-w-6xl mx-auto px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="retro-title text-5xl md:text-6xl font-black uppercase tracking-wider mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 animate-glow-text">
          Get in Touch
        </h2>
        <div class="w-24 h-1 bg-gradient-to-r from-pink-500 to-cyan-500 mx-auto mb-6 rounded-full"></div>
        <p class="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-fade-in-up">
          Ready to bring your vision to life? Let's collaborate and create something extraordinary together. 
          Every great project starts with a conversation.
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-16">
        <!-- Contact Information -->
        <div class="space-y-8 animate-fade-in-up-delayed">
          <div class="space-y-6">
            <h3 class="text-3xl font-bold text-white mb-6">Let's Connect</h3>
            
            <!-- Contact Cards -->
            <div v-for="(contact, index) in contactInfo" :key="index" 
                 class="contact-card group flex items-center space-x-4 p-6 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-md rounded-2xl border border-gray-700/50 hover:border-pink-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-pink-500/25">
              <div class="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-pink-500/25 transition-all duration-300">
                <i :class="contact.icon" class="text-white text-lg"></i>
              </div>
              <div>
                <h4 class="font-semibold text-white text-lg mb-1">{{ contact.title }}</h4>
                <p class="text-gray-400">{{ contact.info }}</p>
              </div>
            </div>
          </div>
          
          <!-- Social Media -->
          <div class="pt-8">
            <h4 class="text-xl font-bold text-white mb-6">Follow My Journey</h4>
            <div class="flex space-x-4">
              <a v-for="social in socialLinks" :key="social.name"
                 :href="social.url" target="_blank"
                 class="social-btn w-12 h-12 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl flex items-center justify-center text-gray-400 hover:from-pink-500 hover:to-cyan-500 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg border border-gray-700 hover:border-transparent">
                <i :class="social.icon" class="text-lg"></i>
              </a>
            </div>
          </div>
          
          <!-- Availability Status -->
          <div class="availability-card p-6 bg-gradient-to-r from-green-500/10 to-cyan-500/10 rounded-2xl border border-green-500/30">
            <div class="flex items-center space-x-3">
              <div class="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span class="text-green-400 font-semibold">Available for Projects</span>
            </div>
            <p class="text-gray-300 mt-2 text-sm">Currently accepting new clients for Q2 2024</p>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="contact-form-container animate-fade-in-up-slow">
          <form @submit.prevent="submitForm" class="space-y-6 p-8 bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-md rounded-3xl border border-gray-700/50">
            <h3 class="text-3xl font-bold text-white mb-6">Send a Message</h3>
            
            <!-- Name Field -->
            <div class="form-group">
              <label class="block text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wider">Name</label>
              <input
                v-model="form.name"
                type="text"
                required
                class="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 focus:outline-none transition-all duration-300"
                placeholder="Your full name"
              >
            </div>
            
            <!-- Email Field -->
            <div class="form-group">
              <label class="block text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wider">Email</label>
              <input
                v-model="form.email"
                type="email"
                required
                class="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all duration-300"
                placeholder="your.email@example.com"
              >
            </div>
            
            <!-- Subject Field -->
            <div class="form-group">
              <label class="block text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wider">Subject</label>
              <select
                v-model="form.subject"
                required
                class="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-xl text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all duration-300"
              >
                <option value="">Select a subject</option>
                <option value="portrait">Portrait Session</option>
                <option value="wedding">Street Photography</option>
                <option value="event">Event Coverage</option>
                <option value="commercial">Commercial Work</option>
                <option value="collaboration">Collaboration</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <!-- Message Field -->
            <div class="form-group">
              <label class="block text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wider">Message</label>
              <textarea
                v-model="form.message"
                rows="5"
                required
                class="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 focus:outline-none transition-all duration-300 resize-none"
                placeholder="Tell me about your project, vision, or any questions you have..."
              ></textarea>
            </div>
            
            <!-- Submit Button -->
            <button
              type="submit"
              :disabled="isSubmitting"
              class="submit-btn group relative w-full py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white font-bold uppercase tracking-wider rounded-xl hover:shadow-2xl hover:shadow-pink-500/25 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
            >
              <span class="relative z-10 flex items-center justify-center">
                <i v-if="isSubmitting" class="fas fa-spinner fa-spin mr-2"></i>
                <i v-else class="fas fa-paper-plane mr-2"></i>
                {{ isSubmitting ? 'Sending...' : 'Send Message' }}
              </span>
              <div class="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </form>
          
          <!-- Success Message -->
          <transition name="success">
            <div v-if="showSuccess" class="mt-6 p-4 bg-gradient-to-r from-green-500/20 to-cyan-500/20 border border-green-500/30 rounded-xl">
              <div class="flex items-center space-x-3">
                <i class="fas fa-check-circle text-green-400 text-lg"></i>
                <span class="text-green-400 font-semibold">Message sent successfully!</span>
              </div>
              <p class="text-gray-300 text-sm mt-2">Thank you for reaching out. I'll get back to you within 24 hours.</p>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Contact',
  data() {
    return {
      isSubmitting: false,
      showSuccess: false,
      form: {
        name: "",
        email: "",
        subject: "",
        message: ""
      },
      contactInfo: [
        {
          title: "Email",
          info: "jakeparagas33@gmail.com",
          icon: "fas fa-envelope"
        },
        {
          title: "Phone",
          info: "+63 968 442 0317",
          icon: "fas fa-phone"
        },
        {
          title: "Location",
          info: "Quezon City, Philippines",
          icon: "fas fa-map-marker-alt"
        },
        {
          title: "Response Time",
          info: "Within 24 hours",
          icon: "fas fa-clock"
        }
      ],
      socialLinks: [
        { name: "Instagram", icon: "fab fa-instagram", url: "https://instagram.com/creatink" },
        { name: "Behance", icon: "fab fa-behance", url: "https://behance.net/creatink" },
        { name: "LinkedIn", icon: "fab fa-linkedin", url: "https://linkedin.com/in/creatink" },
        { name: "Twitter", icon: "fab fa-twitter", url: "https://twitter.com/creatink" }
      ]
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
    
    // Observe elements for animations
    this.observeElements();
  },
  methods: {
    async submitForm() {
      this.isSubmitting = true;
      
      try {
        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Show success message
        this.showSuccess = true;
        
        // Reset form
        this.form = { name: "", email: "", subject: "", message: "" };
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          this.showSuccess = false;
        }, 5000);
        
      } catch (error) {
        console.error('Form submission error:', error);
      } finally {
        this.isSubmitting = false;
      }
    },
    
    observeElements() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      }, { threshold: 0.1 });
      
      const elements = document.querySelectorAll('.animate-fade-in-up, .animate-fade-in-up-delayed, .animate-fade-in-up-slow');
      elements.forEach(el => observer.observe(el));
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');

.retro-title {
  font-family: 'Orbitron', monospace;
}

.grid-pattern {
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
}

@keyframes glowText {
  0%, 100% { 
    filter: drop-shadow(0 0 20px rgba(255, 107, 107, 0.5)) drop-shadow(0 0 40px rgba(255, 107, 107, 0.3)); 
  }
  50% { 
    filter: drop-shadow(0 0 30px rgba(78, 205, 196, 0.5)) drop-shadow(0 0 50px rgba(78, 205, 196, 0.3)); 
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-glow-text {
  animation: glowText 3s ease-in-out infinite;
}

.animate-fade-in-up {
  opacity: 0;
  animation: fadeInUp 0.6s ease-out forwards;
}

.animate-fade-in-up-delayed {
  opacity: 0;
  animation: fadeInUp 0.6s ease-out 0.3s forwards;
}

.animate-fade-in-up-slow {
  opacity: 0;
  animation: fadeInUp 0.6s ease-out 0.6s forwards;
}

.contact-card {
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.contact-form-container {
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.submit-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.submit-btn:hover::before {
  left: 100%;
}

/* Success Animation */
.success-enter-active {
  transition: all 0.3s ease-out;
}

.success-leave-active {
  transition: all 0.3s ease-in;
}

.success-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}

.success-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* Form Styles */
input:focus, select:focus, textarea:focus {
  box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.1);
}

/* Custom Scrollbar for textarea */
textarea::-webkit-scrollbar {
  width: 8px;
}

textarea::-webkit-scrollbar-track {
  background: #374151;
  border-radius: 4px;
}

textarea::-webkit-scrollbar-thumb {
  background: linear-gradient(45deg, #ec4899, #06b6d4);
  border-radius: 4px;
}

.social-btn {
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
</style>