/* Photo gallery lightbox */
  var lightboxOpener = null;
  function openLightbox(slot) {
    var img = slot.querySelector('img');
    if (!img) return;
    lightboxOpener = slot;
    document.getElementById('lightbox-img').src = img.dataset.full || img.src;
    document.getElementById('lightbox-img').alt = img.alt;
    document.getElementById('lightbox').classList.add('open');
    document.querySelector('.lightbox-close').focus();
  }
  function closeLightbox() {
    var box = document.getElementById('lightbox');
    if (!box.classList.contains('open')) return;
    box.classList.remove('open');
    if (lightboxOpener) lightboxOpener.focus();
  }
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeLightbox();
  });
