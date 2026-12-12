// Kontaktformular ohne Webflow-Server:
// Beim Absenden öffnet sich das E-Mail-Programm mit der fertigen Nachricht.
// Danach erscheint ein Hinweis mit Alternativen, falls sich kein Mailprogramm öffnet.
(function () {
  var MAIL = 'hello@fem-kursraum.com';
  var WA = 'https://wa.me/491604260224';

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  document.querySelectorAll('.w-form form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); e.stopImmediatePropagation();
      var val = function (sel) { var el = f.querySelector(sel); return el ? el.value.trim() : ''; };
      var name = val('input[name=name]'), mail = val('input[type=email]'), msg = val('textarea');
      var subject = 'Nachricht über die Website von ' + name;
      var body = msg + '\n\n' + name + '\n' + mail;
      var full = 'An: ' + MAIL + '\nBetreff: ' + subject + '\n\n' + body;

      window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

      var wrap = f.parentNode, done = wrap.querySelector('.w-form-done');
      if (!done) return;
      done.innerHTML =
        '<div style="text-align:left;line-height:1.5">' +
        '<p style="margin:0 0 .8em"><strong>Fast geschafft!</strong> Dein E-Mail-Programm sollte sich jetzt mit deiner fertigen Nachricht geöffnet haben. Bitte dort noch auf <strong>Senden</strong> tippen.</p>' +
        '<p style="margin:0 0 .8em"><strong>Es hat sich nichts geöffnet?</strong> Dann ist auf deinem Gerät kein E-Mail-Programm eingerichtet (z.&nbsp;B. wenn du Gmail oder GMX nur im Browser nutzt). So erreichst du uns trotzdem:</p>' +
        '<ul style="margin:0 0 1em 1.2em;padding:0">' +
        '<li>Kopiere deine Nachricht mit dem Button unten und schicke sie aus deinem Mail-Postfach an <a href="mailto:' + MAIL + '">' + MAIL + '</a></li>' +
        '<li>oder schreib uns direkt per <a href="' + WA + '" target="_blank" rel="noopener">WhatsApp an 0160 426 02 24</a></li>' +
        '</ul>' +
        '<textarea readonly rows="5" style="width:100%;box-sizing:border-box;font:inherit;font-size:14px;padding:8px;margin-bottom:8px">' + esc(full) + '</textarea>' +
        '<button type="button" class="primary-button w-button" data-copy>Nachricht kopieren</button> ' +
        '<button type="button" class="primary-button w-button" data-back style="margin-left:6px">Zurück zum Formular</button>' +
        '</div>';
      f.style.display = 'none'; done.style.display = 'block';

      done.querySelector('[data-copy]').addEventListener('click', function () {
        var ta = done.querySelector('textarea'), btn = this;
        var ok = function () { btn.textContent = 'Kopiert ✓'; };
        if (navigator.clipboard) navigator.clipboard.writeText(full).then(ok, function () { ta.select(); document.execCommand('copy'); ok(); });
        else { ta.select(); document.execCommand('copy'); ok(); }
      });
      done.querySelector('[data-back]').addEventListener('click', function () {
        done.style.display = 'none'; f.style.display = '';
      });
    }, true);
  });
})();
