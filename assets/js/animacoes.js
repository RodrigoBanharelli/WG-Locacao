/* ============================================================
   ANIMACOES.JS — Animações de entrada ao rolar e contadores
   - Scroll Reveal: elementos surgem ao entrar na tela
   - Contadores: números sobem de 0 até o valor final
   WG Locação de Máquinas e Equipamentos
   ============================================================ */


/* ── SCROLL REVEAL ───────────────────────────────────────────
   Usa IntersectionObserver para detectar quando um elemento
   entra na área visível da tela e adiciona a classe .visible,
   que aciona a transição CSS definida em base.css.
   ─────────────────────────────────────────────────────────── */

/* Cria o observador com limiar de 12% de visibilidade */
var observer = new IntersectionObserver(function (entradas) {

  entradas.forEach(function (entrada) {

    /* Ignora elementos que ainda não estão visíveis */
    if (!entrada.isIntersecting) return;

    var elemento = entrada.target;

    /* Lê o atraso opcional em milissegundos (ex: data-delay="200") */
    var atraso = parseInt(elemento.getAttribute('data-delay') || 0);

    /* Adiciona .visible após o atraso — dispara a animação CSS */
    setTimeout(function () {
      elemento.classList.add('visible');
    }, atraso);

    /* Para de observar o elemento após a primeira animação */
    observer.unobserve(elemento);
  });

}, { threshold: 0.12 });

/* Observa todos os elementos marcados com data-reveal no HTML */
document.querySelectorAll('[data-reveal]').forEach(function (el) {
  observer.observe(el);
});


/* ── CONTADORES ANIMADOS ─────────────────────────────────────
   Quando o elemento entra na tela, o número sobe de 0 até o
   valor final com easing cúbico (aceleração e desaceleração).
   ─────────────────────────────────────────────────────────── */

/* Observador separado para os contadores — dispara a 50% de visibilidade */
var observadorContador = new IntersectionObserver(function (entradas) {

  entradas.forEach(function (entrada) {
    if (!entrada.isIntersecting) return;

    var elemento   = entrada.target;
    var valorFinal = parseInt(elemento.getAttribute('data-count'));
    var duracao    = 1600; /* Duração total da animação em ms */
    var inicio     = performance.now();

    /* Função de animação quadro a quadro */
    function animar(agora) {
      var progresso = Math.min((agora - inicio) / duracao, 1);

      /* Easing cúbico: começa rápido e desacelera no final */
      var suavizado = 1 - Math.pow(1 - progresso, 3);

      /* Atualiza o número exibido */
      elemento.textContent = Math.floor(suavizado * valorFinal);

      /* Continua animando até concluir */
      if (progresso < 1) {
        requestAnimationFrame(animar);
      } else {
        /* Garante que o valor final exato seja exibido */
        elemento.textContent = valorFinal;
      }
    }

    requestAnimationFrame(animar);

    /* Para de observar após iniciar a contagem */
    observadorContador.unobserve(elemento);
  });

}, { threshold: 0.5 }); /* Aguarda 50% do elemento estar visível */

/* Observa todos os spans com data-count (números animados) */
document.querySelectorAll('[data-count]').forEach(function (el) {
  observadorContador.observe(el);
});
