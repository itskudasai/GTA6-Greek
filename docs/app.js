'use strict';
const items = [...document.querySelectorAll('.choices a')];
function choose(active) {
  for(const a of items) {
    if(a===active) a.setAttribute('aria-current','true');
    else a.removeAttribute('aria-current');
    document.querySelector(a.hash).hidden=a!==active;
  }
}
const current=()=>items.find(a=>a.hash===location.hash);
choose(current() || items[0]);
for (const a of items) a.addEventListener('click', e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
  e.preventDefault();
  choose(a);
  history.replaceState(null,'',a.hash);
  if(innerWidth<=830) document.querySelector(a.hash).scrollIntoView();
});
window.addEventListener('hashchange',()=>{
  const a=current();
  if(a) {choose(a);document.querySelector(a.hash).scrollIntoView();}
});
for (const btn of document.querySelectorAll('.path button')) {
  btn.hidden=false;
  btn.onclick=async()=>{
    const code=btn.previousElementSibling;
    try {
      await navigator.clipboard.writeText(code.textContent);
      btn.textContent='Αντιγράφηκε';
    } catch {
      const range=document.createRange();range.selectNodeContents(code);
      const s=window.getSelection();s.removeAllRanges();s.addRange(range);
      btn.textContent='Πατήστε Ctrl+C';
    }
    setTimeout(()=>btn.textContent='Αντιγραφή',2500);
  };
}
const input=document.querySelector('#file'),result=document.querySelector('#result');
if (window.crypto && crypto.subtle) {
  document.querySelector('#select').hidden=false;
  input.onchange=async()=>{
    const f=input.files[0];if(!f)return;
    if(f.size!==50878653){result.textContent='Διαφορετικό μέγεθος. Επίλεξε το αρχικό ενιαίο ZIP 0.8.1.';return;}
    result.textContent='Γίνεται σύγκριση…';input.disabled=true;
    try{
      const bytes=await crypto.subtle.digest('SHA-256',await f.arrayBuffer());
      const hex=Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
      result.textContent=hex===document.querySelector('#sum').textContent?'Το αρχείο ταυτίζεται με την έκδοση 0.8.1.':'Το αρχείο διαφέρει από το αρχικό ZIP 0.8.1. Έλεγξε την προέλευσή του.';
    } catch {result.textContent='Ο έλεγχος δεν ολοκληρώθηκε. Δοκίμασε ξανά.';}
    finally{input.disabled=false;}
  };
}
