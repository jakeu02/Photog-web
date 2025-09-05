<template>
  <section id="about" class="py-20 relative overflow-hidden">
    <!-- Animated Background -->
    <div class="absolute inset-0 bg-slate-900"></div>
    
    <!-- Floating Elements -->
    <div class="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-pink-500/10 to-cyan-500/10 rounded-full blur-2xl animate-float"></div>
    <div class="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-br from-purple-500/10 to-yellow-500/10 rounded-full blur-3xl animate-float-delayed"></div>
    
    <!-- Grid Pattern -->
    <div class="absolute inset-0 grid-pattern opacity-5"></div>
    
    <div class="relative z-10 max-w-6xl mx-auto px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="retro-title text-5xl md:text-6xl font-black uppercase tracking-wider mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 animate-glow-text">
          About Me
        </h2>
        <div class="w-24 h-1 bg-gradient-to-r from-pink-500 to-cyan-500 mx-auto mb-6 rounded-full"></div>
      </div>

      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <!-- Profile Image Section -->
        <div class="text-center lg:text-left">
          <div class="relative inline-block mb-8">
            <!-- Main Image -->
            <div class="relative w-80 h-80 mx-auto lg:mx-0">
              <img 
                src="../assets/images/about.jpg" 
                alt="About Me" 
                class="w-full h-full rounded-full object-cover shadow-2xl relative z-10 transform transition-transform duration-500 hover:scale-105"
              >
              
              <!-- Animated Border -->
              <div class="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 animate-spin-slow" style="padding: 4px;">
                <div class="w-full h-full bg-gray-900 rounded-full"></div>
              </div>
              
              <!-- Glow Effect -->
              <div class="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500/30 to-cyan-500/30 blur-xl animate-pulse"></div>
            </div>
            
            <!-- Floating Stats -->
            <div class="absolute -top-4 -right-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg transform rotate-12 animate-float">
              5+ Years
            </div>
            <div class="absolute -bottom-4 -left-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg transform -rotate-12 animate-float-delayed">
              500+ Projects
            </div>
          </div>
          
          <!-- Social Proof -->
          <div class="flex justify-center lg:justify-start space-x-6 mb-8">
            <div class="text-center">
              <div class="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 animate-count">1000+</div>
              <div class="text-sm text-gray-400 uppercase tracking-wider">Happy Clients</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 animate-count">50+</div>
              <div class="text-sm text-gray-400 uppercase tracking-wider">Awards</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 animate-count">10+</div>
              <div class="text-sm text-gray-400 uppercase tracking-wider">Countries</div>
            </div>
          </div>
        </div>

        <!-- Content Section -->
        <div class="space-y-8">
          <!-- Quote -->
          <div class="relative">
            <div class="text-6xl text-pink-500/20 font-serif absolute -top-4 -left-4">"</div>
            <blockquote class="text-2xl md:text-3xl font-light italic text-gray-300 leading-relaxed pl-8 animate-fade-in-up">
              Capturing moments that tell stories, creating art that speaks to the soul.
            </blockquote>
          </div>
          
          <!-- Bio Text -->
          <div class="space-y-6 text-gray-300 leading-relaxed animate-fade-in-up-delayed">
            <p class="text-lg">
              Welcome to my photography universe! I'm <span class="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 font-semibold">Renz Paragas,
              </span>a passionate photographer who believes that every frame tells a unique story. With over 1 year of experience in the industry, 
              I specialize in capturing the extraordinary in the ordinary.
            </p>
            
            <p class="text-lg">
              My journey began with a simple curiosity about light and shadow, which evolved into a deep passion for visual storytelling. 
              From intimate portraits that reveal the essence of my subjects to breathtaking landscapes that showcase nature's majesty, 
              I strive to create images that evoke emotion and inspire wonder.
            </p>
            
            <p class="text-lg">
              When I'm not behind the camera, you'll find me exploring new techniques, collaborating with creative minds, 
              or simply observing the world around me for that perfect shot. Each project is an opportunity to push boundaries 
              and create something truly memorable.
            </p>
          </div>
          
          <!-- Skills/Specialties -->
          <div class="grid grid-cols-2 gap-4 mt-8 animate-fade-in-up-slow">
            <div v-for="(skill, index) in skills" :key="index" 
                 class="skill-card bg-gradient-to-r from-gray-800 to-gray-900 p-4 rounded-xl border border-gray-700 hover:border-pink-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-pink-500/25">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <i :class="skill.icon" class="text-white text-sm"></i>
                </div>
                <div>
                  <h4 class="font-semibold text-white">{{ skill.name }}</h4>
                  <div class="w-full bg-gray-700 rounded-full h-2 mt-1">
                    <div class="bg-gradient-to-r from-pink-500 to-cyan-500 h-2 rounded-full transition-all duration-1000" 
                         :style="{ width: skill.level + '%' }"
                         :class="{ 'animate-skill-bar': isVisible }"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- CTA Button -->
          <div class="pt-8 animate-fade-in-up-slowest">
            <button class="cta-button group relative px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white font-bold uppercase tracking-wider rounded-full hover:shadow-2xl hover:shadow-pink-500/25 transition-all duration-300 transform hover:scale-105 overflow-hidden">
              <span class="relative z-10">Let's Create Together</span>
              <div class="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'About',
  data() {
    return {
      isVisible: false,
      skills: [
        { name: 'Portrait Photography', level: 95, icon: 'fas fa-user' },
        { name: 'Landscape Photography', level: 88, icon: 'fas fa-mountain' },
        { name: 'Photo Editing', level: 90, icon: 'fas fa-palette' },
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
    
    // Observe for animations
    this.observeElements();
  },
  methods: {
    observeElements() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            if (entry.target.classList.contains('skill-card')) {
              this.isVisible = true;
            }
          }
        });
      }, { threshold: 0.1 });
      
      const elements = document.querySelectorAll('.animate-fade-in-up, .animate-fade-in-up-delayed, .animate-fade-in-up-slow, .animate-fade-in-up-slowest, .skill-card');
      elements.forEach(el => observer.observe(el));
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Space+Mono:wght@400;700&display=swap');

.retro-title {
  font-family: 'Orbitron', monospace;
}

.grid-pattern {
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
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

@keyframes spinSlow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes countUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes skillBar {
  from { width: 0%; }
  to { width: var(--skill-width); }
}

.animate-float {
  animation: float 4s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float 4s ease-in-out infinite 2s;
}

.animate-glow-text {
  animation: glowText 3s ease-in-out infinite;
}

.animate-spin-slow {
  animation: spinSlow 20s linear infinite;
}

.animate-count {
  animation: countUp 0.6s ease-out 0.5s both;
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

.animate-fade-in-up-slowest {
  opacity: 0;
  animation: fadeInUp 0.6s ease-out 0.9s forwards;
}

.animate-skill-bar {
  animation: skillBar 1.5s ease-out 0.5s forwards;
}

.skill-card {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.3s ease;
}

.skill-card.animate-fade-in-up {
  opacity: 1;
  transform: translateY(0);
}

.cta-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.cta-button:hover::before {
  left: 100%;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .retro-title {
    font-size: 3rem;
  }
  
  .grid-cols-2 {
    grid-template-columns: 1fr;
  }
}
</style>