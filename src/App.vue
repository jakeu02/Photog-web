<template>
  <div>
    <Preloader />
    <Navbar />
    <Hero />
    <GallerySection id="advertorial" title="Portrait Photography" :images="advertorialImages" />
    <GallerySection id="fashion" title="Streets Photography" :images="fashionImages" />
    <GallerySection id="bw" title="Black & White Photography" :images="bwImages" />
    <About />
    <Contact />
    <Footer />
    <BackToTop />
  </div>
</template>

<script>
import Preloader from './components/Preloader.vue'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import GallerySection from './components/GallerySection.vue'
import About from './components/About.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
import BackToTop from './components/BackToTop.vue'

import port1 from './assets/images/portrait_1.jpg'
import port2 from './assets/images/portrait_2.jpg'
import port3 from './assets/images/portrait_3.jpg'
import port4 from './assets/images/portrait_4.jpg'

import street1 from './assets/images/str_1.jpg'
import street2 from './assets/images/str_2.jpeg'
import street3 from './assets/images/str_3.jpeg'
import street4 from './assets/images/str_4.jpeg'

import image1 from './assets/images/adv2.jpg'
import image2 from './assets/images/adv5.jpeg' 
import image3 from './assets/images/adv3.jpg'
import image4 from './assets/images/adv4.jpg'

export default {
  components: { Preloader, Navbar, Hero, GallerySection, About, Contact, Footer, BackToTop },
  data() {
    return {
      advertorialImages: [port1,port2,port4,port3,],
      fashionImages: [street1,street2,street3,street4,],
      bwImages: [image1,image2,image3,image4,],
    };
  }
}
</script>
