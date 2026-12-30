(()=>{'use strict';const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,fp=matchMedia('(hover:hover) and (pointer:fine)').matches,root=document.documentElement;
const bd=document.createElement('div');bd.className='kh-fx-backdrop';bd.setAttribute('aria-hidden','true');bd.innerHTML='<div class="kh-fx-grid"></div>'+[[14,12,4.8,0],[28,84,5.6,1.1],[46,22,4.2,2.2],[62,76,5.2,.7],[78,18,6,1.8],[86,68,4.6,2.9]].map(n=>`<span class="kh-circuit-node" style="top:${n[0]}%;inset-inline-start:${n[1]}%;--dur:${n[2]}s;--delay:${n[3]}s"></span>`).join('');document.body.prepend(bd);
document.querySelectorAll('.spec-chip').forEach((c,i)=>{c.style.setProperty('--bob-dur',(4.2+(i%4)*.55)+'s');c.style.setProperty('--bob-delay',(i%5)*.45+'s')});
const header=document.querySelector('header'),heads=[...document.querySelectorAll('h1,h2')];heads.forEach(h=>h.classList.add('kh-heading-sweep'));
const btn=document.createElement('button');btn.type='button';btn.className='kh-back-to-top';btn.setAttribute('aria-label','بازگشت به بالا');btn.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';btn.onclick=()=>scrollTo({top:0,behavior:rm?'auto':'smooth'});document.body.appendChild(btn);
let tick=false;const upd=()=>{const y=scrollY,max=Math.max(1,document.documentElement.scrollHeight-innerHeight);root.style.setProperty('--kh-scroll-y',y+'px');root.style.setProperty('--kh-scroll-pct',Math.min(1,y/max));if(header)header.classList.toggle('kh-header-scrolled',y>48);btn.classList.toggle('is-visible',y>420);if(!rm)heads.forEach(h=>{const r=h.getBoundingClientRect();if(r.top<innerHeight*1.1&&r.bottom>-innerHeight*.1)h.style.setProperty('--sweep-p',Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.85))))});tick=false};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
document.querySelectorAll('button:not(.kh-back-to-top),.btn,.cta,.buy-btn').forEach(el=>{el.classList.add('kh-magnetic');el.addEventListener('pointerdown',e=>{if(rm)return;const r=el.getBoundingClientRect(),s=Math.max(r.width,r.height),rp=document.createElement('span');rp.className='kh-ripple';rp.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;el.appendChild(rp);rp.addEventListener('animationend',()=>rp.remove(),{once:true})});
if(!rm&&fp){let raf=null,tx=0,ty=0;const ap=()=>{el.style.setProperty('--mag-x',tx+'px');el.style.setProperty('--mag-y',ty+'px');raf=null};el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();tx=(e.clientX-(r.left+r.width/2))*.16;ty=(e.clientY-(r.top+r.height/2))*.16;if(!raf)raf=requestAnimationFrame(ap)});el.addEventListener('pointerleave',()=>{tx=ty=0;if(!raf)raf=requestAnimationFrame(ap)})}});
if(!rm&&fp)document.querySelectorAll('.card').forEach(card=>{card.classList.add('kh-tilt');const g=document.createElement('span');g.className='kh-tilt-glare';card.appendChild(g);let raf=null,rx=0,ry=0,gx=50,gy=50,go=0;const render=()=>{card.style.setProperty('--tilt-rx',rx+'deg');card.style.setProperty('--tilt-ry',ry+'deg');card.style.setProperty('--glare-x',gx+'%');card.style.setProperty('--glare-y',gy+'%');card.style.setProperty('--glare-opacity',go);raf=null};
card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;ry=(px-.5)*9;rx=(.5-py)*9;gx=px*100;gy=py*100;go=1;if(!raf)raf=requestAnimationFrame(render)});card.addEventListener('pointerleave',()=>{rx=ry=go=0;if(!raf)raf=requestAnimationFrame(render)})});
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;io.unobserve(en.target);const el=en.target,raw=el.dataset.count||el.textContent.trim(),fa=/[۰-۹]/.test(el.textContent),norm=raw.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/,/g,''),m=norm.match(/^([^\d.-]*)([\d.-]+)(.*)$/);if(!m)return;const val=parseFloat(m[2]),dec=(m[2].split('.')[1]||'').length,fmt=n=>m[1]+n.toLocaleString(fa?'fa-IR':'en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})+m[3];if(rm){el.textContent=fmt(val);return}const t0=performance.now(),step=t=>{const p=Math.min(1,(t-t0)/1400);el.textContent=fmt(val*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.35});
document.querySelectorAll('[data-count],.stat-number,.counter').forEach(el=>io.observe(el));})();

