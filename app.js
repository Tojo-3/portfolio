const $=s=>document.querySelector(s),el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pauseOthers=v=>document.querySelectorAll('video.player').forEach(o=>{if(o!==v&&!o.paused){o.pause();if(o.id==='reelv')held=true}});
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');

for(const c of STYLES){
  const v=el('video',{src:`assets/video/loop-${c.id}.mp4`,poster:`assets/posters/loop-${c.id}.jpg`,muted:true,loop:true,playsInline:true,autoplay:!calm,preload:'metadata'});
  $('#strip').append(el('div',{},v,el('span',{textContent:c.label})));
}
// showreel: plays muted in a loop while on screen, browsers only allow sound after a click
const reel=$('#reelv'),sound=$('#sound');
let held=calm; if(calm){reel.autoplay=false;reel.pause()}
new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!held&&reel.paused)reel.play().catch(()=>{})}else if(!reel.paused){reel.pause();held=false}},{threshold:.25}).observe(reel);
const label=()=>sound.hidden=!reel.muted;
sound.onclick=()=>{reel.muted=false;reel.currentTime=0;held=false;pauseOthers(reel);reel.play().catch(()=>{})};
reel.addEventListener('volumechange',()=>{label();if(!reel.muted)pauseOthers(reel)});
reel.addEventListener('play',()=>{if(!reel.muted)pauseOthers(reel)});

for(const ad of ADS){
  const full=`assets/video/${ad.id}.mp4`,n=ad.id.slice(0,2);
  const v=el('video',{className:'player',controls:true,playsInline:true,preload:'none',poster:`assets/posters/${ad.id}.jpg`,src:full});
  v.setAttribute('aria-label',ad.title); v.addEventListener('play',()=>pauseOthers(v));
  const dl=el('dl');
  for(const [k,t] of [['Goal',ad.goal],['My role',ad.role],['Tools',ad.tools],['Process',ad.process],['Result',ad.result]]) if(t) dl.append(el('dt',{textContent:k}),el('dd',{textContent:t}));
  const row=el('div'),btns=[];
  const opt=(label,src,img)=>{const b=el('button',{type:'button'},el('img',{src:img,alt:'',loading:'lazy'}),label);b.setAttribute('aria-pressed',src===full);
    b.onclick=()=>{btns.forEach(x=>x.setAttribute('aria-pressed',x===b));v.src=src;v.play().catch(()=>{})};btns.push(b);row.append(b)};
  opt('Full ad',full,`assets/posters/${ad.id}.jpg`);
  for(let h=1;h<=4;h++) opt('Hook '+h,`assets/hooks/${n}-h${h}.mp4`,`assets/posters/${n}-h${h}.jpg`);
  const art=el('article',{className:'ad'},el('div',{},v),el('div',{},el('h3',{textContent:ad.title}),el('p',{className:'meta',textContent:ad.meta}),dl,el('div',{className:'hooks'},el('h4',{textContent:'One concept, four openings'}),row)));
  ad.node=art; $('#list').append(art);
}
const fbtns=['All',...new Set(ADS.map(a=>a.style))].map(s=>{const b=el('button',{type:'button',textContent:s});b.setAttribute('aria-pressed',s==='All');
  b.onclick=()=>{fbtns.forEach(x=>x.setAttribute('aria-pressed',x===b));pauseOthers();ADS.forEach(a=>a.node.hidden=s!=='All'&&a.style!==s)};$('#filters').append(b);return b});
for(const [t,h] of LINKS) $('#links').append(el('a',{href:h,textContent:t}));
