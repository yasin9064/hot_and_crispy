'use client';

import { useEffect } from 'react';

export default function ClientScripts() {
  useEffect(() => {
    // Mobile Menu Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
      const toggleMenu = () => {
        navMenu.classList.toggle('active');
      };
      navToggle.addEventListener('click', toggleMenu);
    }

    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu?.classList.remove('active');
      });
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      const handleClick = function (this: HTMLAnchorElement, e: Event) {
        const href = this.getAttribute('href');
        if (href && href !== '#') {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }
      };
      anchor.addEventListener('click', handleClick);
    });

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealOnScroll = () => {
      revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
          element.classList.add('revealed');
        }
      });
    };

    // Initial check
    revealOnScroll();

    // Listen to scroll events
    window.addEventListener('scroll', revealOnScroll);

    // Active Navigation State
    const sections = document.querySelectorAll('section[id]');
    
    const setActiveNav = () => {
      const scrollY = window.pageYOffset;
      
      sections.forEach(section => {
        const htmlSection = section as HTMLElement;
        const sectionHeight = htmlSection.offsetHeight;
        const sectionTop = htmlSection.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            }
          });
        }
      });
    };

    window.addEventListener('scroll', setActiveNav);

    // Header scroll effect
    const header = document.querySelector('.header');
    const handleHeaderScroll = () => {
      if (window.scrollY > 50) {
        header?.classList.add('scrolled');
      } else {
        header?.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleHeaderScroll);

    // Cleanup
    return () => {
      window.removeEventListener('scroll', revealOnScroll);
      window.removeEventListener('scroll', setActiveNav);
      window.removeEventListener('scroll', handleHeaderScroll);
    };
  }, []);

  return null;
}
