document.documentElement.classList.add('js');
const S={Languages:'C,C++,Java,Python,JavaScript,SQL',Web:'HTML5,CSS3,JavaScript,React',"AI and data":'Machine learning basics,Computer vision,Depth estimation,Matplotlib',Hardware:'PYNQ-Z2,Xilinx Vivado,FPGA,IoT basics',Core:'Data structures and algorithms,OOP,Databases,Problem solving,Git,GitHub,VS Code'};
for(const k in S){const b=document.createElement('button');b.className='btn';b.textContent=k;b.onclick=()=>{for(const c of ch.children){c.classList.toggle('on',c==b);c.setAttribute('aria-pressed',c==b)}sk.innerHTML=S[k].split(',').map((s,i)=>`<span style="animation-delay:${i*60}ms">${s}</span>`).join('')};ch.append(b)}
ch.firstChild.click();
const q=(x,c,n)=>document.querySelectorAll(x).forEach((e,i)=>{e.classList.add('r');c&&e.classList.add(c);e.style.setProperty('--i',n?i%n:0)});
q('h2');q('.stats div','z',4);q('.row','l',4);q('footer p, footer .btn','z',4);q('#ch','g');
document.querySelectorAll('.p').forEach((p,i)=>{p.children[0].classList.add('r',i%2?'g':'l');p.children[1].classList.add('r',i%2?'l':'g')});
const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting)x.target.classList.add('in');else if(x.boundingClientRect.top>0)x.target.classList.remove('in')}),{threshold:.1});document.querySelectorAll('.r').forEach(e=>io.observe(e));
addEventListener('scroll',()=>bar.style.transform=`scaleX(${scrollY/(document.body.scrollHeight-innerHeight)})`,{passive:true});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('[data-n]').forEach(e=>{const n=+e.dataset.n,d=n%1?2:0,t0=performance.now();(function f(t){const p=Math.max(0,Math.min(1,(t-t0)/1200));e.textContent=(n*(1-(1-p)**3)).toFixed(d);p<1&&requestAnimationFrame(f)})(t0)});

const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('h2').forEach(h=>{h.setAttribute('aria-label',h.textContent);h.innerHTML=h.textContent.split(' ').map((t,i)=>`<span aria-hidden="true" style="--w:${i}">${t}</span>`).join(' ')});
const g=bg.getContext('2d'),N=innerWidth<700?800:1600,rnd=()=>Math.random()*2-1;
const shapes=[
()=>[rnd()*1.8,rnd()*1.4,rnd()*1.5],
i=>{const y=1-2*i/N,r=Math.sqrt(1-y*y),t=i*2.4;return[r*Math.cos(t),y,r*Math.sin(t)]},
i=>[rnd()*1.3,rnd()*.75,[-.45,0,.45][i%3]],
i=>{const c=Math.ceil(Math.sqrt(N)),x=(i%c)/c*3-1.5,z=(i/c|0)/c*3-1.5;return[x,Math.sin(x*3+z*2)*.3,z]},
i=>{const u=Math.random()*6.283,v=Math.random()*6.283;return[(1+.3*Math.cos(v))*Math.cos(u),(1+.3*Math.cos(v))*Math.sin(u),.3*Math.sin(v)]}];
const T=shapes.map(f=>Array.from({length:N},(_,i)=>f(i))),P=T[0].map(v=>[...v]),secs=[null,null,work,skills,certs,contact];
let W,H,cur=0,px=0,py=0;
const size=()=>{W=bg.width=innerWidth;H=bg.height=innerHeight};size();addEventListener('resize',()=>{size();still&&draw(0)});
addEventListener('pointermove',e=>{px=e.clientX/W-.5;py=e.clientY/H-.5});
function pick(){const y=H*.55,top=e=>e.getBoundingClientRect().top;cur=top(contact)<y?4:top(certs)<y?1:top(skills)<y?3:top(work)<y?2:scrollY>H*.5?1:0;bg.style.opacity=scrollY>H*.5?.45:1;const d=4+Math.min(scrollY/40,14);nm.style.setProperty('--d',d+px*10+'px')}
addEventListener('scroll',pick,{passive:true});pick();
function draw(t){g.clearRect(0,0,W,H);const a=t/9000+px*.8,c=Math.cos(a),n=Math.sin(a),R=Math.min(W*.42,H*.42);
for(let i=0;i<N;i++){const q=P[i],o=T[cur][i];for(let k=0;k<3;k++)q[k]+=(o[k]-q[k])*(still?1:.04);
const x=q[0]*c-q[2]*n,z=q[0]*n+q[2]*c,f=2.8/(3.4+z),X=W/2+x*R*f,Y=H/2+(q[1]+z*py*.3)*R*f,d=(z+.3)*4,r=f*1.8;
const dx=X-mx,dy=Y-my,h=dx*dx+dy*dy;let ox=0,oy=0;if(h<14400){const m=(1-h/14400)*.6;ox=dx*m;oy=dy*m}
g.globalAlpha=.6;g.save();g.translate(ox,oy);g.fillStyle='#ff4d45';g.fillRect(X-d,Y,r,r);g.fillStyle='#22d3e6';g.fillRect(X+d,Y,r,r);g.restore()}
still||requestAnimationFrame(draw)}
draw(0);
if(!still){let n=0;const u=setInterval(()=>{n+=5;load.textContent=n+'%';if(n>=100){clearInterval(u);load.classList.add('done')}},30)}
var mx,my;
if(!still&&matchMedia('(pointer:fine)').matches){const [dot,ring]=['dot','ring'].map(id=>{const e=document.createElement('div');e.id=id;e.className='cur';e.setAttribute('aria-hidden','true');document.body.append(e);return e});let x=0,y=0;
addEventListener('pointermove',e=>{if(mx===undefined){x=e.clientX;y=e.clientY}mx=e.clientX;my=e.clientY;document.documentElement.classList.add('fine');dot.style.opacity=ring.style.opacity=1;dot.style.translate=mx+'px '+my+'px';ring.classList.toggle('hot',!!e.target.closest('a,button,input'))});
document.documentElement.addEventListener('pointerleave',()=>{dot.style.opacity=ring.style.opacity=0;mx=my=undefined});
(function f(){if(mx!==undefined){x+=(mx-x)*.18;y+=(my-y)*.18;ring.style.translate=x+'px '+y+'px'}requestAnimationFrame(f)})()}