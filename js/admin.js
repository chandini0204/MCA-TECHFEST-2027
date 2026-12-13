const ADMIN_EMAIL='admin@mcatechfest.demo',ADMIN_PASSWORD='demo123';
function adminStore(){return JSON.parse(localStorage.getItem('mcaTechfestDemo')||'{"users":[],"registrations":[]}')}
document.addEventListener('DOMContentLoaded',()=>{
const form=document.getElementById('adminLogin');form?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);if(f.get('email')===ADMIN_EMAIL&&f.get('password')===ADMIN_PASSWORD){sessionStorage.setItem('mcaAdminDemo','yes');location.href='dashboard.html'}else alert('Use the demo credentials displayed on this page.')});
if(location.pathname.endsWith('dashboard.html')||location.pathname.endsWith('registrations.html')){if(sessionStorage.getItem('mcaAdminDemo')!=='yes'){location.href='login.html';return}}
const s=adminStore(),regs=s.registrations||[];
const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v};
set('totalRegs',regs.length);set('totalUsers',(s.users||[]).length);set('pendingRegs',regs.filter(r=>r.status!=='Confirmed').length);set('hackRegs',regs.filter(r=>r.hackathon).length);
const body=document.getElementById('adminRows');if(body)body.innerHTML=regs.length?regs.map(r=>`<tr><td>${r.id}</td><td>${r.name}</td><td>${r.email}</td><td>${r.hackathon?'Hackathon':r.events.map(id=>TECHFEST_EVENTS.find(e=>e.id===id)?.short||id).join(', ')}</td><td>${money(r.fee)}</td><td>${r.status}</td></tr>`).join(''):'<tr><td colspan="6">No demo registrations recorded yet.</td></tr>';
document.getElementById('adminLogout')?.addEventListener('click',()=>{sessionStorage.removeItem('mcaAdminDemo');location.href='login.html'});
});
