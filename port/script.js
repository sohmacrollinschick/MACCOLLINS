// Dark Mode Toggle
const toggleBtn = document.getElementById('dark-toggle');
const body = document.body;
const nav = document.querySelector('nav');

toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark');
  nav.classList.toggle('dark');
  toggleBtn.textContent = body.classList.contains('dark') ? 'Light Mode' : 'Dark Mode';
});
