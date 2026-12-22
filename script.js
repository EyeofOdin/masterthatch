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
