const WA = '573002764539'; // WhatsApp de Sandra (Google, FB e IG)

// Tocar un tratamiento lo preselecciona en el formulario
const sel = document.getElementById('t');
document.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => {
  sel.value = b.dataset.t;
  document.getElementById('cita').scrollIntoView();
  setTimeout(() => sel.focus({ preventScroll: true }), 500);
}));

// Fecha: desde hoy; domingo cerrado
const day = document.getElementById('d');
const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
day.min = iso(new Date());

const err = document.getElementById('err');
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const name = f.get('n').trim();
  const date = f.get('d');
  if (!name || !date) { err.textContent = 'Escribe tu nombre y elige un día.'; return; }
  const dt = new Date(date + 'T12:00');
  if (dt.getDay() === 0) { err.textContent = 'Los domingos está cerrado. Elige otro día.'; return; }
  err.textContent = '';
  const nice = dt.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' });
  const msg = `Hola Sandra, soy ${name}. Quiero agendar: ${f.get('t')}. ¿Tienes espacio el ${nice} en la ${f.get('f').toLowerCase()}? (Lo vi en tu página web)`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});

// Cabecera sólida al bajar, botón flotante y aparición suave
const hdr = document.getElementById('top'), fl = document.querySelector('.float'), book = document.getElementById('cita');
let bookVisible = false;
const onScroll = () => {
  hdr.classList.toggle('scrolled', scrollY > 40);
  fl.classList.toggle('show', scrollY > innerHeight * 0.9 && !bookVisible);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();
new IntersectionObserver(([en]) => { bookVisible = en.isIntersecting; onScroll(); }).observe(book);

const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
}), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
