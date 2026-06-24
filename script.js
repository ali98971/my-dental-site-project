/**
 * ===================================================================
 * ELITE DENTAL CARE — Interactive Behaviors
 * Refactored for modularity, maintainability, and performance
 * ===================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initializeStickyHeader();
  initializeMobileMenu();
  initializeScrollReveal();
  initializeLightbox();
  initializeTestimonialSlider();
  initializeSmoothScroll();
  initializeNavHighlighting();
});

/**
 * Sticky Header with glassmorphism effect on scroll
 */
function initializeStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const SCROLL_THRESHOLD = 40;

  const updateHeader = () => {
    header.classList.toggle('scrolled', window.scrollY > SCROLL_THRESHOLD);
  };

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
}

/**
 * Mobile menu toggle functionality
 */
function initializeMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('#nav-links a');

  if (!menuToggle || !mainNav) return;

  const toggleMenu = () => {
    menuToggle.classList.toggle('active');
    mainNav.classList.toggle('mobile-open');
  };

  const closeMenu = () => {
    menuToggle.classList.remove('active');
    mainNav.classList.remove('mobile-open');
  };

  menuToggle.addEventListener('click', toggleMenu);
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
}

/**
 * Scroll-driven reveal animations using IntersectionObserver
 */
function initializeScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const REVEAL_THRESHOLD = 0.12;
  const REVEAL_ROOT_MARGIN = '0px 0px -60px 0px';

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: REVEAL_THRESHOLD, rootMargin: REVEAL_ROOT_MARGIN }
    );

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('visible'));
  }
}

/**
 * Gallery lightbox functionality
 */
function initializeLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');

  if (!lightbox || !lightboxImg) return;

  const masonryItems = document.querySelectorAll('.masonry-item');
  masonryItems.forEach(item => {
    item.addEventListener('click', () => openLightbox(item, {
      lightboxImg, lightboxTitle, lightboxDesc, lightbox
    }));
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}

/**
 * Opens the lightbox with content from a gallery item
 */
function openLightbox(item, elements) {
  const { lightboxImg, lightboxTitle, lightboxDesc, lightbox } = elements;
  const img = item.querySelector('img');
  const title = item.dataset.title || '';
  const desc = item.dataset.desc || '';

  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxTitle.textContent = title;
  lightboxDesc.textContent = desc;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

/**
 * Testimonials slider with autoplay and touch support
 */
function initializeTestimonialSlider() {
  const sliderTrack = document.getElementById('slider-track');
  if (!sliderTrack) return;

  const slides = sliderTrack.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  const sliderViewport = document.getElementById('slider-viewport');

  if (!slides.length) return;

  const state = {
    currentSlide: 0,
    totalSlides: slides.length,
    autoplayTimer: null
  };

  const goToSlide = (index) => {
    state.currentSlide = ((index % state.totalSlides) + state.totalSlides) % state.totalSlides;
    sliderTrack.style.transform = `translateX(-${state.currentSlide * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === state.currentSlide));
  };

  const resetAutoplay = () => {
    clearInterval(state.autoplayTimer);
    state.autoplayTimer = setInterval(() => goToSlide(state.currentSlide + 1), 5000);
  };

  prevBtn?.addEventListener('click', () => {
    goToSlide(state.currentSlide - 1);
    resetAutoplay();
  });

  nextBtn?.addEventListener('click', () => {
    goToSlide(state.currentSlide + 1);
    resetAutoplay();
  });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.index, 10));
      resetAutoplay();
    });
  });

  // Touch/swipe support
  let touchStartX = 0;
  const TOUCH_THRESHOLD = 50;

  sliderViewport?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  sliderViewport?.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > TOUCH_THRESHOLD) {
      goToSlide(state.currentSlide + (diff > 0 ? 1 : -1));
      resetAutoplay();
    }
  }, { passive: true });

  // Start autoplay
  resetAutoplay();
}

/**
 * Smooth scroll for anchor links
 */
function initializeSmoothScroll() {
  const HEADER_OFFSET = 80;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const offsetPosition = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    });
  });
}

/**
 * Active navigation link highlighting based on scroll position
 */
function initializeNavHighlighting() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#nav-links a');
  const SCROLL_OFFSET = 120;

  if (!sections.length || !navLinks.length) return;

  const highlightNav = () => {
    const scrollPos = window.scrollY + SCROLL_OFFSET;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = '#D4AF37';
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav();
}
