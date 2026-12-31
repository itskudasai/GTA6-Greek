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

// Keep the original image links usable even without dialog support.
const viewer = document.querySelector('#viewer');
if (viewer?.showModal) {
  const shots = [...document.querySelectorAll('.shots a')];
  const original = viewer.querySelector('#original-shot');
  const image = original.querySelector('img');
  const title = viewer.querySelector('#shot-title');
  let index = 0;
  function displayShot(n) {
    index = (n + shots.length) % shots.length;
    const shot = shots[index];
    const count = document.createElement('span');
    count.textContent = (index + 1) + ' / ' + shots.length;
    title.replaceChildren(count, shot.dataset.title);
    original.href = shot.href;
    image.alt = shot.querySelector('img').alt;
    image.src = shot.href;
  }
  shots.forEach((shot, n) => shot.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    displayShot(n);
    viewer.showModal();
  }));
  viewer.querySelector('#prev-shot').onclick = () => displayShot(index - 1);
  viewer.querySelector('#next-shot').onclick = () => displayShot(index + 1);
  viewer.querySelector('#close-shot').onclick = () => viewer.close();
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') displayShot(index + 1);
    if (event.key === 'ArrowLeft') displayShot(index - 1);
  });
  let start;
  image.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  image.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      event.preventDefault();
      displayShot(index + (dx < 0 ? 1 : -1));
    }
    start = null;
  }, {passive:false});
}
