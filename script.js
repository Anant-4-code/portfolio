// Typewriter effect for hero section
const typewriterTexts = [
  'Full Stack Developer',
  'Android App Builder',
  'AI Enthusiast',
  'Tech Explorer',
  'Problem Solver'
];
let typeIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterElement = document.getElementById('typewriter-text');
function typeWriter() {
  if (!typewriterElement) return;
  const current = typewriterTexts[typeIndex];
  if (isDeleting) {
    typewriterElement.textContent = current.substring(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      typeIndex = (typeIndex + 1) % typewriterTexts.length;
      setTimeout(typeWriter, 600);
    } else {
      setTimeout(typeWriter, 40);
    }
  } else {
    typewriterElement.textContent = current.substring(0, charIndex++);
    if (charIndex > current.length) {
      isDeleting = true;
      setTimeout(typeWriter, 1200);
    } else {
      setTimeout(typeWriter, 80);
    }
  }
}
window.addEventListener('DOMContentLoaded', typeWriter);

// Dark/Light mode toggle
const themeToggle = document.getElementById('theme-toggle');
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  themeToggle.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  setTheme(current === 'light' ? 'dark' : 'light');
}
themeToggle && themeToggle.addEventListener('click', toggleTheme);
// Set theme on load
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  setTheme(savedTheme);
});

// Placeholder: Scroll animations (Intersection Observer)
// Placeholder: Contact form handling (EmailJS/Formspree)

