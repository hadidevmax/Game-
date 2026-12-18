const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const menuPanel = document.getElementById('menuPanel');

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  document.querySelector('meta[name="theme-color"]').setAttribute('content', body.classList.contains('dark') ? '#252221' : '#ffffff');
});

function closeMenu() {
  menuPanel.classList.remove('open');
  menuPanel.setAttribute('aria-hidden', 'true');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
}
menuToggle.addEventListener('click', () => {
  const isOpen = menuPanel.classList.toggle('open');
  menuPanel.setAttribute('aria-hidden', String(!isOpen));
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});
menuPanel.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
