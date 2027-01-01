const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('enquiry-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name') || '').trim();
  const service = String(form.get('service') || '').trim();
  const message = String(form.get('message') || '').trim();
  const body = [
    `Hello, my name is ${name}.`,
    `I am enquiring about: ${service}.`,
    message ? `Details: ${message}` : '',
    'Please share more information. Thank you.'
  ].filter(Boolean).join('\n');
  window.open(`https://wa.me/${window.BUSINESS_WHATSAPP}?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer');
});