/* GSMArena-style layout builder */
(()=>{const inArt=location.pathname.includes('/articles/')||location.pathname.includes('/categories/');const p=inArt?'../':'';
const header=document.querySelector('header .header-in');
if(header&&!document.querySelector('.gsm-search')){const s=document.createElement('label');s.className='gsm-search';s.innerHTML='<input type="search" placeholder="جست‌وجوی راهنما و محصول…" aria-label="جست‌وجو"><span>جستجو</span>';header.appendChild(s);
s.querySelector('input').addEventListener('input',e=>{const q=e.target.value.trim();document.querySelectorAll('.card').forEach(c=>c.style.display=!q||c.textContent.includes(q)?'':'none')});}
if(!document.querySelector('.gsm-nav')){const nav=document.createElement('div');nav.className='gsm-nav';nav.innerHTML=[['خانه','index.html'],['شارژر','categories/charger.html'],['فلش مموری','categories/flash.html'],['پاوربانک','categories/powerbank.html'],['هندزفری','categories/earbuds.html'],['کابل شارژ','categories/cable.html'],['ماوس بی‌سیم','categories/mouse.html'],['راهنمای خرید','articles.html'],['روش بررسی','method.html'],['دسته‌بندی‌ها','articles.html']].map(x=>`<a href="${p}${x[1]}">${x[0]}</a>`).join('');document.querySelector('header').after(nav);}
if(!document.querySelector('.gsm-wrap')){const wrap=document.createElement('div');wrap.className='gsm-wrap';const mainCol=document.createElement('div');mainCol.className='gsm-main';
const hero=document.querySelector('.hero,.mosaic'),main=document.querySelector('main');const anchor=hero||main;anchor.before(wrap);
if(hero)mainCol.appendChild(hero);if(main)mainCol.appendChild(main);wrap.appendChild(mainCol);
const side=document.createElement('aside');side.className='gsm-side';side.innerHTML=`
<div class="side-box"><div class="side-head">دسته‌بندی‌ها</div><div class="cat-grid">
<a href="${p}categories/charger.html">شارژر</a><a href="${p}categories/flash.html">فلش مموری</a>
<a href="${p}categories/powerbank.html">پاوربانک</a><a href="${p}categories/earbuds.html">هندزفری</a><a href="${p}categories/cable.html">کابل شارژ</a>
<a href="${p}categories/mouse.html">ماوس بی‌سیم</a>
<a href="${p}articles/how-to-choose-charger.html">انتخاب شارژر</a><a href="${p}articles/fake-accessories.html">تشخیص تقلبی</a></div></div>
<div class="side-box"><h3>بهترین پیشنهادهای بررسی‌شده</h3><table class="rank-table"><tr><th>#</th><th>محصول</th><th>ارزان‌تر از بازار</th></tr>
<tr><td>۱</td><td><a href="${p}articles/best-45w-charger.html">فیلیپس DLP5313 + کابل</a></td><td>۲۵٫۷٪</td></tr>
<tr><td>۲</td><td><a href="${p}articles/best-45w-charger.html">فیلیپس DLP5321</a></td><td>۱۹٫۵٪</td></tr>
<tr><td>۳</td><td><a href="${p}articles/best-45w-charger.html">فیلیپس DLP5313</a></td><td>۱۹٫۲٪</td></tr>
<tr><td>۴</td><td><a href="${p}articles/best-45w-charger.html">ایکیا SJÖSS</a></td><td>۱۵٫۴٪</td></tr></table></div>
<div class="side-box"><h3>آخرین راهنماها</h3><ul class="side-list">
<li><a href="${p}articles/mofii-m8-wireless-mouse.html">ماوس بی‌سیم مافی Mofii M8 Silent زیر ۱٫۱ میلیون تومان ارزش خرید دارد؟</a></li>
<li><a href="${p}articles/anker-a82e2-cable.html">کابل شارژ تایپ‌سی انکر A82E2 توان ۲۴۰ وات زیر ۲ میلیون تومان ارزش خرید دارد؟</a></li>
<li><a href="${p}articles/philips-dlp2552-powerbank.html">پاوربانک کوچک فیلیپس DLP2552 زیر ۲٫۴ میلیون تومان ارزش خرید دارد؟</a></li>
<li><a href="${p}articles/baseus-star-lord-30000.html">پاوربانک ۳۰۰۰۰ بیسوس STAR-LORD ارزش خرید دارد؟</a></li>
<li><a href="${p}articles/best-45w-charger.html">بهترین شارژر ۴۵ وات زیر ۲٫۵ میلیون تومان</a></li>
<li><a href="${p}articles/how-to-choose-charger.html">راهنمای انتخاب شارژر سریع</a></li>
<li><a href="${p}articles/flash-usb-guide.html">فلش مموری چقدر ظرفیت لازم دارید؟</a></li>
<li><a href="${p}articles/powerbank-guide.html">پاوربانک ۱۰۰۰۰ یا ۲۰۰۰۰؟</a></li>
<li><a href="${p}articles/earbuds-guide.html">قبل از خرید هندزفری بلوتوثی چه بدانیم؟</a></li>
<li><a href="${p}articles/fake-accessories.html">تشخیص لوازم جانبی تقلبی</a></li></ul></div>
<div class="side-box"><h3>روش بررسی ما</h3><ul class="side-list">
<li>فروشنده باید خود دیجی‌کالا باشد</li><li>قیمت با کف بازار ترب مقایسه می‌شود</li>
<li>تاریخ بررسی کنار هر قیمت نوشته می‌شود</li><li><a href="${p}method.html">جزئیات روش بررسی</a></li></ul></div>`;
wrap.appendChild(side);}})();
(()=>{document.querySelectorAll('.card').forEach(c=>{if(c.querySelector('.card-body'))return;const img=c.querySelector('img');const body=document.createElement('div');body.className='card-body';[...c.children].filter(el=>el!==img).forEach(el=>body.appendChild(el));c.appendChild(body);});})();

