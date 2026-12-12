// Ersetzt den Webflow-Formularversand: oeffnet das E-Mail-Programm mit der fertigen Nachricht.
document.querySelectorAll('.w-form form').forEach(function (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault(); e.stopImmediatePropagation();
    var get = function (sel) { var el = f.querySelector(sel); return el ? el.value : ''; };
    var name = get('input[type=text], input[name*=ame]'), mail = get('input[type=email]'), msg = get('textarea');
    var body = msg + '\n\n' + name + '\n' + mail;
    window.location.href = 'mailto:hello@fem-kursraum.com?subject=' + encodeURIComponent('Nachricht über die Website von ' + name) + '&body=' + encodeURIComponent(body);
    var wrap = f.parentNode, ok = wrap.querySelector('.w-form-done');
    if (ok) { f.style.display = 'none'; ok.style.display = 'block'; }
  }, true);
});
