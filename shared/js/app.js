/* MCA TECHFEST 2027 — shared frontend application logic */
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const read = (k, fallback) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback } catch { return fallback } };
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));

const DEFAULT_USERS = [{ name:'Demo Student', email:'student@demo.com', password:'demo123', phone:'9876543210', college:'MCA Department', course:'MCA', year:'2nd Year', role:'student' }];
if (!localStorage.getItem('mctf_users')) write('mctf_users', DEFAULT_USERS);
if (!localStorage.getItem('mctf_announcements')) write('mctf_announcements', [
  { id:1, title:'Registrations are now open', body:'Create your student account and select your events. Early registration is recommended.', date:'2026-12-01', published:true },
  { id:2, title:'Schedule update', body:'Detailed event timings and venues will be published after organizer confirmation.', date:'2026-12-05', published:true }
]);

const Auth = {
  user: () => read('mctf_user', null),
  users: () => read('mctf_users', DEFAULT_USERS),
  login(email, password, role='student') {
    if (role === 'admin') {
      if (email === 'admin@techfest.com' && password === 'admin123') { const u={name:'Fest Administrator',email,role:'admin'}; write('mctf_user',u); return {ok:true,user:u} }
      return {ok:false,message:'Invalid admin credentials.'};
    }
    if (role === 'judge') {
      if (email === 'judge@techfest.com' && password === 'judge123') { const u={name:'Dr. A. Sharma',email,role:'judge'}; write('mctf_user',u); return {ok:true,user:u} }
      return {ok:false,message:'Invalid judge credentials.'};
    }
    const u = Auth.users().find(x => x.email.toLowerCase() === email.toLowerCase() && x.password === password);
    if (!u) return {ok:false,message:'Incorrect email or password.'};
    write('mctf_user', {...u, role:'student'}); return {ok:true,user:u};
  },
  signup(data) {
    const users = Auth.users();
    if (users.some(u => u.email.toLowerCase() === data.email.toLowerCase())) return {ok:false,message:'An account with this email already exists.'};
    const u = {...data, role:'student'}; write('mctf_users', [...users, u]); write('mctf_user', u); return {ok:true,user:u};
  },
  logout() { localStorage.removeItem('mctf_user'); location.href = '/index.html'; },
  require(role) {
    const u = Auth.user();
    if (!u || (role && u.role !== role)) {
      const target = role === 'admin' ? '/admin/admin-login.html' : role === 'judge' ? '/judge/judge-login.html' : '/student/login.html';
      location.replace(target + '?next=' + encodeURIComponent(location.pathname + location.search)); return null;
    }
    return u;
  }
};

const Store = {
  registrations: () => read('mctf_registrations', []),
  saveRegistrations: (r) => write('mctf_registrations', r),
  selection: () => read('mctf_selection', {competitions:[],hackathon:false,workshop:false}),
  saveSelection: (s) => write('mctf_selection', s),
  announcements: () => read('mctf_announcements', []),
  saveAnnouncements: (a) => write('mctf_announcements', a),
  team: () => read('mctf_team', null),
  saveTeam: (t) => write('mctf_team', t),
  submissions: () => read('mctf_submissions', {}),
  saveSubmissions: (s) => write('mctf_submissions', s)
};

const Fees = {
  packagePrice(n) { if (n===1) return 50; if(n===3) return 125; if(n===5) return 200; return n*50; },
  calc(sel) {
    const competitionFee = Fees.packagePrice((sel.competitions||[]).length);
    const workshopFee = sel.workshop ? 100 : 0;
    const hackathonFee = sel.hackathon ? 800 : 0;
    return {competitionFee, workshopFee, hackathonFee, total:competitionFee+workshopFee+hackathonFee};
  },
  eventObjects(sel) {
    const ids=[...(sel.competitions||[])]; if(sel.workshop) ids.push('workshop'); if(sel.hackathon) ids.push('hackathon');
    return (window.EVENTS||[]).filter(e=>ids.includes(e.id));
  }
};

