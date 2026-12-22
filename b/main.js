(function () {
  var raiz = document.documentElement;

  /* WhatsApp com mensagem por situação: a conversa começa já identificada.
     CONFIRMAR: número de WhatsApp (por agora, o mesmo do site JK Law). */
  var WHATSAPP = '351935886706';
  var MENSAGENS = {
    penal: 'Olá. Preciso de falar sobre um assunto de direito penal.',
    familia: 'Olá. Preciso de falar sobre um assunto de família.',
    imigracao: 'Olá. Preciso de falar sobre imigração ou nacionalidade.',
    trabalho: 'Olá. Preciso de falar sobre um assunto de trabalho.',
    herancas: 'Olá. Preciso de falar sobre uma herança.',
    casa: 'Olá. Preciso de falar sobre a compra ou o arrendamento de uma casa.',
    empresas: 'Olá. Preciso de apoio jurídico para a minha empresa.',
    dividas: 'Olá. Preciso de falar sobre uma dívida.',
    geral: 'Olá. Gostaria de marcar uma primeira conversa com o escritório.'
  };
  document.querySelectorAll('a[data-wa]').forEach(function (a) {
    var texto = MENSAGENS[a.getAttribute('data-wa')] || MENSAGENS.geral;
    a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* O que aconteceu? Uma situação aberta de cada vez.
     Em ecrã largo fica sempre uma aberta (o painel vive ao lado da lista). */
  var momentos = document.querySelectorAll('.momento');
  var largo = window.matchMedia('(min-width: 1024px)');
  function abrir(alvo) {
    momentos.forEach(function (m) {
      var on = m === alvo;
      m.classList.toggle('ativo', on);
      m.querySelector('h3 button').setAttribute('aria-expanded', String(on));
    });
  }
  momentos.forEach(function (m) {
    m.querySelector('h3 button').addEventListener('click', function () {
      if (m.classList.contains('ativo') && !largo.matches) abrir(null);
      else abrir(m);
    });
  });
  largo.addEventListener('change', function (e) {
    if (e.matches && !document.querySelector('.momento.ativo') && momentos[0]) abrir(momentos[0]);
  });

  /* Perguntas: uma aberta de cada vez */
  var faqs = document.querySelectorAll('.faq details');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* Menu: abre e fecha pelo mesmo botão */
  var hamb = document.querySelector('.hamb');
  var menu = document.getElementById('menu');
  function definirMenu(aberto) {
    hamb.setAttribute('aria-expanded', String(aberto));
    hamb.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('aberto', aberto);
    menu.inert = !aberto;
    document.querySelectorAll('main, footer, .barra').forEach(function (el) { el.inert = aberto; });
    raiz.classList.toggle('menu-aberto', aberto);
  }
  if (hamb && menu) {
    menu.inert = true;
    hamb.addEventListener('click', function () {
      definirMenu(hamb.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) definirMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && hamb.getAttribute('aria-expanded') === 'true') {
        definirMenu(false);
        hamb.focus();
      }
    });
    largo.addEventListener('change', function (m) { if (m.matches) definirMenu(false); });
  }
})();
