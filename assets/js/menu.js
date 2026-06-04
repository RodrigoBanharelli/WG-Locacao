/* ============================================================
   MENU.JS — Controle do header, menu mobile e botão WA flutuante
   WG Locação de Máquinas e Equipamentos
   ============================================================ */

/* Atualiza o ano de copyright no footer automaticamente */
document.getElementById('year').textContent = new Date().getFullYear();


/* ── MENU HAMBURGER (MOBILE) ─────────────────────────────────
   Ao clicar no ícone de três traços, abre/fecha o menu mobile.
   Os traços viram um X via CSS quando a classe .open é adicionada.
   ─────────────────────────────────────────────────────────── */
var ham        = document.getElementById('ham');
var menuMobile = document.getElementById('mobile-menu');

/* Alterna a classe .open no hambúrguer e no menu */
ham.addEventListener('click', function () {
  ham.classList.toggle('open');
  menuMobile.classList.toggle('open');
});

/* Fecha o menu ao clicar em qualquer link dentro dele */
menuMobile.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    ham.classList.remove('open');
    menuMobile.classList.remove('open');
  });
});


/* ── HEADER COM SOMBRA AO ROLAR ─────────────────────────────
   Adiciona a classe .scrolled ao header quando a página é rolada
   mais de 20px — isso ativa a sombra definida no CSS.
   ─────────────────────────────────────────────────────────── */

/* ── BOTÃO WHATSAPP FLUTUANTE ────────────────────────────────
   O botão fica invisível no topo da página e aparece após
   300px de scroll, usando a classe .show definida no CSS.
   ─────────────────────────────────────────────────────────── */
window.addEventListener('scroll', function () {

  /* Adiciona sombra ao header após 20px de scroll */
  document.getElementById('header')
    .classList.toggle('scrolled', window.scrollY > 20);

  /* Exibe o botão flutuante do WhatsApp após 300px de scroll */
  document.getElementById('wa-float')
    .classList.toggle('show', window.scrollY > 300);

}, { passive: true }); /* passive: não bloqueia a rolagem */
