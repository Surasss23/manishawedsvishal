const intro=document.getElementById('intro'),openButton=document.getElementById('openInvite');
// Always start at the top and prevent the page behind the intro from scrolling.
const root=document.documentElement;root.style.scrollBehavior='auto';window.scrollTo(0,0);root.style.scrollBehavior='';document.body.classList.add('intro-locked');
const audio=document.getElementById('weddingMusic'),musicToggle=document.getElementById('musicToggle'),musicLabel=document.getElementById('musicLabel');
audio.volume=.18;
function syncMusic(){const playing=!audio.paused;musicToggle.classList.toggle('playing',playing);musicLabel.textContent=playing?'MUSIC ON':'PLAY MUSIC';musicToggle.setAttribute('aria-label',playing?'Pause wedding music':'Play wedding music');}
async function startMusic(){try{await audio.play();}catch(e){/* Browser may require another tap; the music control remains available. */}syncMusic();}
musicToggle.addEventListener('click',async()=>{if(audio.paused){await startMusic();}else{audio.pause();syncMusic();}});
openButton.addEventListener('click',()=>{root.style.scrollBehavior='auto';window.scrollTo({top:0,left:0,behavior:'instant'});document.body.classList.remove('intro-locked');intro.classList.add('opening');startMusic();window.setTimeout(()=>{intro.classList.add('hidden');root.style.scrollBehavior='';},900);window.setTimeout(()=>intro.remove(),2300);});
const target=new Date('2027-01-29T19:00:00+05:30').getTime();
function updateCountdown(){const diff=Math.max(0,target-Date.now()),units={days:86400000,hours:3600000,minutes:60000,seconds:1000};let rem=diff;for(const [id,size] of Object.entries(units)){const el=document.getElementById(id);if(el){el.textContent=String(Math.floor(rem/size)).padStart(2,'0');rem%=size;}}}
updateCountdown();setInterval(updateCountdown,1000);
// Downloadable calendar invitation; wedding ceremony starts at Jai Mala (7 PM IST).
document.getElementById('calendarButton').addEventListener('click',()=>{
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Manisha Weds Vishal//Wedding Invitation//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:manisha-weds-vishal-20270129@wedding-invitation','DTSTAMP:20261209T000000Z','DTSTART;TZID=Asia/Kolkata:20270129T190000','DTEND;TZID=Asia/Kolkata:20270130T003000','SUMMARY:Manisha Weds Vishal Marriage','DESCRIPTION:Jai Mala at 7:00 PM, Dinner at 8:00 PM and Shubh Vivah / Pheras at 11:00 PM. We look forward to celebrating with you!','LOCATION:Rustic Vogue Resort, Keesara, Shamirpet-Keesara Road, Medchal-Malkajgiri, Telangana 501301','END:VEVENT','END:VCALENDAR'].join('\r\n');
 const blob=new Blob([ics],{type:'text/calendar;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Manisha-Weds-Vishal-Marriage.ics';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
});
// Realistic gold foil scratch surface and soft brush reveal.
const canvas=document.getElementById('scratchCanvas'),card=document.getElementById('scratchCard'),hint=document.getElementById('scratchHint');
if(canvas&&card){const ctx=canvas.getContext('2d');let drawing=false,revealed=false,strokeCount=0;
function sizeCanvas(){const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const g=ctx.createLinearGradient(0,0,r.width,r.height);g.addColorStop(0,'#fff0b9');g.addColorStop(.18,'#c99d4e');g.addColorStop(.38,'#f4dda0');g.addColorStop(.6,'#ad7b32');g.addColorStop(.82,'#e8c77c');g.addColorStop(1,'#9b6b2d');ctx.globalCompositeOperation='source-over';ctx.fillStyle=g;ctx.fillRect(0,0,r.width,r.height);
 const rand=(a,b)=>a+Math.random()*(b-a);for(let i=0;i<650;i++){ctx.fillStyle=Math.random()>.5?'rgba(255,255,255,.14)':'rgba(91,54,15,.10)';ctx.beginPath();ctx.arc(rand(0,r.width),rand(0,r.height),rand(.25,1.2),0,Math.PI*2);ctx.fill();}
 ctx.strokeStyle='rgba(255,247,216,.6)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(r.width*.25,r.height*.31);ctx.quadraticCurveTo(r.width*.5,r.height*.12,r.width*.75,r.height*.31);ctx.stroke();ctx.globalCompositeOperation='destination-out';}
function pt(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
function rub(e){if(!drawing||revealed)return;const p=pt(e);ctx.globalCompositeOperation='destination-out';ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=42;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+.01,p.y+.01);ctx.stroke();strokeCount++;if(strokeCount%9===0)checkProgress();}
function checkProgress(){const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;let clear=0,total=0;for(let i=3;i<pixels.length;i+=64){total++;if(pixels[i]<30)clear++;}if(clear/total>.38)reveal();}
function flowers(){const glyphs=['✿','❀','✾','✽'];for(let i=0;i<44;i++){const el=document.createElement('span');el.className='petal';el.textContent=glyphs[i%glyphs.length];el.style.left=Math.random()*100+'vw';el.style.setProperty('--drift',(Math.random()*170-85)+'px');el.style.fontSize=(12+Math.random()*17)+'px';el.style.animationDuration=(4.5+Math.random()*4)+'s';el.style.animationDelay=(Math.random()*.9)+'s';el.style.color=i%3===0?'#fff':'#b99acb';document.body.appendChild(el);setTimeout(()=>el.remove(),9500);}}
function reveal(){if(revealed)return;revealed=true;card.classList.add('revealed');hint.textContent='29 January 2027 — save the date. We cannot wait to celebrate with you!';flowers();}
canvas.addEventListener('pointerdown',e=>{if(revealed)return;drawing=true;canvas.setPointerCapture(e.pointerId);rub(e);});
canvas.addEventListener('pointermove',e=>{if(!drawing)return;const p=pt(e);ctx.globalCompositeOperation='destination-out';ctx.lineCap='round';ctx.lineWidth=42;ctx.lineTo(p.x,p.y);ctx.stroke();ctx.beginPath();ctx.moveTo(p.x,p.y);strokeCount++;if(strokeCount%9===0)checkProgress();});
canvas.addEventListener('pointerup',()=>{drawing=false;checkProgress();});canvas.addEventListener('pointercancel',()=>drawing=false);sizeCanvas();window.addEventListener('resize',()=>{if(!revealed)sizeCanvas();});
}