document.querySelectorAll("img").forEach(i=>{i.referrerPolicy="no-referrer";i.loading=i.loading||"lazy"});

/* Site search: index + live dropdown + results page */
(()=>{const inSub=location.pathname.includes('/articles/')||location.pathname.includes('/categories/');const p=inSub?'../':'';
const INDEX=[
{t:'ماوس بی‌سیم مافی Mofii M8 Silent زیر ۱٫۱ میلیون تومان ارزش خرید دارد؟',u:'articles/mofii-m8-wireless-mouse.html',k:'ماوس بی سیم مافی Mofii M8 Silent کلیک بی صدا دانگل',c:'ماوس بی‌سیم'},
{t:'کابل شارژ تایپ‌سی انکر A82E2 توان ۲۴۰ وات زیر ۲ میلیون تومان ارزش خرید دارد؟',u:'articles/anker-a82e2-cable.html',k:'کابل شارژ تایپ سی انکر A82E2 240 وات USB-C',c:'کابل شارژ'},
{t:'پاوربانک کوچک فیلیپس DLP2552 زیر ۲٫۴ میلیون تومان ارزش خرید دارد؟',u:'articles/philips-dlp2552-powerbank.html',k:'پاوربانک فیلیپس DLP2552 کوچک 4900 ظرفیت',c:'پاوربانک'},
{t:'پاوربانک ۳۰۰۰۰ بیسوس STAR-LORD ارزش خرید دارد؟',u:'articles/baseus-star-lord-30000.html',k:'پاوربانک بیسوس STAR-LORD 30000 ظرفیت سفر',c:'پاوربانک'},
{t:'بهترین شارژر ۴۵ وات زیر ۲٫۵ میلیون تومان',u:'articles/best-45w-charger.html',k:'شارژر فیلیپس ایکیا 45 وات DLP5313 SJÖSS',c:'شارژر'},
{t:'راهنمای انتخاب شارژر سریع؛ چند وات لازم دارید؟',u:'articles/how-to-choose-charger.html',k:'شارژر سریع توان وات',c:'شارژر'},
{t:'فلش مموری چقدر ظرفیت لازم دارید؟',u:'articles/flash-usb-guide.html',k:'فلش مموری ظرفیت کوئین تیم‌گروپ QUARTZ C175',c:'فلش مموری'},
{t:'پاوربانک ۱۰۰۰۰ یا ۲۰۰۰۰ میلی‌آمپر؟',u:'articles/powerbank-guide.html',k:'پاوربانک بیسوس فیلیپس ظرفیت',c:'پاوربانک'},
{t:'قبل از خرید هندزفری بلوتوثی چه بدانیم؟',u:'articles/earbuds-guide.html',k:'هندزفری بلوتوثی ناتینگ CMF Buds',c:'هندزفری'},
{t:'چطور لوازم جانبی تقلبی را تشخیص دهیم؟',u:'articles/fake-accessories.html',k:'تقلبی اصل شارژر کابل فلش',c:'راهنما'},
{t:'دسته‌بندی شارژر',u:'categories/charger.html',k:'شارژر',c:'دسته‌بندی'},
{t:'دسته‌بندی فلش مموری',u:'categories/flash.html',k:'فلش مموری',c:'دسته‌بندی'},
{t:'دسته‌بندی پاوربانک',u:'categories/powerbank.html',k:'پاوربانک',c:'دسته‌بندی'},
{t:'دسته‌بندی هندزفری بلوتوثی',u:'categories/earbuds.html',k:'هندزفری بلوتوثی',c:'دسته‌بندی'},
{t:'دسته‌بندی کابل شارژ',u:'categories/cable.html',k:'کابل شارژ تایپ سی',c:'دسته‌بندی'},
{t:'دسته‌بندی ماوس بی‌سیم',u:'categories/mouse.html',k:'ماوس بی سیم',c:'دسته‌بندی'}];
const norm=s=>s.toLowerCase().replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/ي/g,'ی').replace(/ك/g,'ک');
const find=q=>{q=norm(q.trim());if(!q)return[];return INDEX.filter(x=>norm(x.t+' '+x.k+' '+x.c).includes(q))};
const box=document.querySelector('.gsm-search');
if(box){const input=box.querySelector('input');box.style.position='relative';
const drop=document.createElement('div');drop.className='search-drop';box.appendChild(drop);
const go=()=>{const q=input.value.trim();if(q)location.href=p+'search.html?q='+encodeURIComponent(q)};
input.addEventListener('input',()=>{const r=find(input.value);drop.innerHTML=r.map(x=>`<a href="${p}${x.u}"><b>${x.t}</b><span>${x.c}</span></a>`).join('');drop.style.display=r.length?'block':'none'});
input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}});
const btn=box.querySelector('span');if(btn){btn.style.cursor='pointer';btn.addEventListener('click',go)}
document.addEventListener('click',e=>{if(!box.contains(e.target))drop.style.display='none'});}
const res=document.getElementById('search-results');
if(res){const q=new URLSearchParams(location.search).get('q')||'';document.getElementById('search-title').textContent=q?`نتایج جستجو برای «${q}»`:'نتایج جستجو';
const r=find(q);res.innerHTML=r.length?r.map(x=>`<article class="card"><span class="chip">${x.c}</span><h3><a href="${x.u}">${x.t}</a></h3><a class="more" href="${x.u}">مشاهده ←</a></article>`).join(''):'<p>نتیجه‌ای پیدا نشد. کلمه دیگری امتحان کنید؛ مثلاً «شارژر» یا «پاوربانک».</p>';}})();
