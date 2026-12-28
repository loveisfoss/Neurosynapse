/* Contact buttons: open the map in a new tab (phones hand the link to the maps app) */
  function openMaps(e) {
    e.preventDefault();
    window.open(e.currentTarget.href, '_blank', 'noopener');
  }
