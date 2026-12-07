const aurahWhatsApp = (() => {
  const dialog = document.getElementById('whatsappContacts');
  const links = [...dialog.querySelectorAll('[data-whatsapp-direct]')];
  const contacts = links.map(link => ({ url: link.href, label: link.textContent }));
  const urlFor = (contact, message) => message
    ? contact.url + '?text=' + encodeURIComponent(message)
    : contact.url;

  function choose(message) {
    links.forEach((link, index) => { link.href = urlFor(contacts[index], message); });
    if (!dialog.open) dialog.showModal();
  }

  const mobileLink = document.querySelector('.mobile-nav a[href^="https://wa.me/"]');
  mobileLink?.setAttribute('aria-haspopup', 'dialog');
  mobileLink?.setAttribute('aria-controls', 'whatsappContacts');

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-whatsapp-picker], a[href^="https://wa.me/5493584304516"]');
    if (!trigger || trigger.hasAttribute('data-whatsapp-direct')) return;
    const message = trigger.href ? new URL(trigger.href).searchParams.get('text') : '';
    if (message?.includes('derecho de arrepentimiento')) return;
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    choose(message);
  });

  return { contacts, urlFor, choose };
})();
