// WhatsApp number that receives quote requests (country code, no + or leading 0)
const WHATSAPP = '27761895688';

const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });

// Service links pre-select the matching option in the form
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('service').value = link.dataset.service;
  });
});

document.getElementById('quoteForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const message = [
    'Hello Master Thatch, I would like a quote.',
    'Name: ' + data.get('name'),
    'Area: ' + data.get('area'),
    'Service: ' + data.get('service'),
    'Details: ' + (data.get('details') || '-')
  ].join('\n');
  location.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(message);
});

document.getElementById('year').textContent = new Date().getFullYear();

// Gallery filters
const shots = [...document.querySelectorAll('.shot')];
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(b => b.setAttribute('aria-pressed', b === button));
    const wanted = button.dataset.filter;
    shots.forEach(s => s.hidden = wanted !== 'all' && s.dataset.cat !== wanted);
  });
});

// Full-size photo viewer
const viewer = document.getElementById('viewer');
let current = 0;
let visible = [];

function showPhoto(index) {
  current = (index + visible.length) % visible.length;
  const img = visible[current].querySelector('img');
  viewer.querySelector('img').src = img.src;
  viewer.querySelector('img').alt = img.alt;
  viewer.querySelector('p').textContent = img.alt;
}
shots.forEach(shot => {
  shot.addEventListener('click', () => {
    visible = shots.filter(s => !s.hidden);
    showPhoto(visible.indexOf(shot));
    viewer.showModal();
  });
});
viewer.addEventListener('click', e => {
  if (e.target === viewer || e.target.hasAttribute('data-close')) viewer.close();
  else if (e.target.dataset.step) showPhoto(current + Number(e.target.dataset.step));
});
viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') showPhoto(current - 1);
  if (e.key === 'ArrowRight') showPhoto(current + 1);
});
