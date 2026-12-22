(function () {
  var raiz = document.documentElement;

  /* WhatsApp com mensagem por contexto: a conversa começa já identificada.
     CONFIRMAR: número de WhatsApp (por agora, o mesmo do site JK Law). */
  var WHATSAPP = '351935886706';
  var MENSAGENS = {
    'agendar-consulta': 'Olá! Quero agendar uma consulta com um advogado especialista.',
    'direito-migratorio': 'Olá! Quero agendar uma consulta sobre direito migratório e nacionalidade.',
    'nacionalidade': 'Olá! Quero agendar uma consulta sobre nacionalidade portuguesa.',
    'direito-criminal': 'Olá! Quero agendar uma consulta sobre direito criminal.',
    'direito-empresarial': 'Olá! Quero agendar uma consulta sobre direito empresarial.',
    'geral': 'Olá. Gostaria de esclarecer uma questão jurídica.'
  };
  document.querySelectorAll('a[data-wa]').forEach(function (a) {
    var texto = MENSAGENS[a.getAttribute('data-wa')] || MENSAGENS.geral;
    a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* Painéis das áreas: a luz segue o ponteiro */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.area').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* Menu: abre e fecha pelo mesmo botão */
  var hamb = document.querySelector('.hamb');
  var menu = document.getElementById('menu');
  function definirMenu(aberto) {
    hamb.setAttribute('aria-expanded', String(aberto));
    hamb.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('aberto', aberto);
    menu.inert = !aberto;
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
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (m) {
      if (m.matches) definirMenu(false);
    });
  }
})();
