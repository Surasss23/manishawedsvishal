const intro=document.getElementById('intro');
const seal=document.getElementById('openInvite');
function openInvitation(){if(intro.classList.contains('opening'))return;intro.classList.add('opening');window.setTimeout(()=>intro.classList.add('opened'),900);window.setTimeout(()=>intro.remove(),2600);}
seal.addEventListener('click',openInvitation);seal.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openInvitation();}});
const target=new Date('2027-01-29T19:00:00+05:30').getTime();
function updateCountdown(){const diff=Math.max(0,target-Date.now());const units={days:86400000,hours:3600000,minutes:60000,seconds:1000};let remainder=diff;for(const [id,size] of Object.entries(units)){const el=document.getElementById(id);if(el){el.textContent=String(Math.floor(remainder/size)).padStart(2,'0');remainder%=size;}}}
updateCountdown();setInterval(updateCountdown,1000);

// Scratch card: pointer-based scratching works with mouse, touch and stylus.
const canvas=document.getElementById('scratchCanvas'),card=document.getElementById('scratchCard'),hint=document.getElementById('scratchHint');
if(canvas&&card){const ctx=canvas.getContext('2d');let drawing=false,revealed=false,checks=0;
function sizeCanvas(){const rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalCompositeOperation='source-over';const g=ctx.createLinearGradient(0,0,rect.width,rect.height);g.addColorStop(0,'#d9c7e0');g.addColorStop(.5,'#9876ad');g.addColorStop(1,'#684879');ctx.fillStyle=g;ctx.fillRect(0,0,rect.width,rect.height);ctx.strokeStyle='rgba(255,255,255,.24)';ctx.lineWidth=1;for(let x=-rect.height;x<rect.width;x+=18){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+rect.height,rect.height);ctx.stroke();}ctx.globalCompositeOperation='destination-out';}
function point(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
function scratch(e){if(!drawing||revealed)return;const p=point(e);ctx.beginPath();ctx.arc(p.x,p.y,23,0,Math.PI*2);ctx.fill();checks++;if(checks%12===0)measureScratch();}
function measureScratch(){const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;let clear=0;for(let i=3;i<data.length;i+=32)if(data[i]===0)clear++;if(clear/(data.length/32)>.38)revealDate();}
function petals(){const symbols=['✿','❀','✾','✽'];for(let i=0;i<38;i++){const p=document.createElement('span');p.className='petal';p.textContent=symbols[Math.floor(Math.random()*symbols.length)];p.style.left=Math.random()*100+'vw';p.style.setProperty('--drift',(Math.random()*180-90)+'px');p.style.fontSize=(12+Math.random()*17)+'px';p.style.animationDuration=(4+Math.random()*4)+'s';p.style.animationDelay=(Math.random()*1.2)+'s';document.body.appendChild(p);setTimeout(()=>p.remove(),9500);}}
function revealDate(){if(revealed)return;revealed=true;card.classList.add('revealed');hint.textContent='The big day is 29 January 2027. We cannot wait to celebrate!';petals();}
canvas.addEventListener('pointerdown',e=>{if(revealed)return;drawing=true;canvas.setPointerCapture(e.pointerId);scratch(e);});
canvas.addEventListener('pointermove',scratch);canvas.addEventListener('pointerup',()=>{drawing=false;measureScratch();});canvas.addEventListener('pointercancel',()=>drawing=false);
sizeCanvas();window.addEventListener('resize',()=>{if(!revealed)sizeCanvas();});
}
