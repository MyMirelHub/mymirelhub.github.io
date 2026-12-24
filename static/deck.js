{
const cx=300,cy=320,J=[['koodoo','Koodoo 2019'],['igs','Intelligent Growth Solutions 2020'],['teamwork','Teamwork 2022'],['squiz','Squiz 2022'],['pgs','PGS / TGS 2023'],['diagrid','Diagrid 2025']];
const draw=(el,T,side,now)=>{const P=el.id;
const ring=(R,r)=>`M${cx-R} ${cy}a${R} ${R} 0 1 1 ${2*R} 0a${R} ${R} 0 1 1 ${-2*R} 0M${cx-r} ${cy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
let s=`<rect x="10" y="26" width="700" height="604" rx="26" fill="var(--edge)"/><rect x="10" y="10" width="700" height="604" rx="26" fill="var(--plinth)"/><circle cx="${cx+8}" cy="${cy+12}" r="284" fill="#150a26" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="282" fill="#0b0514"/>`;
T.forEach(([id,n],i)=>{const R=272-i*31,r=R-28,m=R-20;
let g='';for(let k=1;k<4;k++)g+=`<circle cx="${cx}" cy="${cy}" r="${R-k*7}" fill="none" stroke="#fff" stroke-opacity=".07"/>`;
s+=`<a class="trk" href="#${id}" aria-label="${n}"><path class="g" fill-rule="evenodd" fill="${id==now?'var(--now)':'#150a26'}" d="${ring(R,r)}"/>${g}<path id="${P}${i}" fill="none" d="M${cx-m} ${cy}a${m} ${m} 0 0 1 ${2*m} 0"/><text text-anchor="middle"><textPath href="#${P}${i}" startOffset="50%">${n}</textPath></text></a>`});
s+=`<g pointer-events="none" fill="#fff" opacity=".07"><path d="M${cx} ${cy}L70 160A280 280 0 0 1 130 97Z"/><path d="M${cx} ${cy}L530 480A280 280 0 0 1 470 543Z"/></g>
<a class="lbl" href="#side-${side=='Side A'?'b':'a'}" aria-label="Flip the record"><circle cx="${cx}" cy="${cy}" r="84" fill="var(--lab)"/><circle cx="${cx}" cy="${cy}" r="76" fill="none" stroke="#150a26" stroke-width="2"/><g fill="#150a26" text-anchor="middle" style="font-family:var(--disp),sans-serif"><text x="${cx}" y="${cy-28}" font-size="22" font-weight="700">Mirel</text><text x="${cx}" y="${cy+44}" font-size="17" font-weight="500">${side}</text></g></a><circle cx="${cx}" cy="${cy}" r="8" fill="#fff3e8"/>
<g pointer-events="none"><circle cx="640" cy="100" r="46" fill="#150a26"/><circle cx="640" cy="100" r="30" fill="#d9d5e6"/><path d="M646 108V330L432 420" transform="translate(6 10)" fill="none" stroke="#150a26" stroke-opacity=".3" stroke-width="13" stroke-linejoin="round"/><path d="M640 60V330L426 420" fill="none" stroke="#d9d5e6" stroke-width="13" stroke-linejoin="round"/><path d="M637 60V328" stroke="#fff" stroke-width="3"/><rect x="622" y="44" width="36" height="34" rx="6" fill="#4b3a72"/><rect x="-34" y="-15" width="56" height="30" rx="5" fill="#fff3e8" stroke="#150a26" stroke-width="3" transform="translate(420 422) rotate(-23)"/></g>
<rect x="628" y="430" width="24" height="140" rx="12" fill="#150a26"/><rect x="614" y="484" width="52" height="22" rx="5" fill="#fff3e8" stroke="#150a26" stroke-width="3"/><circle cx="52" cy="572" r="24" fill="#150a26"/><circle cx="52" cy="572" r="15" fill="var(--lab)"/>`;
el.innerHTML=s};
const a=document.getElementById('deck'),b=document.getElementById('deckb');
if(a)draw(a,J,'Side A','diagrid');
if(b){const M=[...document.querySelectorAll('.mix')].slice(0,6).reverse().map(m=>[m.id,m.dataset.short]);draw(b,M,'Side B',M[M.length-1][0])}
// Play a mix on the page. SoundCloud is only loaded after a click. Without the player, the link opens SoundCloud.
if(/\.github\.io$|^localhost$/.test(location.hostname))document.querySelectorAll('.mix>a').forEach(l=>l.addEventListener('click',e=>{
if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();const f=document.createElement('iframe');
f.title=l.dataset.title+' on SoundCloud';f.allow='autoplay; encrypted-media';f.src='https://w.soundcloud.com/player/?visual=true&auto_play=true&url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F'+l.dataset.track;
l.replaceWith(f);f.focus()}));
// Turn the page over like a record. Links to anything on the other side flip it first.
const R=document.documentElement;
if(R.hasAttribute('data-home')){
const B=document.body,find=h=>h.length>1?document.getElementById(decodeURIComponent(h.slice(1))):null,
sideOf=t=>{const s=t&&t.closest('.side');return s?s.id.slice(-1):null},
end=a=>Promise.race([a.finished,new Promise(r=>setTimeout(r,450))]),calm=matchMedia('(prefers-reduced-motion:reduce)');let busy=false;
const jump=t=>{if(!t||t.classList.contains('side'))scrollTo({top:0,behavior:'instant'});else t.scrollIntoView({behavior:'instant'})};
const mark=()=>document.querySelectorAll('.sw a').forEach((a,i)=>{if('ab'[i]==R.dataset.side)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
const half=(from,to,ease)=>{B.style.transformOrigin=`50% ${scrollY+innerHeight/2}px`;
return B.animate([from,to].map(d=>({transform:`perspective(1600px) rotateY(${d}deg) scale(${d?.86:1})`})),{duration:260,easing:ease,fill:'forwards'})};
const flip=async(side,t,push)=>{if(busy)return;busy=true;const dir=side=='b'?1:-1;let x,y;
try{if(!calm.matches){R.classList.add('turning');x=half(0,90*dir,'ease-in');await end(x)}
R.dataset.side=side;mark();
if(push!=null)history.pushState(null,'',push);jump(t);
if(!calm.matches){y=half(-90*dir,0,'ease-out');x.cancel();await end(y)}
}finally{x&&x.cancel();y&&y.cancel();B.style.transformOrigin='';R.classList.remove('turning');busy=false}
const f=document.activeElement;if(!f||f==B||!f.offsetParent&&!f.closest('svg')||f.closest('.side')){const s=document.getElementById('side-'+side);s.tabIndex=-1;s.focus({preventScroll:true})}};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
const h=a.getAttribute('href'),t=find(h),s=sideOf(t);if(!s)return;
if(s!=R.dataset.side){e.preventDefault();flip(s,t,h)}else if(t.classList.contains('side')){e.preventDefault();scrollTo({top:0})}});
addEventListener('popstate',()=>{const t=find(location.hash),s=sideOf(t)||(location.hash?R.dataset.side:'a');if(s!=R.dataset.side)flip(s,t)});
const t0=find(location.hash),s0=sideOf(t0);if(s0){R.dataset.side=s0;jump(t0)}mark();
}
}
