const menu = document.querySelector('.hamburger');
const nav = document.querySelector('nav');
function toggle(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')));
document.addEventListener('click',e=>{ if (!menu.contains(e.target)) toggle(false); });
document.addEventListener('keydown',e=>{ if (e.key==='Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); } });

const frame = document.querySelector('#lab');
const host = new URL(frame.src).origin;
window.addEventListener('message', event => {
  if (event.origin !== host || event.source !== frame.contentWindow) return;
  if (event.data?.type === 'caldril:height' && Number.isFinite(event.data.height)) {
    frame.height = Math.max(350,Math.min(2600,Math.ceil(event.data.height)));
  }
});
const labels = {
  compile: ['maptrace.ts','hil',"See how the compiler reads this program"],
  verify: ['maptrace.rmod','verifier','See how Caldril checks each instruction'],
  host: ['caldril-run','execution','Replay all 443 steps in Explorer']
};
const stages = document.querySelectorAll('[data-stage]');
const link = document.querySelector('#inspect-link');
stages.forEach(button=>button.addEventListener('click',()=>{
  const id = button.dataset.stage;
  for (const item of stages) item.setAttribute('aria-pressed',String(item===button));
  for (const pane of document.querySelectorAll('.pane')) pane.hidden = pane.id!==id;
  const [filename,step,label] = labels[id];
  document.querySelector('#stage-file').lastChild.nodeValue = ' '+filename;
  link.hash = step;
  link.firstChild.nodeValue = label+' ';
}));
