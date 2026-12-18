/* Copy-email buttons: copy the address in data-email and confirm briefly. */
(function () {
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'absolute';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }
  function show(btn, msg) {
    var label = btn.getAttribute('data-label') || btn.textContent;
    btn.setAttribute('data-label', label);
    btn.textContent = msg;
    clearTimeout(btn._t);
    btn._t = setTimeout(function () { btn.textContent = label; }, 2000);
  }
  function failed(btn) {
    /* Copy blocked: select the visible address so the visitor can copy it by hand. */
    var scope = btn.closest('.prose, div') || document;
    var link = scope.parentNode.querySelector('.email-line a');
    if (link) {
      var range = document.createRange();
      range.selectNodeContents(link);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
    show(btn, 'Press Ctrl+C');
  }
  function done(btn, ok) { if (ok) { show(btn, 'Copied'); } else { failed(btn); } }
  document.querySelectorAll('.copy-email').forEach(function (btn) {
    btn.hidden = false;
    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-email');
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(
          function () { done(btn, true); },
          function () { done(btn, fallbackCopy(email)); }
        );
      } else {
        done(btn, fallbackCopy(email));
      }
    });
  });
})();
