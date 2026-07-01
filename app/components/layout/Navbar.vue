<template>
   <header class="tj-header-area header-absolute">
      <div class="container">
         <div class="row">
            <div class="col-12 d-flex flex-wrap align-items-center">
               <div class="logo-box">
                  <a href="/">
                     <img src="/images/logo/logo.png" alt="Jaafar Akhrif" />
                  </a>
               </div>

               <div class="header-info-list d-none d-md-inline-block">
                  <ul class="ul-reset">
                     <li><a href="mailto:contact@jaafarakhrif.com">contact@jaafarakhrif.com</a></li>
                  </ul>
               </div>

               <div class="header-menu" :class="{ opened: menuOpen }">
                  <nav>
                     <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="#services-section">Services</a></li>
                        <li><a href="#works-section">Works</a></li>
                        <li><a href="#resume-section">Resume</a></li>
                        <li><a href="#skills-section">Skills</a></li>
                        <li><a href="#testimonials-section">Testimonials</a></li>
                        <li><a href="#contact-section">Contact</a></li>
                     </ul>
                  </nav>
               </div>

               <div class="header-button">
                  <a href="#contact-section" class="btn tj-btn-primary">Hire me!</a>
               </div>

               <div class="menu-bar d-lg-none" :class="{ 'menu-bar-toggeled': menuOpen }">
                  <button @click="toggleMenu" aria-label="Toggle navigation">
                     <span></span>
                     <span></span>
                     <span></span>
                     <span></span>
                  </button>
               </div>
            </div>
         </div>
      </div>
   </header>

   <!-- Sticky header (hidden off-screen; slides in on scroll) -->
   <header
      class="tj-header-area header-2"
      :class="{ sticky: isSticky, 'sticky-out': isStickyOut }"
   >
      <div class="container">
         <div class="row">
            <div class="col-12 d-flex flex-wrap align-items-center">
               <div class="logo-box">
                  <a href="/">
                     <img src="/images/logo/logo.png" alt="Jaafar Akhrif" />
                  </a>
               </div>

               <div class="header-info-list d-none d-md-inline-block">
                  <ul class="ul-reset">
                     <li><a href="mailto:contact@jaafarakhrif.com">contact@jaafarakhrif.com</a></li>
                  </ul>
               </div>

               <div class="header-menu" :class="{ opened: menuOpen }">
                  <nav>
                     <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="#services-section">Services</a></li>
                        <li><a href="#works-section">Works</a></li>
                        <li><a href="#resume-section">Resume</a></li>
                        <li><a href="#skills-section">Skills</a></li>
                        <li><a href="#testimonials-section">Testimonials</a></li>
                        <li><a href="#contact-section">Contact</a></li>
                     </ul>
                  </nav>
               </div>

               <div class="header-button">
                  <a href="#contact-section" class="btn tj-btn-primary">Hire me!</a>
               </div>

               <div class="menu-bar d-lg-none" :class="{ 'menu-bar-toggeled': menuOpen }">
                  <button @click="toggleMenu" aria-label="Toggle navigation">
                     <span></span>
                     <span></span>
                     <span></span>
                     <span></span>
                  </button>
               </div>
            </div>
         </div>
      </div>
   </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// ── Mobile menu ──────────────────────────────────────────────
const menuOpen = ref(false)

function toggleMenu() {
   menuOpen.value = !menuOpen.value
}

// ── Sticky header ────────────────────────────────────────────
// Matches old portfolio behaviour: bounceInDown on scroll past
// threshold, bounceInUp when returning to top.
const STICKY_THRESHOLD = 100 // px

const isSticky = ref(false)
const isStickyOut = ref(false)
let hasBeenSticky = false

function handleScroll() {
   const scrollY = window.scrollY

   if (scrollY > STICKY_THRESHOLD) {
      isSticky.value = true
      isStickyOut.value = false
      hasBeenSticky = true
   } else {
      if (hasBeenSticky) {
         isSticky.value = false
         isStickyOut.value = true
         hasBeenSticky = false
      }
   }
}

onMounted(() => {
   window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
   window.removeEventListener('scroll', handleScroll)
})
</script>