function toast(msg, type='success') {
  let el=$('#toast'); if(!el){el=document.createElement('div');el.id='toast';document.body.appendChild(el)}
  el.className='toast '+type;
  el.innerHTML=`<span>${esc(msg)}</span><button onclick="this.parentElement.remove()" aria-label="Close">×</button>`;
  setTimeout(()=>{if(el)el.remove()},3500);
}
function esc(v='') { return String(v).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function money(n) { return '₹' + Number(n||0); }

const LOGO_SVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`;
function icon(name, size=18) {
  const paths={
    arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>', trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    check:'<path d="m20 6-11 11-5-5"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', rupee:'<path d="M6 3h12M6 8h12M6 13l8 8M6 13h4a5 5 0 0 0 0-10"/>',
    spark:'<path d="m12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z"/>', camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
    code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>', menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', close:'<path d="M18 6 6 18M6 6l12 12"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
    qr:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/>',
    bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>', award:'<circle cx="12" cy="8" r="6"/><path d="m8.2 13.5-1.7 7.5L12 18l5.5 3-1.7-7.5"/>',
    dashboard:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
    list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>',
    chart:'<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V7M17 16v-9"/>', logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>', edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    team:'<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3.1a4 4 0 0 1 0 7.8M22 21v-2a4 4 0 0 0-3-3.87"/>',
    download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>', lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]||paths.spark}</svg>`;
}
window.icon = icon; window.esc = esc; window.money = money; window.toast = toast;
window.Fees = Fees; window.Auth = Auth; window.Store = Store;

function brand() { return `<a href="/index.html" class="brand"><span class="brand-mark">${LOGO_SVG}</span><span><strong>MCA<span>TECHFEST</span></strong><small>2027 · INNOVATE FOR SUSTAINABILITY</small></span></a>`; }
function publicHeader() {
  const page=document.body.dataset.page||''; const user=Auth.user();
  const links=[['/index.html','Home','home'],['/public/about.html','About','about'],['/public/events.html','Events','events'],['/public/schedule.html','Schedule','schedule'],['/public/prizes.html','Prizes','prizes'],['/public/rules.html','Rules','rules'],['/public/sponsors.html','Sponsors','sponsors'],['/public/contact.html','Contact','contact']];
  const action=user?`<a class="btn btn-ghost btn-sm" href="${user.role==='admin'?'/admin/admin-dashboard.html':user.role==='judge'?'/judge/judge-dashboard.html':'/student/dashboard.html'}">${icon('dashboard',16)} Dashboard</a><button class="btn btn-outline btn-sm" onclick="Auth.logout()">Logout</button>`:`<a class="btn btn-ghost btn-sm" href="/student/login.html">Login</a><a class="btn btn-primary btn-sm" href="/student/register.html">Register Now</a>`;
  return `<div class="container nav-wrap">${brand()}<button class="icon-btn mobile-only" id="navToggle" aria-label="Toggle navigation">${icon('menu',22)}</button><nav class="main-nav" id="mainNav">${links.map(l=>`<a href="${l[0]}" class="${page===l[2]?'active':''}">${l[1]}</a>`).join('')}<div class="nav-actions">${action}</div></nav></div>`;
}

