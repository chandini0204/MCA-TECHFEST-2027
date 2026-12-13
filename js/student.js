document.addEventListener('DOMContentLoaded',()=>{
const user=JSON.parse(sessionStorage.getItem('mcaCurrentUser')||'null');if(!user)return;
const name=document.querySelectorAll('[data-user-name]');name.forEach(x=>x.textContent=user.name);
const store=JSON.parse(localStorage.getItem('mcaTechfestDemo')||'{"registrations":[]}'),mine=(store.registrations||[]).filter(r=>r.email===user.email);
const count=document.getElementById('myCount');if(count)count.textContent=mine.length;
const rows=document.getElementById('myRegistrationsRows');if(rows){rows.innerHTML=mine.length?mine.map(r=>`<tr><td>${r.id}</td><td>${r.hackathon?'24-Hour Hackathon':r.events.map(id=>TECHFEST_EVENTS.find(e=>e.id===id)?.short||id).join(', ')+(r.workshop?', Workshop':'')}</td><td>${money(r.fee)}</td><td><span class="status">${r.status}</span></td><td>${r.date}</td></tr>`).join(''):'<tr><td colspan="5">No registrations yet. Explore events to get started.</td></tr>'}
const logout=document.getElementById('logout');logout?.addEventListener('click',()=>{sessionStorage.removeItem('mcaCurrentUser');location.href='../index.html'});
const profile=document.getElementById('profileInfo');if(profile)profile.innerHTML=`<p><b>Name:</b> ${user.name}</p><p><b>Email:</b> ${user.email}</p><p><b>Phone:</b> ${user.phone||'Not provided'}</p><p><b>College:</b> ${user.college||'Not provided'}</p><p><b>Course / Year:</b> ${user.course||'—'} / ${user.year||'—'}</p>`;
});
