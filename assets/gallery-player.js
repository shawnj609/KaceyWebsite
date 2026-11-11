(function () {
  var modal = document.querySelector('.video-modal');
  if (!modal || typeof Plyr === 'undefined') return;
  var windowEl = modal.querySelector('.video-modal-window');
  var close = modal.querySelector('.video-modal-close');
  var oldFrame = modal.querySelector('.video-modal-frame');
  if (oldFrame) oldFrame.remove();
  var player, host, previous;
  function videoId(url) {
    try {
      var u = new URL(url), parts = u.pathname.split('/').filter(Boolean);
      return u.hostname === 'youtu.be' ? parts[0] : (parts[0] === 'shorts' || parts[0] === 'embed' ? parts[1] : u.searchParams.get('v'));
    } catch (e) { return null; }
  }
  function shut() {
    if (player) { player.destroy(); player = null; }
    if (host) { host.remove(); host = null; }
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('video-modal-open');
    if (previous) previous.focus();
  }
  document.querySelectorAll('.reel-card').forEach(function (card) {
    card.addEventListener('click', function (event) {
      var id = videoId(card.href);
      if (!id) return;
      event.preventDefault();
      previous = card;
      host = document.createElement('div');
      host.className = 'gallery-player-host';
      var media = document.createElement('div');
      media.setAttribute('data-plyr-provider', 'youtube');
      media.setAttribute('data-plyr-embed-id', id);
      host.appendChild(media);
      windowEl.appendChild(host);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('video-modal-open');
      player = new Plyr(media, {
        controls: ['play', 'progress', 'current-time', 'duration', 'mute', 'volume', 'captions', 'settings', 'fullscreen'],
        iconUrl: 'assets/plyr.svg',
        autoplay: true,
        hideControls: false,
        youtube: { noCookie: true },
        fullscreen: { enabled: true, fallback: true, iosNative: false }
      });
      close.focus();
    });
  });
  close.addEventListener('click', shut);
  modal.addEventListener('click', function (e) { if (e.target === modal) shut(); });
  document.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') shut();
    if (e.key === 'Tab') {
      var focusable = Array.from(windowEl.querySelectorAll('button:not([disabled]),input:not([disabled]),[tabindex="0"]')).filter(function (el) { return el.getClientRects().length; });
      var first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
