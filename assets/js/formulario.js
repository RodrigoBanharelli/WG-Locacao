/* ============================================================
   FORMULARIO.JS — Validação e envio simulado do formulário
   Valida os campos obrigatórios e exibe mensagem de sucesso.
   WG Locação de Máquinas e Equipamentos
   ============================================================ */

/* Captura o formulário pelo ID */
var formulario = document.getElementById('form');

/* Escuta o evento de envio (submit) */
formulario.addEventListener('submit', function (evento) {

  /* Previne o envio padrão do formulário (que recarregaria a página) */
  evento.preventDefault();

  /* Lê os valores dos campos, removendo espaços extras */
  var nome    = document.getElementById('f-nome').value.trim();
  var telefone= document.getElementById('f-tel').value.trim();
  var servico = document.getElementById('f-servico').value;

  /* Variável de controle: o formulário é válido? */
  var valido = true;

  /* Esconde todas as mensagens de erro antes de revalidar */
  document.querySelectorAll('.form-error').forEach(function (erro) {
    erro.style.display = 'none';
  });

  /* Valida o campo Nome — obrigatório */
  if (!nome) {
    document.getElementById('e-nome').style.display = 'block';
    valido = false;
  }

  /* Valida o campo Telefone — obrigatório */
  if (!telefone) {
    document.getElementById('e-tel').style.display = 'block';
    valido = false;
  }

  /* Valida o select de Serviço — precisa ter uma opção selecionada */
  if (!servico) {
    document.getElementById('e-servico').style.display = 'block';
    valido = false;
  }

  /* Se todos os campos obrigatórios estão preenchidos, exibe o sucesso */
  if (valido) {

    /* Oculta o formulário */
    formulario.style.display = 'none';

    /* Oculta o link alternativo do WhatsApp */
    document.querySelector('.form-wa').style.display = 'none';

    /* Exibe a mensagem de confirmação */
    document.getElementById('form-success').style.display = 'block';

    /* Nota: aqui seria o ponto para integrar com um backend real
       ou serviço de e-mail (ex: Formspree, EmailJS, etc.) */
  }
});
