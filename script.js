const START_DATE = '';

const PHOTOS = [
  {src:'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/JK5ubtQRgoocrqxPctjcRiFfn4g', cap:'你抱着花、比着心，把那个冬夜都点亮了'},
  {src:'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/ZNqIb03DuoqH46xIsUzc7JiHn0g', cap:'你的笑，是我见过最温暖的光'},
  {src:'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/SAksbdCl4oSly4xTU4Ic5ZpYnYc', cap:'靠近你的那一步，心跳就漏了一拍'},
  {src:'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/MfEMbKv5UoSNL7xwTfscnRhFn1b', cap:'想一直这样，站在你身边'},
  {src:'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/IGEGbsjuEoCnOPxTjUecYvfXnRc', cap:'黄昏、湖水，还有刚刚好的我们'},
  {src:'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/ATdlbDSBMoQo1ExdOghctE4Pnbe', cap:'往后的每个黄昏，都想和你一起看'}
];

const LETTER = '以前总觉得，日子不过是日历上一页页翻过去。\n直到遇见你，才发现原来每一天都值得被认真记住。\n一起走过的路、看过的雪、吹过的晚风，\n都成了我最舍不得删掉的收藏。\n今天，我想把这些，重新讲给你听。';

const SWEET = [
  '你的笑，是我一整天的电量',
  '和你在一起，再普通的日子也会发光',
  '遇见你，是我最幸运的意外',
  '我想把余生的温柔，都攒下来给你',
  '你在，我就有满格的勇气',
  '往后的路，我想牵着你慢慢走',
  '喜欢你这件事，我从来没想过敷衍',
  '这辈子最想完成的事，就是好好爱你'
];

const PROMISE = '如果这段时间我让你难过了，对不起。\n但有一件事，我从没变过——\n你是我最想好好珍惜的人。\n往后的日子，我会更认真、更细心，\n把喜欢和在意，都落到实处。';

const SIGN = '—— 永远爱你的我';

const splash = document.getElementById('splash');
const main = document.getElementById('main');
document.getElementById('openBtn').addEventListener('click', enter);

function enter(){
  splash.classList.add('hide');
  main.classList.add('show');
  startAmbient();
  typeLetter();
  setTimeout(renderGallery, 400);
  setTimeout(renderCounter, 500);
  setTimeout(()=>{ document.getElementById('promiseText').textContent = PROMISE; }, 600);
  document.getElementById('endNote').textContent = SIGN;
}

function typeLetter(){
  const el = document.getElementById('letterText');
  const cursor = document.getElementById('cursor');
  let i = 0;
  el.textContent = '';
  const timer = setInterval(()=>{
    i++;
    el.textContent = LETTER.slice(0, i);
    if(i >= LETTER.length){
      clearInterval(timer);
      setTimeout(()=>{ cursor.style.display = 'none'; }, 1200);
    }
  }, 46);
}

function renderGallery(){
  const g = document.getElementById('gallery');
  g.innerHTML = '';
  PHOTOS.forEach(p=>{
    const fig = document.createElement('figure');
    const img = document.createElement('img');
    img.src = p.src; img.alt = p.cap; img.loading = 'lazy';
    const cap = document.createElement('figcaption');
    cap.textContent = p.cap;
    fig.appendChild(img); fig.appendChild(cap);
    fig.addEventListener('click', ()=>openLightbox(p));
    g.appendChild(fig);
  });
}

function openLightbox(p){
  document.getElementById('lbImg').src = p.src;
  document.getElementById('lbCap').textContent = p.cap;
  document.getElementById('lightbox').classList.add('show');
}
function closeLightbox(){
  document.getElementById('lightbox').classList.remove('show');
}
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lightbox').addEventListener('click', function(e){
  if(e.target === this) closeLightbox();
});

const bigHeart = document.getElementById('bigHeart');
const sweetLine = document.getElementById('sweetLine');
let idx = -1;
bigHeart.addEventListener('click', ()=>{
  idx = (idx + 1) % SWEET.length;
  sweetLine.textContent = SWEET[idx];
  bigHeart.classList.remove('pop');
  void bigHeart.offsetWidth;
  bigHeart.classList.add('pop');
  burst(window.innerWidth/2, window.innerHeight/2, 8);
});

function renderCounter(){
  const num = document.getElementById('daysNum');
  const label = document.getElementById('daysLabel');
  if(START_DATE){
    const start = new Date(START_DATE + 'T00:00:00');
    const days = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
    num.textContent = days;
    label.textContent = '这是我们在一起的 · 第 ' + days + ' 天';
  }else{
    num.textContent = '♡';
    label.textContent = '从遇见你的那天起，就没想过和别人走完余生';
  }
}

document.getElementById('loveBtn').addEventListener('click', ()=>{
  burst(window.innerWidth/2, window.innerHeight/2, 26);
  const note = document.getElementById('endNote');
  note.textContent = '这一次，换我用一辈子来爱你 ♡';
});

const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');
let W, H, hearts = [];
const HEART_GLYPHS = ['❤','💗','💕','🌸','✨'];
function resize(){ W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
addEventListener('resize', resize); resize();

function mkHeart(x, y, scale){
  return {
    x, y, scale: scale || (0.6 + Math.random()*1.2),
    vy: -(0.4 + Math.random()*0.9),
    vx: (Math.random()-.5)*0.5,
    glyph: HEART_GLYPHS[(Math.random()*HEART_GLYPHS.length)|0],
    life: 1, rot: (Math.random()-.5)*0.6, vr: (Math.random()-.5)*0.02
  };
}
function startAmbient(){
  setInterval(()=>{
    if(hearts.length < 40) hearts.push(mkHeart(Math.random()*W, H + 30));
  }, 380);
}
function burst(x, y, n){
  for(let i=0;i<n;i++){
    const a = Math.random()*Math.PI*2, d = 30 + Math.random()*70;
    const h = mkHeart(x + Math.cos(a)*d, y + Math.sin(a)*d);
    h.vx = Math.cos(a)*(1+Math.random()*2);
    h.vy = Math.sin(a)*(1+Math.random()*2) - 1;
    hearts.push(h);
  }
}
addEventListener('pointerdown', e=>{ burst(e.clientX, e.clientY, 6); });

function loop(){
  ctx.clearRect(0,0,W,H);
  for(let i=hearts.length-1;i>=0;i--){
    const h = hearts[i];
    h.x += h.vx; h.y += h.vy; h.vy -= 0.006; h.rot += h.vr; h.life -= 0.006;
    if(h.life <= 0 || h.y < -60){ hearts.splice(i,1); continue; }
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.rotate(h.rot);
    ctx.globalAlpha = Math.max(0, h.life);
    ctx.font = (26 * h.scale) + 'px serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(h.glyph, 0, 0);
    ctx.restore();
  }
  requestAnimationFrame(loop);
}
loop();
