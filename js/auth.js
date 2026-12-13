const STORE='mcaTechfestDemo';
function getStore(){return JSON.parse(localStorage.getItem(STORE)||'{"users":[],"registrations":[],"teams":[],"announcements":[]}')}
function saveStore(s){localStorage.setItem(STORE,JSON.stringify(s))}
function currentUser(){return JSON.parse(sessionStorage.getItem('mcaCurrentUser')||'null')}
function requireStudent(){if(!currentUser()){location.href='../pages/login.html';return null}return currentUser()}
document.addEventListener('DOMContentLoaded',()=>{
const signup=document.getElementById('signupForm');signup?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(signup),email=f.get('email').trim().toLowerCase(),s=getStore();if(s.users.some(u=>u.email===email)){alert('An account with this email already exists.');return}const user={id:'STU-'+Date.now(),name:f.get('name'),email,phone:f.get('phone'),college:f.get('college'),course:f.get('course'),year:f.get('year')};s.users.push({...user,password:f.get('password')});saveStore(s);alert('Demo account created. Please sign in.');location.href='login.html'});
const login=document.getElementById('loginForm');login?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(login),email=f.get('email').toLowerCase(),s=getStore(),u=s.users.find(x=>x.email===email&&x.password===f.get('password'));if(!u){alert('Account not found or password incorrect. Create an account first.');return}const {password,...safe}=u;sessionStorage.setItem('mcaCurrentUser',JSON.stringify(safe));location.href='../student/dashboard.html'});
});
