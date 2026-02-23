import { initSidebar } from './components/sidebar.js';
import { initProducts } from './components/products.js';

// Small fragment include helper — loads elements with [data-include]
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
    // Load component fragments first so DOM ids exist for the logic below
    await includeFragments();
    // Ensure sidebar is expanded by default on first visit (if user hasn't chosen)
    try {
        const stored = localStorage.getItem('lc_sidebar_collapsed');
        if (stored === null) {
            localStorage.setItem('lc_sidebar_collapsed', 'false');
        }
    } catch (e) { /* ignore storage errors */ }

        // Enforce expanded sidebar for production: remove stray 'collapsed' class
        // and ensure persistent state is set to 'false'. This guarantees labels
        // (e.g., "Users & Roles") and the logout button are visible by default.
        try {
            const sidebarEl = document.getElementById('sidebar');
            if (sidebarEl && sidebarEl.classList.contains('collapsed')) {
                sidebarEl.classList.remove('collapsed');
            }
            try { localStorage.setItem('lc_sidebar_collapsed', 'false'); } catch (e) { /* ignore */ }
        } catch (e) { /* non-blocking */ }

    // After fragments are included, set the welcome header from JWT (if present)
    try {
        const token = localStorage.getItem('authToken');
        if (token) {
            const parts = token.split('.');
            if (parts.length === 3) {
                try {
                    const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
                    const json = decodeURIComponent(atob(b64).split('').map(function(c) {
                        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
                    }).join(''));
                    const claims = JSON.parse(json);
                    const header = document.getElementById('welcomeHeader');
                    const first = claims.firstName || claims.first || null;
                    const last = claims.lastName || claims.last || null;
                    const username = (first && last) ? `${first} ${last}` : (claims.sub || claims.username);
                    if (header && username) header.textContent = `Welcome, ${username}`;
                } catch (e) { /* ignore malformed token */ }
            }
        }
    } catch (e) { /* non-blocking */ }

    // Initialize components (separated into modules)
    try {
        initSidebar();
    } catch (e) {
        console.error('initSidebar failed', e);
    }

    try {
        initProducts('productList');
    } catch (e) {
        console.error('initProducts failed', e);
    }
});