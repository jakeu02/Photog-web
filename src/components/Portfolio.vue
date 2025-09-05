<template>
  <section id="portfolio" class="py-20 bg-gray-50">
    <div class="container mx-auto px-6 max-w-7xl">
      <h2 class="text-4xl font-bold text-center mb-12 text-gray-900">Portfolio</h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        <div
          v-for="(item, index) in portfolioItems"
          :key="index"
          class="bg-white rounded shadow overflow-hidden hover:shadow-xl transition"
        >
          <img :src="item.image" :alt="item.title" class="w-full h-64 object-cover" />
          <div class="p-4">
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ item.title }}</h3>
            <p class="text-gray-600">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const portfolioItems = [
  {
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80',
    title: 'Nature Photography',
    description: 'Stunning landscapes and wildlife shots.',
  },
  {
    image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80',
    title: 'Portraits',
    description: 'Capturing emotions and expressions.',
  },
  {
    image: 'https://images.unsplash.com/photo-1468071174046-657d9d351a40?auto=format&fit=crop&w=800&q=80',
    title: 'Urban Scenes',
    description: 'The beauty of city life and architecture.',
  },
  {
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80',
    title: 'Weddings',
    description: 'Memorable moments from special days.',
  },
  {
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80',
    title: 'Events',
    description: 'Dynamic captures from live events.',
  },
  {
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80',
    title: 'Black & White',
    description: 'Timeless monochrome photography.',
  },
];
</script>
