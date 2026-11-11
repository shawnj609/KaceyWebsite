(function () {
  var links = document.querySelectorAll('.fire-flow-photo-card');
  if (!links.length || !window.HTMLDialogElement) return;
  var dialog = document.createElement('dialog');
  dialog.className = 'gallery-photo-dialog';
  dialog.setAttribute('aria-label', 'Full size gallery photo');
  var close = document.createElement('button');
  close.type = 'button'; close.textContent = 'Close';
  var image = document.createElement('img');
  dialog.append(close, image); document.body.append(dialog);
  close.onclick = function () { dialog.close(); };
  dialog.onclick = function (e) { if (e.target === dialog) dialog.close(); };
  links.forEach(function (link) { link.onclick = function (e) {
    e.preventDefault(); image.src = link.href; image.alt = link.querySelector('img').alt;
    dialog.showModal();
  }; });
})();
