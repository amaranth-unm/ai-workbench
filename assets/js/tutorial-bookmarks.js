// Keep prior section, prompt and reply links working after an editorial revision.
(() => {
  const script = document.currentScript;
  const archived = new Set(JSON.parse(script.dataset.fragments));

  function restoreBookmark() {
    let id;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    if (!archived.has(id) || document.getElementById(id)) return;

    const destination = new URL(script.dataset.reference, location.href);
    destination.search = location.search;
    destination.hash = location.hash;
    location.replace(destination.href);
  }

  restoreBookmark();
  addEventListener('hashchange', restoreBookmark);
})();
