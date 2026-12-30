'use strict';
const data=[{"kn":"WEB","t":"网站项目","d":"这里会放网站截图与可访问的演示链接，方便直接体验。","fmt":"截图 / 在线演示"},{"kn":"FILM","t":"影像作品","d":"这里会放视频封面和可播放的成片，配一段简短介绍。","fmt":"视频封面 / 播放"},{"kn":"IMAGE","t":"图片作品","d":"这里会放图片组，可逐张查看，也可以按系列展示。","fmt":"单图 / 图集"}];
const reader=document.querySelector('#reader');
let last=null;
for(const button of document.querySelectorAll('[data-project]'))button.addEventListener('click',()=>{
 const project=data[Number(button.dataset.project)];
 if(!project)return;
 last=button;
 document.querySelector('#reader-title').textContent=project.t;
 document.querySelector('#reader-label').textContent=project.kn;
 document.querySelector('#reader-copy').textContent=project.d;
 const art=button.querySelector('svg').cloneNode(true);
 for(const definition of art.querySelectorAll('[id]')){
  const prior=definition.id;definition.id='reader-'+prior;
  for(const node of art.querySelectorAll('[fill]')){
   if(node.getAttribute('fill')==='url(#'+prior+')')node.setAttribute('fill','url(#'+definition.id+')');
  }
 }
 document.querySelector('#reader-art').replaceChildren(art);
 reader.showModal();
});
reader.querySelector('.close').addEventListener('click',()=>reader.close());
reader.addEventListener('click',e=>{if(e.target===reader)reader.close();});
reader.addEventListener('close',()=>last?.focus());

