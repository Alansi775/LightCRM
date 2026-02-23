import { initSidebar } from './components/sidebar.js';
import { initSettings } from './components/settings.js';

// Reuse the fragment include helper from manager.js
async function includeFragments() {
    const includes = Array.from(document.querySelectorAll('[data-include]'));
    await Promise.all(includes.map(async el => {
        const url = el.getAttribute('data-include');
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error('Failed to load ' + url);
            const html = await res.text();
            el.innerHTML = html;
        } catch (e) {
            console.error(e);
            el.innerHTML = `<!-- failed to load ${url} -->`;
        }
    }));
}

document.addEventListener('DOMContentLoaded', async () => {
    await includeFragments();
    try { initSidebar(); } catch(e){ console.error('initSidebar failed', e); }
    try { initSettings(); } catch(e){ console.error('initSettings failed', e); }
});
