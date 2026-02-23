export function initSettings(){
    const nameEl = document.getElementById('displayName');
    const roleEl = document.getElementById('roleSelect');
    const langEn = document.getElementById('lang-en');
    const langTr = document.getElementById('lang-tr');
    const avatar = document.getElementById('avatarPlaceholder');
    const saveBtn = document.getElementById('saveSettings');
    const status = document.getElementById('saveStatus');

    // Load saved values from localStorage (template-only)
    const savedName = localStorage.getItem('lc_displayName') || 'Admin';
    const savedRole = localStorage.getItem('lc_role') || 'admin';
    const savedLang = localStorage.getItem('lc_lang') || 'en';

    nameEl.value = savedName;
    roleEl.value = savedRole;
    if (savedLang === 'tr') langTr.checked = true; else langEn.checked = true;
    avatar.textContent = (savedName||'A').split(' ').map(s=>s[0]).join('').slice(0,2).toUpperCase();

    function showStatus(msg){ status.textContent = msg; setTimeout(()=>{ status.textContent = '' }, 2000); }

    saveBtn.addEventListener('click', ()=>{
        const vName = nameEl.value.trim() || 'Admin';
        const vRole = roleEl.value;
        const vLang = document.querySelector('input[name="lang"]:checked')?.value || 'en';
        localStorage.setItem('lc_displayName', vName);
        localStorage.setItem('lc_role', vRole);
        localStorage.setItem('lc_lang', vLang);
        avatar.textContent = vName.split(' ').map(s=>s[0]).join('').slice(0,2).toUpperCase();
        showStatus('Settings saved (template)');
    });

    // Reflect immediate changes while typing
    nameEl.addEventListener('input', ()=>{
        const v = nameEl.value.trim() || 'A';
        avatar.textContent = v.split(' ').map(s=>s[0]).join('').slice(0,2).toUpperCase();
    });
}
