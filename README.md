# WG Locação: site institucional

Site institucional que fiz como freelance para a **WG Locação de Máquinas e Equipamentos**, empresa da Grande São Paulo que trabalha com tapumes metálicos, cortes e furos diamantados e locação de equipamentos.

**Acesse:** https://rodrigobanharelli.github.io/WG-Locacao/

## O que o site faz

- Hero com rotação automática de palavras e chamadas para o WhatsApp (incluindo um botão flutuante)
- Seções de diferenciais com contadores animados, serviços e catálogo de equipamentos
- Catálogo gerado em JavaScript a partir de uma lista de dados (`assets/js/dados.js`), com "Ver todos / Mostrar menos"
- Modal com detalhes e especificações de cada equipamento
- Formulário de orçamento com validação dos campos obrigatórios
- Menu mobile e animações de entrada ao rolar a página

## Tecnologias

HTML5 · CSS3 · JavaScript puro (sem frameworks) · GitHub Pages

## Organização

```
assets/
  css/  base, layout, seções, formulário e modal separados por responsabilidade
  js/   um módulo por recurso: menu, hero, equipamentos, modal, formulário, animações
index.html
```

## Como rodar localmente

Abra o `index.html` no navegador. Não tem etapa de build.
