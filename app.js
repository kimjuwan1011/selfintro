/**
 * 자기소개서 웹앱 - Interactive Features
 */

(function() {
  'use strict';

  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');
  const nav = document.querySelector('.nav');
  const sections = document.querySelectorAll('.section');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const hero = document.querySelector('.hero');
  const cards = document.querySelectorAll('.card');

  // Mobile Navigation Toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('active');
      navToggle.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // Smooth scroll for anchor links (skip external links)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offsetTop = target.offsetTop - (nav ? nav.offsetHeight : 70);
        window.scrollTo({
          top: Math.max(0, offsetTop),
          behavior: 'smooth'
        });
      }
    });
  });

  // Intersection Observer - section visibility (fade-in on scroll)
  const observerOptions = {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  // Nav background & shadow on scroll
  if (nav) {
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 60) {
        nav.style.background = 'rgba(255, 255, 255, 0.95)';
        nav.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.06)';
      } else {
        nav.style.background = 'rgba(255, 255, 255, 0.85)';
        nav.style.boxShadow = 'none';
      }
    });
  }

  // Active nav link based on scroll position
  function updateActiveNav() {
    let current = '';
    const navHeight = nav ? nav.offsetHeight : 70;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - navHeight - 80;
      const sectionHeight = section.offsetHeight;
      if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navAnchors.forEach(anchor => {
      anchor.classList.remove('active');
      const href = anchor.getAttribute('href');
      if (href === `#${current}`) {
        anchor.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav();

  // Hero parallax & fade on scroll
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * 0.25;
      hero.style.transform = `translateY(${rate}px)`;
      hero.style.opacity = Math.max(0.3, 1 - scrolled / 600);
    });
  }

  // Card hover - subtle scale (CSS handles most of it, this adds polish)
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transition = 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease, border-color 0.35s ease';
    });
  });

  // Tag / skill items - optional micro-interaction
  document.querySelectorAll('.tag, .skill-item').forEach(el => {
    el.addEventListener('mouseenter', function() {
      this.style.transition = 'transform 0.2s ease, background 0.2s ease';
    });
  });

  console.log('✨ Self-Intro App Loaded');
})();
