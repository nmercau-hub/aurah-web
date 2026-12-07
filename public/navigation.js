// Preserve a catalog history entry without carrying its filters into a fresh visit.
function goToProduct(id) {
  location.assign('/perfumes/' + encodeURIComponent(id) + '/');
}

(() => {
  const back = document.querySelector('[data-shop-back]');
  back?.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    let previous;
    try { previous = new URL(document.referrer); } catch { return; }
    const sameSite = previous.origin === location.origin;
    if (!sameSite || history.length < 2 || previous.pathname === '/qa-shop.html' ||
        previous.pathname === location.pathname && previous.search === location.search) return;
    event.preventDefault();
    history.back();
  });

  if (!globalThis.shopCatalog) return;
  function remember() {
    history.replaceState({ ...history.state, aurahCatalog: { values:shopCatalog.state(), visibleCount, scrollY } }, '');
  }
  function restore() {
    const snapshot = history.state?.aurahCatalog;
    if (!snapshot) return;
    shopCatalog.restore(snapshot.values);
    if (Number.isInteger(snapshot.visibleCount) && snapshot.visibleCount > 0) visibleCount = snapshot.visibleCount;
    render();
    requestAnimationFrame(() => requestAnimationFrame(() => {
      window.scrollTo({ top: snapshot.scrollY, behavior: 'instant' });
    }));
  }
  addEventListener('pagehide', remember);
  addEventListener('pageshow', restore);
})();
