const $=s=>document.querySelector(s),el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pauseOthers=v=>document.querySelectorAll('video.player').forEach(o=>o!==v&&o.pause());
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');

for(const c of CHAPTERS){
  const v=el('video',{src:`assets/video/loop-${c.id}.mp4`,poster:`assets/posters/loop-${c.id}.jpg`,muted:true,loop:true,playsInline:true,autoplay:!calm,preload:'metadata'});
  const a=el('a',{href:'#reel'},v,el('span',{textContent:c.label}));
  a.onclick=()=>jump(c); $('#strip').append(a);
  const b=el('button',{type:'button',onclick:()=>jump(c)},c.label,el('span',{textContent:mmss(c.t)}));
  c.btn=b; $('#chapters').append(el('li',{},b));
}
const reel=$('#reelv');
function jump(c){const go=()=>{reel.currentTime=c.t;reel.play().catch(()=>{})};reel.readyState?go():(reel.addEventListener('loadedmetadata',go,{once:true}),reel.load())}
reel.addEventListener('timeupdate',()=>{const cur=CHAPTERS.filter(c=>c.t<=reel.currentTime+.05).pop();CHAPTERS.forEach(c=>c.btn.setAttribute('aria-current',c===cur))});
reel.addEventListener('play',()=>pauseOthers(reel));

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
