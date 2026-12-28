// Vídeos ya publicados de la serie HISTORIA DE: miniatura y enlace en la ficha del género, en lugar de la votación.
// Se añade aparte del index.html compilado; para un vídeo nuevo, añade una entrada aquí y su miniatura en /videos.
(()=>{
const V={'acid house':{id:'-FBg9JcmAp0',img:'/videos/acidhouse.jpg',t:'La HISTORIA del ACID HOUSE · El error que cambió la electrónica'}}
const en=/^\/en(\/|$)/.test(location.pathname)||document.documentElement.lang==='en'
const css=document.createElement('style')
css.textContent=`.videoDone{display:block;margin:14px 0 4px;text-decoration:none;color:inherit}
.videoDone .vk{display:flex;gap:8px;align-items:center;font:400 11px/1 var(--mono,monospace);letter-spacing:.14em;text-transform:uppercase;color:#a7cdff;margin-bottom:8px}
.videoDone .vk:before{content:"";width:7px;height:7px;border-radius:50%;background:#51e9ef;box-shadow:0 0 8px #51e9ef}
.videoDone .vt{display:block;position:relative;aspect-ratio:16/9;border:1px solid #aebeff40;overflow:hidden;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}
.videoDone img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s,filter .5s;filter:saturate(.9)}
.videoDone .vp{position:absolute;inset:0;display:grid;place-items:end start;padding:10px;background:linear-gradient(180deg,#0000 55%,#050a18cc)}
.videoDone .vp i{width:44px;height:31px;border-radius:9px;background:#0b1430cc;border:1px solid #c3c9ff80;display:grid;place-items:center;backdrop-filter:blur(6px);transition:background .3s}
.videoDone .vp i:after{content:"";border-left:13px solid #fff;border-top:8px solid #0000;border-bottom:8px solid #0000;margin-left:3px}
.videoDone .vn{display:block;font:400 13.5px/1.3 var(--mono,monospace);margin-top:8px;color:#e8ecff}
.videoDone:hover img{transform:scale(1.04);filter:saturate(1.1)}.videoDone:hover .vp i{background:#6e6dc5}
.info .vote.videoHidden{display:none}`
document.head.appendChild(css)
const put=()=>{
  const info=document.querySelector('.info');if(!info)return
  const body=info.querySelector('.body'),h2=body&&body.querySelector('h2')
  const v=h2&&V[h2.textContent.trim().toLowerCase()]
  const old=info.querySelector('.videoDone'),vote=info.querySelector('.vote')
  if(!v){old&&old.remove();vote&&vote.classList.remove('videoHidden');return}
  if(vote)vote.classList.add('videoHidden')
  if(old&&old.dataset.id===v.id)return
  old&&old.remove()
  const a=document.createElement('a')
  a.className='videoDone';a.dataset.id=v.id;a.href='https://youtu.be/'+v.id;a.target='_blank';a.rel='noopener'
  a.innerHTML=`<span class="vk">${en?'Video out now · HISTORIA DE':'Vídeo publicado · HISTORIA DE'}</span><span class="vt"><img src="${v.img}" alt="" loading="lazy"><span class="vp"><i></i></span></span><span class="vn"></span>`
  a.querySelector('.vn').textContent=v.t
  const at=body.querySelector('ul.facts')||body.querySelector('p.desc')||h2
  at.after(a)
}
new MutationObserver(put).observe(document.body,{childList:true,subtree:true,characterData:true})
put()
})()
