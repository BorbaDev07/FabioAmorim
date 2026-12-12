// Preencha apenas aqui. WhatsApp: 55 + DDD + número, só dígitos.
const CONFIG = { whatsapp: '', instagram: '' };

const aviso = document.querySelector('.aviso');
document.querySelectorAll('[data-wa]').forEach(botao => {
  if (CONFIG.whatsapp) {
    botao.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(botao.dataset.wa)}`;
    botao.target = '_blank';
    botao.rel = 'noopener';
  } else {
    botao.addEventListener('click', e => {
      e.preventDefault();
      aviso.textContent = 'O número de WhatsApp ainda não foi configurado.';
      setTimeout(() => (aviso.textContent = ''), 3500);
    });
  }
});

if (CONFIG.instagram) {
  const insta = document.querySelector('#insta');
  insta.href = CONFIG.instagram;
  insta.hidden = false;
}

const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('#menu');
function abrirMenu(abrir) {
  menu.classList.toggle('aberto', abrir);
  menuBtn.setAttribute('aria-expanded', abrir);
  menuBtn.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
}
menuBtn.addEventListener('click', () => abrirMenu(!menu.classList.contains('aberto')));
menu.addEventListener('click', e => e.target.closest('a') && abrirMenu(false));
addEventListener('keydown', e => e.key === 'Escape' && abrirMenu(false));

// Se a foto ainda não existe, mostra o monograma no lugar
document.querySelectorAll('.foto img').forEach(img => {
  const falhou = () => { img.parentElement.classList.add('vazia'); img.hidden = true; };
  img.addEventListener('error', falhou);
  if (img.complete && !img.naturalWidth) falhou();
});

const observador = new IntersectionObserver(itens => itens.forEach(item => {
  if (!item.isIntersecting) return;
  item.target.classList.add('visivel');
  observador.unobserve(item.target);
}), { threshold: 0.1 });
document.querySelectorAll('.revela').forEach(el => observador.observe(el));
