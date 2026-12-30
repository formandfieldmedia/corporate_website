// Remembers, in this tab only, the service and the industry of the page a visitor came from, so the enquiry opens on them; keeps the older
// links to the contact page working (?topic=…); steps the floating button aside when the enquiry is in view; and prints the brief.
(() => {
  const D = document, b = D.body.dataset, FR = D.documentElement.lang.startsWith('fr'), set = (k, v) => { try { sessionStorage.setItem('tm-' + k, v); } catch { /* storage is optional */ } };
  if (b.xw) set('w', b.xw); if (b.xk) set('k', b.xk); if (!/\/contact\//.test(location.pathname)) set('from', location.pathname);
  D.addEventListener('DOMContentLoaded', () => {
    const f = D.querySelector('form[data-enq]'), box = D.getElementById('f'), fab = D.querySelector('.fab'), t = new URLSearchParams(location.search).get('topic');
    if (f && f.tmPick && t) { f.tmPick({ 'video-production': 'video', presentation: 'help', other: 'help' }[t] || t); const m = f.elements.message; if (t === 'presentation' && m && !m.value) m.value = FR ? 'Nous aimerions recevoir une présentation de votre travail.' : 'We would like a presentation of your work.'; }
    if (box && fab && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => { fab.style.visibility = e.isIntersecting ? 'hidden' : ''; }).observe(box);
    D.querySelectorAll('[data-print]').forEach((x) => { x.hidden = false; x.addEventListener('click', () => print()); });
  });
})();
