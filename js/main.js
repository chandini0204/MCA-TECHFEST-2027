(function(){
const path=location.pathname;
const isRoot=path.endsWith('/index.html')||path.endsWith('/');
const isNestedPortal=/\/(student|admin)\//.test(path);
const publicPrefix=isRoot?'pages/':(isNestedPortal?'../pages/':'');
const homePath=isRoot?'index.html':'../index.html';
const assetPrefix=isRoot?'assets/':(isNestedPortal?'../assets/':'../assets/');
const root=document.getElementById('site-header');
if(root){
const links=[['Home',homePath],['About',publicPrefix+'about.html'],['Events',publicPrefix+'events.html'],['Schedule',publicPrefix+'schedule.html'],['Prizes',publicPrefix+'prizes.html'],['Rules',publicPrefix+'rules.html'],['Sponsors',publicPrefix+'sponsors.html'],['Contact',publicPrefix+'contact.html']];
root.innerHTML=`<div class="container nav"><a class="brand" href="${homePath}"><img class="brand-logo" src="${assetPrefix}images/mca-techfest-logo.svg" alt="MCA TECHFEST logo"><span>MCA <b style="color:var(--cyan)">TECHFEST</b> 2027</span></a><button class="menu-toggle" id="menuToggle" aria-label="Toggle navigation">☰</button><nav class="nav-links" id="navLinks">${links.map(([n,u])=>`<a href="${u}">${n}</a>`).join('')}</nav><div class="nav-actions"><a class="btn ghost small" href="${publicPrefix}login.html">Sign In</a><a class="btn small" href="${publicPrefix}signup.html">Sign Up</a></div></div>`;
document.getElementById('menuToggle').onclick=()=>document.getElementById('navLinks').classList.toggle('open');
}
const footer=document.getElementById('site-footer');
if(footer)footer.innerHTML=`<footer class="footer"><div class="container"><div class="footer-grid"><div><a class="brand" href="${homePath}"><img class="brand-logo" src="${assetPrefix}images/mca-techfest-logo.svg" alt="MCA TECHFEST logo">MCA TECHFEST 2027</a><p class="muted">Innovate for Sustainability — Empowering Technology for a Better Future.</p></div><div><b>Explore</b><a href="${publicPrefix}events.html">Events</a><a href="${publicPrefix}schedule.html">Schedule</a><a href="${publicPrefix}prizes.html">Prizes</a><a href="${publicPrefix}rules.html">Rules</a></div><div><b>Participant</b><a href="${publicPrefix}signup.html">Create account</a><a href="${publicPrefix}login.html">Student login</a><a href="${publicPrefix}contact.html">Contact</a></div></div><div class="footer-bottom">© 2027 MCA TECHFEST. Official details will be updated by the organizing team.</div></div></footer>`;
})();
