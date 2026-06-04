/* ============================================================
   EQUIPAMENTOS.JS — Renderiza os cards de equipamentos no HTML
   e controla o botão "Ver todos / Mostrar menos"
   Depende de: dados.js (variável equipamentos) e animacoes.js (observer)
   WG Locação de Máquinas e Equipamentos
   ============================================================ */

/* Quantidade de equipamentos exibidos por padrão (sem clicar "Ver todos") */
var QTDE_PRINCIPAIS = 6;

/* Referências aos elementos do DOM */
var gridPrincipais = document.getElementById('eq-grid-main');   /* Grade dos 6 principais */
var gridExtras     = document.getElementById('eq-grid-extra');  /* Grade dos demais (oculta) */
var btnVerTodos    = document.getElementById('btn-ver-todos');  /* Botão expandir/recolher */

/* Estado atual do botão (expandido ou não) */
var extraAberto = false;


/* ── CRIAR CARD DE EQUIPAMENTO ───────────────────────────────
   Monta o HTML de um card a partir dos dados do objeto eq.
   O botão "Saiba mais" chama abrirModal() com o índice do item.
   ─────────────────────────────────────────────────────────── */
function criarCard(eq) {
  var indice = equipamentos.indexOf(eq); /* Posição do item na lista global */
  var card   = document.createElement('div');
  card.className = 'eq-card';
  card.setAttribute('data-reveal', ''); /* Marca para animação de entrada */

  card.innerHTML =
    /* Área da imagem com badge de categoria */
    '<div class="eq-img">' +
      '<img src="https://picsum.photos/seed/' + eq.seed + '/600/400" alt="' + eq.nome + '" loading="lazy"/>' +
      '<span class="eq-badge">' + eq.cat + '</span>' +
    '</div>' +

    /* Corpo do card: nome, descrição e botão */
    '<div class="eq-body">' +
      '<h3>' + eq.nome + '</h3>' +
      '<p>' + eq.desc + '</p>' +
      '<button class="btn-saiba" onclick="abrirModal(' + indice + ')">' +
        'Saiba mais ' +
        '<svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">' +
          '<path d="M5 12h14M12 5l7 7-7 7"/>' +
        '</svg>' +
      '</button>' +
    '</div>';

  return card;
}


/* ── RENDERIZAR EQUIPAMENTOS ─────────────────────────────────
   Insere os 6 principais na grade visível e os demais na grade
   oculta (que só aparece ao clicar em "Ver todos").
   ─────────────────────────────────────────────────────────── */

/* Renderiza os 6 principais */
equipamentos.slice(0, QTDE_PRINCIPAIS).forEach(function (eq) {
  gridPrincipais.appendChild(criarCard(eq));
});

/* Renderiza os demais na grade extra (ainda oculta) */
equipamentos.slice(QTDE_PRINCIPAIS).forEach(function (eq) {
  gridExtras.appendChild(criarCard(eq));
});

/* Inicia a observação de animação nos cards recém-criados */
gridPrincipais.querySelectorAll('[data-reveal]').forEach(function (el) {
  observer.observe(el);
});


/* ── BOTÃO VER TODOS / MOSTRAR MENOS ────────────────────────
   Alterna a visibilidade da grade extra e o texto do botão.
   ─────────────────────────────────────────────────────────── */
btnVerTodos.addEventListener('click', function () {
  extraAberto = !extraAberto; /* Inverte o estado */

  /* Exibe ou oculta a grade de equipamentos extras */
  gridExtras.style.display = extraAberto ? 'grid' : 'none';

  /* Atualiza o texto e ícone do botão conforme o estado */
  if (extraAberto) {
    btnVerTodos.innerHTML =
      'Mostrar menos ' +
      '<svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">' +
        '<path d="M18 15l-6-6-6 6"/>' +
      '</svg>';

    /* Ativa as animações de entrada nos novos cards visíveis */
    gridExtras.querySelectorAll('[data-reveal]').forEach(function (el) {
      observer.observe(el);
    });

  } else {
    btnVerTodos.innerHTML =
      'Ver todos os equipamentos ' +
      '<svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">' +
        '<path d="M6 9l6 6 6-6"/>' +
      '</svg>';
  }
});
