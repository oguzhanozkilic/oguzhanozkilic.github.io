{
const io='IntersectionObserver' in window?new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{threshold:.12}):null;
document.querySelectorAll('.rv').forEach(el=>io?io.observe(el):el.classList.add('in'));
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const co='IntersectionObserver' in window?new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){co.unobserve(e.target);const el=e.target,end=+el.dataset.n,pre=el.dataset.p||'',suf=el.dataset.s||'',fmt=v=>pre+Math.round(v).toLocaleString('en-US')+suf;if(still){el.textContent=fmt(end);continue}let t0=null;const step=t=>{t0??=t;const k=Math.min(1,(t-t0)/1400),v=end*(1-(1-k)**3);el.textContent=fmt(v);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}},{threshold:.5}):null;
document.querySelectorAll('[data-n]').forEach(el=>co&&co.observe(el));
}
