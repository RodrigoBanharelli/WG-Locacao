/* ============================================================
   HERO.JS — Rotação automática de palavras no título do hero
   Ex: "Locação de [Betoneiras / Andaimes / Geradores...]"
   WG Locação de Máquinas e Equipamentos
   ============================================================ */

/* Lista de palavras que serão exibidas em sequência */
var palavrasHero = [
  'Betoneiras',
  'Andaimes',
  'Geradores',
  'Compactadores',
  'Rompedores',
  'Guinchos',
  'Tapumes'
];

/* Elemento <span> no HTML que exibe a palavra atual */
var elementoPalavra = document.getElementById('hero-word');

/* Índice da palavra atual na lista */
var indicePalavra = 0;

/* Troca a palavra a cada 2600ms (2,6 segundos) */
setInterval(function () {

  /* Passo 1: aplica a classe que faz a palavra sumir (fade out + move para cima) */
  elementoPalavra.classList.add('fade-out');

  /* Passo 2: após 420ms (duração da transição CSS), troca o texto e remove o fade */
  setTimeout(function () {

    /* Avança para a próxima palavra, voltando ao início quando chegar ao fim */
    indicePalavra = (indicePalavra + 1) % palavrasHero.length;
    elementoPalavra.textContent = palavrasHero[indicePalavra];

    /* Remove a classe de fade — a palavra nova aparece suavemente */
    elementoPalavra.classList.remove('fade-out');

  }, 420);

}, 2600);
