<template>
  <section
    id="hero"
    class="relative h-screen flex items-center justify-center text-center overflow-hidden"
  >
    <!-- Animated Background -->
    <div class="absolute inset-0 synthwave-bg opacity-90"></div>
    <div class="absolute inset-0 grid-pattern opacity-30"></div>
    
    <!-- Floating Elements -->
    <div class="absolute top-20 left-10 w-4 h-4 bg-pink-400 rounded-full animate-float opacity-60"></div>
    <div class="absolute top-40 right-20 w-6 h-6 bg-cyan-400 rounded-full animate-float-delayed opacity-60"></div>
    <div class="absolute bottom-32 left-1/4 w-8 h-8 bg-purple-400 rounded-full animate-float-slow opacity-60"></div>
    <div class="absolute bottom-20 right-1/3 w-3 h-3 bg-yellow-400 rounded-full animate-bounce opacity-60"></div>

    <!-- Main Content -->
    <div class="relative z-10 max-w-8xl text-white px-4">
      <div class="animate-slide-up-delayed">
        <h1 class="retro-title text-6xl md:text-8xl font-black uppercase tracking-widest mb-8 animate-glow">
          R.J Photography
        </h1>
        
        <div class="retro-subtitle text-xl md:text-3xl font-light mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-cyan-300 animate-fade-in-up">
          <span class="typing-animation">Creative Photography Portfolio</span>
        </div>
        
        <div class="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12 animate-fade-in-up-slow">
          <button
            @click="scrollToSection('portfolio')"
            class="retro-button group relative px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white font-bold uppercase tracking-wider rounded-full hover:shadow-2xl hover:shadow-pink-500/25 transition-all duration-300 transform hover:scale-105"
          >
            <span class="relative z-10">Explore Work</span>
            <div class="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          
          <button
            @click="scrollToSection('contact')"
            class="neon-border-button px-8 py-4 border-2 border-cyan-400 text-cyan-400 font-bold uppercase tracking-wider rounded-full hover:bg-cyan-400 hover:text-gray-900 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/50"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <div class="w-6 h-10 border-2 border-white rounded-full flex justify-center">
        <div class="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Hero",
  methods: {
    scrollToSection(sectionId) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Space+Mono:wght@400;700&display=swap');

.retro-title {
  font-family: 'Orbitron', monospace;
  text-shadow: 0 0 20px #ff6b6b, 0 0 40px #ff6b6b, 0 0 60px #ff6b6b;
}

.retro-subtitle {
  font-family: 'Space Mono', monospace;
}

.synthwave-bg {
  background: linear-gradient(135deg, #ff6b6b 0%, #012145 25%, #0f345f 50%, #0f3867 75%, #1c1403 100%);
  background-size: 400% 400%;
  animation: gradientShift 8s ease infinite;
}

.grid-pattern {
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 50px 50px;
}

@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes glow {
  0%, 100% { text-shadow: 0 0 20px #ff6b6b, 0 0 30px #ff6b6b, 0 0 40px #ff6b6b; }
  50% { text-shadow: 0 0 30px #121027, 0 0 40px #4ecdc4, 0 0 50px #4ecdc4; }
}

@keyframes slideUpDelayed {
  from { opacity: 0; transform: translateY(100px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(50px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float 3s ease-in-out infinite 1s;
}

.animate-float-slow {
  animation: float 4s ease-in-out infinite;
}

.animate-glow {
  animation: glow 2s ease-in-out infinite;
}

.animate-slide-up-delayed {
  animation: slideUpDelayed 0.8s ease-out 0.5s both;
}

.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out 1s both;
}

.animate-fade-in-up-slow {
  animation: fadeInUp 0.8s ease-out 1.5s both;
}

.typing-animation {
  overflow: hidden;
  border-right: 2px solid;
  white-space: nowrap;
  animation: typing 3s steps(30) 2s both, blink 1s infinite 5s;
}

@keyframes typing {
  from { width: 0; }
  to { width: 100%; }
}

@keyframes blink {
  50% { border-color: transparent; }
}
</style>