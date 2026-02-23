// Minimal fragment loader for static preview only.
// For production, use server-side includes (Thymeleaf/JSP) and remove this.

async function loadFragment(el, url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to load ' + url);
    const html = await res.text();
    el.innerHTML = html;
  } catch (e) {
    console.error(e);
    el.innerHTML = '<!-- failed to load ' + url + ' -->';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-include]').forEach(el => {
    const url = el.getAttribute('data-include');
    loadFragment(el, url);
  });
});