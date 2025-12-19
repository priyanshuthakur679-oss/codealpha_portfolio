// JavaScript code for animated portfolio

// Typing effect for hero
const heroText = document.querySelector('.hero-content h1');
const text = "Hello, I'm Priyanshu";
let index = 0;

function typeWriter() {
  if (index < text.length) {
    heroText.innerHTML = text.substring(0, index + 1) + '<span class="cursor">|</span>';
    index++;
    setTimeout(typeWriter, 100);
  } else {
    document.querySelector('.cursor').style.animation = 'blink 1s infinite';
  }
}

// Particle background
function createParticles() {
  const particleContainer = document.createElement('div');
  particleContainer.className = 'particles';
  document.body.appendChild(particleContainer);
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 10 + 's';
    particleContainer.appendChild(particle);
  }
}

// Scroll animations
function handleScroll() {
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8) {
      section.classList.add('visible');
    }
  });
}

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// Form submission
 const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('.btn');
  btn.textContent = 'Sending...';
  setTimeout(() => {
    btn.textContent = 'Sent!';
    setTimeout(() => {
      btn.textContent = 'Send Message';
    }, 2000);
  }, 1000);
});
// Initialize
document.addEventListener('DOMContentLoaded', () => {
  typeWriter();
  createParticles();
  window.addEventListener('scroll', handleScroll);
});
