// users.js - simple client for user management
const API_BASE = 'http://localhost:8080';

async function apiFetch(path, opts={}){
    const token = localStorage.getItem('authToken');
    const headers = opts.headers ? {...opts.headers} : {};
    if (token) headers['Authorization'] = 'Bearer ' + token;
    if (!headers['Content-Type']) headers['Content-Type'] = 'application/json';
    const url = API_BASE + path;
    return fetch(url, {...opts, headers});
}

export async function initUsersPage(){
    const btn = document.getElementById('createUserBtn');
    const first = document.getElementById('firstName');
    const last = document.getElementById('lastName');
    const pass = document.getElementById('password');
    const role = document.getElementById('roleSelect');
    const result = document.getElementById('createResult');
    const tableBody = document.querySelector('#usersTable tbody');

    async function refreshList(){
        tableBody.innerHTML = '<tr><td colspan="3">Loading...</td></tr>';
        try{
            const r = await apiFetch('/api/users',{method:'GET'});
            if (!r.ok) throw new Error('Unauthorized or failed');
            const users = await r.json();
            tableBody.innerHTML = users.map(u=>`<tr><td>${u.id}</td><td>${u.username}</td><td>${u.role}</td></tr>`).join('');
        }catch(e){
            tableBody.innerHTML = '<tr><td colspan="3">Failed to load users</td></tr>';
        }
    }

    btn.addEventListener('click', async ()=>{
        result.textContent = '';
        const payload = { firstName: first.value.trim(), lastName: last.value.trim(), password: pass.value, role: role.value };
        try{
            const r = await apiFetch('/api/users',{method:'POST', body: JSON.stringify(payload)});
            if (!r.ok) {
                const err = await r.json().catch(()=>({}));
                result.textContent = 'Failed: ' + (err.error || r.statusText || r.status);
                return;
            }
            const data = await r.json();
            result.textContent = 'Created: ' + data.username;
            first.value=''; last.value=''; pass.value='';
            await refreshList();
        }catch(e){ result.textContent = 'Error'; }
    });

    await refreshList();
}