function footer() {
  return `<div class="container footer-grid">
    <div>${brand()}<p class="muted">An inter-college technical and non-technical student fest. Innovate for Sustainability — Empowering Technology for a Better Future.</p><div class="socials"><a href="#instagram" aria-label="Instagram">ig</a><a href="#linkedin" aria-label="LinkedIn">in</a><a href="#github" aria-label="GitHub">gh</a></div></div>
    <div><h4>Explore</h4><a href="/public/about.html">About</a><a href="/public/events.html">All events</a><a href="/public/schedule.html">Schedule</a><a href="/public/prizes.html">Prizes</a></div>
    <div><h4>Participate</h4><a href="/student/register.html">Student signup</a><a href="/student/login.html">Student login</a><a href="/public/rules.html">Rules</a><a href="/post-event/feedback.html">Feedback</a></div>
    <div><h4>Portals</h4><a href="/admin/admin-login.html">Admin login</a><a href="/judge/judge-login.html">Judge login</a><a href="/post-event/results.html">Results</a><a href="/post-event/verify.html">Verify certificate</a></div>
    <div><h4>Contact</h4><p>${icon('pin',14)} MCA Department, [College Name], [City]</p><p>techfest@mca.example</p><p>+91 XXXXX XXXXX</p><small>Contact details are placeholders.</small></div>
  </div><div class="container footer-bottom"><span>© 2027 MCA TECHFEST. Frontend demonstration.</span><span><a href="/post-event/gallery.html">Gallery</a> · <a href="/post-event/certificates.html">Certificates</a> · <a href="/post-event/verify.html">Verification</a></span></div>`;
}

const PORTAL_NAV={
  student:[['/student/dashboard.html','Dashboard','dashboard'],['/student/profile.html','My Profile','user'],['/student/event-selection.html','Select Events','list'],['/student/my-registrations.html','My Registrations','list'],['/student/pass.html','My Pass','qr'],['/student/my-schedule.html','My Schedule','calendar'],['/student/my-team.html','My Team','team'],['/student/submissions.html','Submissions','file'],['/student/announcements.html','Announcements','bell'],['/student/student-results.html','Results & Certificates','award']],
  admin:[['/admin/admin-dashboard.html','Dashboard','dashboard'],['/admin/participants.html','Participants','users'],['/admin/registrations.html','Registrations','list'],['/admin/admin-events.html','Event Management','calendar'],['/admin/payments.html','Payments','card'],['/admin/hackathon.html','Hackathon','trophy'],['/admin/attendance.html','Attendance','scan'],['/admin/admin-announcements.html','Announcements','bell'],['/admin/reports.html','Reports','chart']],
  judge:[['/judge/judge-dashboard.html','Dashboard','dashboard'],['/judge/assigned-entries.html','Assigned Entries','list'],['/judge/evaluation.html','Evaluation Form','file'],['/judge/evaluation-history.html','Evaluation History','clock']]
};
function portalShell(role,user) {
  const page=document.body.dataset.page||''; const nav=PORTAL_NAV[role]||[];
  const side=$('#portal-sidebar'); if(side) side.innerHTML=`<div class="sidebar-brand">${brand()}<button class="icon-btn mobile-only" onclick="document.querySelector('.sidebar').classList.remove('open')">${icon('close',20)}</button></div><div class="role-chip">${role} portal</div><nav>${nav.map(n=>`<a href="${n[0]}" class="${page===n[0].replace('.html','')?'active':''}">${icon(n[2],17)} ${n[1]}</a>`).join('')}</nav><div class="sidebar-foot"><a href="/index.html">${icon('home',17)} Public site</a><button onclick="Auth.logout()">${icon('logout',17)} Sign out</button></div>`;
  const top=$('#portal-top'); if(top) top.innerHTML=`<button class="icon-btn mobile-only" onclick="document.querySelector('.sidebar').classList.add('open')">${icon('menu',22)}</button><div><span>Signed in as</span><strong>${esc(user.name)}</strong></div><a class="btn btn-outline btn-sm" href="/index.html">View site</a>`;
}

document.addEventListener('DOMContentLoaded',()=>{
  const portal=document.body.dataset.portal;
  if(portal){ const user=Auth.require(portal); if(!user) return; portalShell(portal,user); }
  else {
    const h=$('#site-header'); if(h) h.innerHTML=publicHeader();
    const f=$('#site-footer'); if(f) f.innerHTML=footer();
  }
  const toggle=$('#navToggle'); if(toggle) toggle.onclick=()=>{$('#mainNav').classList.toggle('open'); toggle.innerHTML=icon($('#mainNav').classList.contains('open')?'close':'menu',22)};
});
