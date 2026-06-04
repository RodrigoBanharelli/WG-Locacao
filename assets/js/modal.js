/* ============================================================
   MODAL.JS — Abre e fecha o modal de detalhes do equipamento
   Preenche a imagem, categoria, nome, descrição e especificações.
   Depende de: dados.js (variável equipamentos)
   WG Locação de Máquinas e Equipamentos
   ============================================================ */


/* ── ABRIR MODAL ─────────────────────────────────────────────
   Recebe o índice do equipamento na lista global e preenche
   todos os campos do modal com os dados correspondentes.
   ─────────────────────────────────────────────────────────── */
function abrirModal(indice) {
  var eq = equipamentos[indice]; /* Busca o equipamento pelo índice */

  /* Preenche a imagem do topo */
  document.getElementById('modal-img').src = 'https://picsum.photos/seed/' + eq.seed + '/800/500';
  document.getElementById('modal-img').alt = eq.nome;

  /* Preenche o badge de categoria (ex: "Concreto") */
  document.getElementById('modal-cat').textContent = eq.cat;

  /* Preenche o título e descrição */
  document.getElementById('modal-title').textContent = eq.nome;
  document.getElementById('modal-desc').textContent  = eq.desc;

  /* Monta a tabela de especificações técnicas */
  var htmlSpecs = '<div class="modal-specs-title">Especificações Técnicas</div>';

  eq.specs.forEach(function (spec) {
    htmlSpecs +=
      '<div class="spec-row">' +
        '<span class="spec-label">' + spec.l + '</span>' +
        '<span class="spec-val">'   + spec.v + '</span>' +
      '</div>';
  });

  document.getElementById('modal-specs').innerHTML = htmlSpecs;

  /* Atualiza o link do botão WhatsApp com o nome do equipamento */
  document.getElementById('modal-wa').href =
    'https://wa.me/5511980797832?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20or%C3%A7amento%20para%20loca%C3%A7%C3%A3o%20de%3A%20' +
    encodeURIComponent(eq.nome);

  /* Rola o conteúdo interno do modal para o topo */
  document.getElementById('modal-box').scrollTop = 0;

  /* Exibe o modal adicionando a classe .open */
  document.getElementById('modal-bg').classList.add('open');

  /* Bloqueia o scroll da página enquanto o modal está aberto */
  document.body.style.overflow = 'hidden';
}


/* ── FECHAR MODAL ────────────────────────────────────────────
   Remove a classe .open do modal e libera o scroll da página.
   ─────────────────────────────────────────────────────────── */
function fecharModal() {
  document.getElementById('modal-bg').classList.remove('open');
  document.body.style.overflow = ''; /* Restaura o scroll */
}


/* ── EVENTOS PARA FECHAR O MODAL ─────────────────────────────
   O modal pode ser fechado de 3 formas:
   1. Clicando no botão X
   2. Clicando fora da caixa (no fundo escuro)
   3. Pressionando a tecla Escape
   ─────────────────────────────────────────────────────────── */

/* Botão X no canto superior do modal */
document.getElementById('modal-close').addEventListener('click', fecharModal);

/* Clique no fundo escuro (fora da caixa branca) */
document.getElementById('modal-bg').addEventListener('click', function (evento) {
  /* Só fecha se o clique for diretamente no fundo, não dentro da caixa */
  if (evento.target === this) fecharModal();
});

/* Tecla Escape no teclado */
document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape') fecharModal();
});
