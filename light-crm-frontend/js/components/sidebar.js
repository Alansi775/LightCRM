// Sidebar component behavior
export function initSidebar() {
    console.log('[sidebar] initSidebar start');
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('toggleSidebar');
    console.log('[sidebar] elements:', { sidebarExists: !!sidebar, toggleExists: !!toggleBtn });

    if (toggleBtn && sidebar) {
        // Restore collapse state from localStorage so state persists across page navigation.
        // Key: 'lc_sidebar_collapsed' => 'true' or 'false'
        const applyStoredState = () => {
            try {
                const stored = localStorage.getItem('lc_sidebar_collapsed');
                const isCollapsed = stored === 'true';
                if (isCollapsed) {
                    sidebar.classList.add('collapsed');
                    toggleBtn.setAttribute('aria-expanded', 'false');
                } else {
                    sidebar.classList.remove('collapsed');
                    toggleBtn.setAttribute('aria-expanded', 'true');
                }
                setToggleIcon(isCollapsed);
            } catch (e) {
                // ignore storage errors
            }
        };

        const setToggleIcon = (collapsed) => {
            if (collapsed) {
                // chevron right (open)
                toggleBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><polyline points="9 18 15 12 9 6"></polyline></svg>';
            } else {
                // hamburger
                toggleBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
            }
        };
        // Apply stored state immediately
        applyStoredState();
        // Also re-apply after a short delay and when window gains focus in case other scripts
        // or rendering steps override the class during navigation.
        setTimeout(applyStoredState, 60);
        window.addEventListener('focus', applyStoredState);
        toggleBtn.addEventListener('click', () => {
            const isCollapsed = sidebar.classList.toggle('collapsed');
            // Update ARIA and icon
            toggleBtn.setAttribute('aria-expanded', (!isCollapsed).toString());
            setToggleIcon(isCollapsed);
            // persist choice so navigating to another page keeps the same state
            try { localStorage.setItem('lc_sidebar_collapsed', String(isCollapsed)); } catch (e) { /* ignore storage errors */ }
        });
    }

    const logoutBtn = document.getElementById('logoutBtn');
    console.log('[sidebar] logout element found:', !!logoutBtn);
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to log out?')) {
                try { localStorage.removeItem('authToken'); } catch (e) { /* ignore */ }
                // ensure button remains visible before redirect
                try { logoutBtn.style.display = 'inline-flex'; } catch (e) { /* ignore */ }
                window.location.href = 'login-page.html';
            }
        });
    }

    // Defensive: make sure link labels and footer/logout are visible regardless
    // of any stray `collapsed` class added by other scripts or styles.
    try {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) {
            // If collapsed, remove the class to show full labels (production default)
            if (sidebar.classList.contains('collapsed')) sidebar.classList.remove('collapsed');
        }
        // Ensure logout button visible (icon will remain visible when collapsed)
        const footer = document.querySelector('.sidebar-footer');
        if (footer) footer.style.display = 'flex';
        if (logoutBtn) logoutBtn.style.display = 'inline-flex';
        // Do not force inline styles on .link-text — let CSS handle hiding when .collapsed
        document.querySelectorAll('.nav-link .link-text').forEach(el => {
            el.style.display = '';
            el.style.opacity = '';
        });
    } catch (e) { /* non-blocking */ }

    // Mark the current nav item as active based on the current pathname.
    try {
        const links = sidebar.querySelectorAll('.nav-link');
        // Ensure clicking a nav link persists the current sidebar state before navigation.
        links.forEach(a => {
            a.addEventListener('click', () => {
                try { localStorage.setItem('lc_sidebar_collapsed', String(sidebar.classList.contains('collapsed'))); } catch (e) { /* ignore */ }
            });
        });
        const currentPath = (location.pathname || '').replace(/\/+$|^\/+/, '');
        const currentFile = currentPath.split('/').pop() || '';
        links.forEach(a => {
            const href = a.getAttribute('href') || '';
            // ignore hash-only anchors (e.g. '#') which should not be considered page links
            if (href.trim().startsWith('#') || href.trim() === '') return;
            try {
                const targetPath = new URL(a.href, location.href).pathname.replace(/\/+$|^\/+/, '');
                const targetFile = targetPath.split('/').pop() || '';

                // Match by filename (settings.html === settings.html) or exact path
                const isMatch = (targetFile && currentFile && targetFile === currentFile)
                    || targetPath === currentPath
                    || currentPath.endsWith(targetPath)
                    || targetPath.endsWith(currentPath);

                if (isMatch) {
                    a.classList.add('active');
                    a.setAttribute('aria-current', 'page');
                } else {
                    a.classList.remove('active');
                    a.removeAttribute('aria-current');
                }
            } catch (e) {
                // ignore malformed hrefs
            }
        });
    } catch (e) {
        // non-blocking
    }

    // final debug status
    try {
        console.log('[sidebar] final state:', {
            sidebarClass: sidebar ? sidebar.className : null,
            logoutBtn: logoutBtn ? (logoutBtn.offsetParent !== null) : false,
            linkTextCount: document.querySelectorAll('.nav-link .link-text').length
        });
    } catch (e) { /* ignore */ }

    // Fallback: if logout button missing, create a footer with the logout button
    try {
        if (!document.getElementById('logoutBtn') && sidebar) {
            console.warn('[sidebar] logoutBtn missing — creating fallback footer/button');
            const footer = document.createElement('div');
            footer.className = 'sidebar-footer';
            const btn = document.createElement('button');
            btn.className = 'btn-logout';
            btn.id = 'logoutBtn';
            btn.setAttribute('aria-label', 'Log out');
            btn.innerHTML = `<span class="icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>
            </span><span class="link-text">Log Out</span>`;
            btn.addEventListener('click', () => {
                if (confirm('Are you sure you want to log out?')) {
                    try { localStorage.removeItem('authToken'); } catch (e) {}
                    window.location.href = 'login-page.html';
                }
            });
            footer.appendChild(btn);
            sidebar.appendChild(footer);
        }
    } catch (e) { console.error('[sidebar] fallback create logout failed', e); }

    // Fallback: ensure each nav-link has a visible .link-text (use data-title or title)
    try {
        document.querySelectorAll('.nav-link').forEach(a => {
            if (!a.querySelector('.link-text')) {
                const text = a.getAttribute('data-title') || a.getAttribute('title') || '';
                const span = document.createElement('span');
                span.className = 'link-text';
                span.textContent = text;
                a.appendChild(span);
            }
            const lt = a.querySelector('.link-text');
            if (lt) { lt.style.display = ''; lt.style.opacity = ''; }
        });
    } catch (e) { console.error('[sidebar] ensure link-text failed', e); }
}
