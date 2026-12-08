document.documentElement.classList.add('js');

const button = document.querySelector('.menu-btn');
const nav = document.querySelector('#nav');
const links = [...nav.querySelectorAll('a')];

function setMenu(open) {
  nav.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
}
button.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
links.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Underline the nav link for the section being read
const sections = [...document.querySelectorAll('main section')];
function highlight() {
  let current = sections[0];
  sections.forEach(s => { if (s.getBoundingClientRect().top <= 140) current = s; });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = sections.at(-1);
  links.forEach(a => a.classList.toggle('active', a.hash === '#' + current.id));
}
window.addEventListener('scroll', highlight, { passive: true });
highlight();

// Show initials if photo.jpg has not been added yet
const photo = document.querySelector('.portrait img');
const hidePhoto = () => photo.remove();
if (photo.complete && !photo.naturalWidth) hidePhoto();
else photo.addEventListener('error', hidePhoto);

document.querySelector('#year').textContent = new Date().getFullYear();
