(()=>{
let C=window.CONTENT;
if(location.search.includes('preview')){try{const d=JSON.parse(localStorage.getItem('bca-draft'));if(d)C={...C,...d,settings:{...C.settings,...d.settings}}}catch(e){}}
const S=C.settings;
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const url=u=>/^\s*(javascript|data|vbscript):/i.test(u||'')?'#':esc(u||'#');
const bg=i=>i?`style="background-image:url('${esc(String(i).replace(/['()\\]/g,encodeURIComponent).replace(/'/g,'%27'))}')"`:'';
const lines=v=>String(v||'').split('\n').map(x=>x.trim()).filter(Boolean);
const on=n=>(C[n]||[]).filter(x=>x.active!==false);
const yes=k=>String(S[k])==='1';
const tel=v=>String(v).replace(/[^0-9+]/g,'');
const wa=t=>`https://wa.me/${String(S.whatsapp).replace(/\D/g,'')}?text=${encodeURIComponent(t)}`;
const P=on('products'), N=on('news'), B=on('banners'), BR=on('branches');
const I={
 key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
 car:'<path d="M5 17H3v-5l2.5-6h13L21 12v5h-2M9 17h6M3 12h18"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
 rickshaw:'<path d="M3 17V8a3 3 0 013-3h7l5 6 3 2v4h-2M3 17h2M10 17h7M13 5v8H3"/><circle cx="7.5" cy="17.5" r="2"/><circle cx="19" cy="18" r="1.6"/>',
 file:'<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7"/>',
 shop:'<path d="M4 10v10h16V10M3 10l2-6h14l2 6H3zM9 20v-6h6v6"/>',
 gear:'<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 wallet:'<path d="M3 7h16a2 2 0 012 2v10H5a2 2 0 01-2-2V6a2 2 0 012-2h12M16 14h2"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5"/>',
 phone:'<path d="M5 3h4l2 5-2.500 1.500a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>',
 pin:'<path d="M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
 chat:'<path d="M4 5h16v11H10l-6 4z"/>',
 calc:'<rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M8.500 7h7M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16h.01M12 16h.01M15.500 16h.01"/>',
 send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500h.01"/>',
 news:'<path d="M4 5h13v14H6a2 2 0 01-2-2zM17 9h3v8a2 2 0 01-2 2M8 9h5M8 13h5"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 115 0c0 2-2.500 2-2.500 4M12 17h.01"/>',
 check:'<path d="M5 12l5 5 9-10"/>'};
// WhatsApp icon comes from the Font Awesome brand set; a plain chat bubble shows if it cannot load.
const fa=document.createElement('link');fa.rel='stylesheet';fa.href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css';fa.onload=()=>document.documentElement.classList.add('fa-ok');document.head.append(fa);
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n]||I.wallet}</svg>`;
const waIc=`<span class="wa-ic">${ic('chat')}<i class="fa-brands fa-whatsapp" aria-hidden="true"></i></span>`;
const head=(e,t,p='')=>`<div class="head"><span class="eyebrow">${e}</span><h2>${t}</h2>${p?`<p>${p}</p>`:''}</div>`;
const brand=`<span class="brand-txt"><b>BRIDGES <i>CREDIT</i></b><strong>AFRICA LTD</strong><small>${esc(S.tagline)}</small></span>`;
const logo=`<a class="brand" href="#top" aria-label="${esc(S.company)}"><img src="logo.png" alt="">${brand}</a>`;
const slider=(items,secs,auto,cls='')=>`<div class="slider ${cls}" data-secs="${auto?Math.max(2,+secs||4):0}"><div class="track">${items.join('')}</div>${items.length>1?'<div class="sdots"></div>':''}</div>`;
const promo=place=>{const list=on('promos').filter(x=>x.place===place).map(x=>`<div class="promo ${esc(x.style)}"><div class="promo-box">
 <div class="promo-img" ${bg(x.image)}></div><div class="promo-text"><span>${esc(x.badge)}</span><h3>${esc(x.title)}</h3><p>${esc(x.caption)}</p></div>
 ${x.btn_text?`<a class="btn ${x.style==='gold'?'btn-navy':'btn-accent'}" href="${url(x.btn_link)}">${esc(x.btn_text)}</a>`:''}</div></div>`);
 return list.length?`<aside class="promos"><div class="wrap">${slider(list,S.promo_seconds,yes('promo_autoplay'))}</div></aside>`:''};
const options=sel=>P.map(p=>`<option ${p.id===sel?'selected':''}>${esc(p.name)}</option>`).join('');
const sendBtns=`<div class="send"><button class="btn btn-wa" value="wa">${waIc}Send on WhatsApp</button><button class="btn btn-primary" value="mail">${ic('mail')}Send by email</button></div>`;
const applyForm=sel=>`<form class="form" data-send="Loan application">
 <div class="two"><label>Full name<input name="Name" required></label><label>Phone<input name="Phone" type="tel" required></label>
 <label>Loan<select name="Loan">${options(sel)}</select></label><label>Amount (KES)<input name="Amount" type="number" min="0"></label></div>
 <label>Message<textarea name="Message" rows="2"></textarea></label>${sendBtns}</form>`;

const nav=[['about','About','info'],['loans','Loans','wallet'],['calculator','Calculator','calc'],['news','News','news'],['faqs','FAQs','help'],['branches','Branches','pin'],['contact','Contact','phone']]
 .filter(([k])=>!(('show_'+k) in S)||yes('show_'+k));
const phones=[S.phone,S.phone2,...lines(S.other_phones)].filter(Boolean);
const map=q=>'https://maps.google.com/maps?q='+encodeURIComponent(q)+'&output=embed';

let h='';
if(yes('splash'))h+=`<div class="splash"><div><div class="ring"><img src="logo.png" alt=""></div><div class="brand big">${brand}</div><div class="load"><i></i></div></div></div>`;
if(S.announcement)h+=`<div class="announce">${esc(S.announcement)} <a href="#apply">Apply →</a></div>`;
h+=`<span id="top"></span><header class="header"><div class="wrap">${logo}
<nav class="nav">${nav.map(([k,l])=>`<a href="#${k}">${l}</a>`).join('')}</nav>
<div class="head-btns"><button class="icon-btn" id="open-search" aria-label="Search">${ic('search')}</button><a class="btn btn-accent head-apply" href="#apply">Apply now</a>
<button class="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button></div></div>
<div class="drawer" hidden><div class="wrap"><div class="tiles">${nav.map(([k,l,i])=>`<a href="#${k}">${ic(i)}<span>${l}</span></a>`).join('')}<a href="#apply">${ic('send')}<span>Apply</span></a></div>
<h4>Our loans</h4><div class="drawer-loans">${P.map(p=>`<a href="#loan-${esc(p.id)}">${ic(p.icon)}${esc(p.name)}</a>`).join('')}</div>
<div class="drawer-cta"><a class="btn btn-primary" href="tel:${tel(S.phone)}">${ic('phone')}Call us</a><a class="btn btn-wa" href="${wa('Hello, I would like to ask about a loan.')}" target="_blank" rel="noopener">${waIc}WhatsApp</a></div></div></div>
</header><main>`;

h+=`<section class="hero ${S.hero_fx==='fade'?'':'fx-slide'}">${B.map((b,i)=>`<div class="slide ${i?'':'on'}"><div class="slide-img" ${bg(b.image)}></div><div class="wrap"><div class="slide-text">
<span>${esc(b.badge)}</span><h1>${esc(b.title)}</h1><p>${esc(b.caption)}</p><div class="actions">
${b.btn_text?`<a class="btn btn-accent" href="${url(b.btn_link)}">${esc(b.btn_text)}</a>`:''}${b.btn2_text?`<a class="btn btn-ghost" href="${url(b.btn2_link)}">${esc(b.btn2_text)}</a>`:''}</div></div></div></div>`).join('')}
<button class="arrow prev" aria-label="Previous">‹</button><button class="arrow next" aria-label="Next">›</button><div class="dots"></div></section>
<div class="wrap"><div class="quick">${P.slice(0,4).map(p=>`<a href="#loan-${esc(p.id)}"><span class="qi">${ic(p.icon)}</span><span><strong>${esc(p.rate)}</strong><em>${esc(p.name)}</em><small>${esc(p.highlight)}</small></span></a>`).join('')}</div></div>`;
h+=promo('top');

const cats=[...new Set(P.map(p=>p.category))];
h+=`<section class="section soft" id="loans"><div class="wrap">${head('Our products','Loans built around your needs','Tap a loan to see details and apply.')}
<div class="chips" id="tabs"><button class="on" data-cat="">All</button>${cats.map(c=>`<button data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div>
<div class="cards ${S.loan_style==='grid'?'':'carousel'}">${P.map(p=>`<a class="card" href="#loan-${esc(p.id)}" data-cat="${esc(p.category)}"><div class="card-img" ${bg(p.image)}><span class="pill"><b>${esc(p.rate)}</b></span></div>
<div class="card-body"><span class="card-ic">${ic(p.icon)}</span><h3>${esc(p.name)}</h3><p>${esc(p.summary)}</p><span class="more">View &amp; apply →</span></div></a>`).join('')}</div>${S.loan_style==='grid'?'':'<div class="car-nav"><button type="button" data-d="-1" aria-label="Previous loans">‹</button><button type="button" data-d="1" aria-label="Next loans">›</button></div>'}`;
if(yes('show_compare'))h+=`<details class="compare"><summary class="btn btn-primary">Compare loans</summary><div class="scroll"><table><tr><th>Loan</th><th>Offer</th><th>Maximum</th><th>Months</th></tr>${P.map(p=>`<tr><td><a href="#loan-${esc(p.id)}">${esc(p.name)}</a></td><td>${esc(p.rate+' '+p.highlight)}</td><td>${p.max_amount?'KES '+(+p.max_amount).toLocaleString():'Ask us'}</td><td>${esc(p.max_months||'Ask us')}</td></tr>`).join('')}</table></div></details>`;
h+=`</div></section>`+promo('after-loans');

h+=`<section class="section dark" id="process"><div class="wrap">${head('How it works','Fast and easy application')}<div class="steps">
${[['Choose your loan','Pick the type and amount, then apply or visit us.'],['Verification','Share your documents. We check and confirm.'],['Receive funds','Money is remitted to your account.']].map((x,i)=>`<div><span>${i+1}</span><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></div></section>`;

const calc=P.filter(p=>+p.monthly_rate>0);
if(yes('show_calculator')&&calc.length)h+=`<section class="section soft" id="calculator"><div class="wrap">${head('Plan ahead','Loan calculator')}<div class="calc">
<div class="calc-in"><label>Loan<select id="c-product">${calc.map(p=>`<option data-rate="${+p.monthly_rate}" data-max="${+(p.max_amount||S.calc_max)}" data-months="${+(p.max_months||S.calc_months)}">${esc(p.name)}</option>`).join('')}</select></label>
<label>Amount <output id="o-amount"></output><input type="range" id="c-amount" min="${+S.calc_min}" max="${+S.calc_max}" step="5000" value="100000"></label>
<label>Period <output id="o-months"></output><input type="range" id="c-months" min="1" max="${+S.calc_months}" value="12"></label></div>
<div class="calc-out"><small>Estimated monthly repayment</small><strong id="r-month"></strong><dl><div><dt>Rate</dt><dd id="r-rate"></dd></div><div><dt>Interest</dt><dd id="r-int"></dd></div><div><dt>Total</dt><dd id="r-total"></dd></div></dl>
<div class="actions"><a class="btn btn-accent" href="#apply" id="c-apply">Apply</a><button class="btn btn-ghost" id="c-sched">Schedule</button></div><small>Estimate only. Excludes fees and charges.</small></div></div>
<div class="scroll schedule" id="schedule" hidden></div></div></section>`;
h+=promo('after-calculator');

if(yes('show_checklist'))h+=`<section class="section" id="checklist"><div class="wrap">${head('Get ready','Document checklist')}<div class="checklist"><select id="doc-product" aria-label="Loan">${P.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select>
${P.map((p,i)=>`<div class="docs" data-for="${esc(p.id)}" ${i?'hidden':''}>${lines(p.requirements).map(r=>`<label><input type="checkbox">${esc(r)}</label>`).join('')}</div>`).join('')}</div></div></section>`;

if(yes('show_about'))h+=`<section class="section soft" id="about"><div class="wrap">${head('About us',esc(S.about_title))}<div class="about">${slider(on('aboutpics').map(a=>`<figure class="about-img" ${bg(a.image)}>${a.caption?`<figcaption>${esc(a.caption)}</figcaption>`:''}</figure>`),S.about_seconds,yes('about_autoplay'),'about-slider')}
<div>${lines(S.about_text).map(x=>`<p>${esc(x)}</p>`).join('')}<div class="mv"><div><h3>Mission</h3><p>${esc(S.mission)}</p></div><div><h3>Vision</h3><p>${esc(S.vision)}</p></div></div></div></div>
<div class="values">${lines(S.values).map(v=>{const[t,d]=v.split('|');return`<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`}).join('')}</div></div></section>`;
h+=`<div class="stats"><div class="wrap">${lines(S.stats).map(v=>{const[n,l]=v.split('|');return`<div><strong>${esc(n)}</strong><span>${esc(l)}</span></div>`}).join('')}</div></div>`;
h+=promo('after-about');

const G=on('gallery');
if(yes('show_gallery')&&G.length)h+=`<section class="section" id="gallery"><div class="wrap">${head('Gallery','Financing that moves real life')}<div class="gallery">${G.map(g=>`<button ${bg(g.image)} data-cap="${esc(g.caption)}"><span>${esc(g.caption)}</span></button>`).join('')}</div></div></section>`;
if(yes('show_news')&&N.length)h+=`<section class="section soft" id="news"><div class="wrap">${head('News and tips','Borrow with confidence')}<div class="rail">${N.map(n=>`<a class="post" href="#news-${esc(n.id)}"><div ${bg(n.image)}></div><span><small>${esc(n.tag)}</small><b>${esc(n.title)}</b></span></a>`).join('')}</div></div></section>`;
const embed=u=>{u=String(u||'').trim();const m=u.match(/instagram\.com\/(p|reel|tv)\/([\w-]+)/);if(m)return`https://www.instagram.com/${m[1]}/${m[2]}/embed`;
 if(/^https:\/\/(www\.|web\.|m\.)?(facebook\.com|fb\.watch)\//.test(u))return'https://www.facebook.com/plugins/post.php?show_text=true&width=340&href='+encodeURIComponent(u);return''};
const fbPage=/^https:\/\/(www\.|web\.|m\.)?facebook\.com\/.+/.test(S.facebook||'')?S.facebook:'';
const widget=(String(S.instagram_widget||'').match(/src=["'](https:\/\/[^"']+)/)||String(S.instagram_widget||'').match(/^\s*(https:\/\/\S+)/)||[])[1];
const posts=on('socialposts').map(p=>({...p,src:embed(p.link)})).filter(p=>p.src);
const frame=(title,src,extra='')=>`<div class="feed"><h3>${esc(title)}</h3><iframe title="${esc(title)}" loading="lazy" src="${esc(src)}" ${extra}></iframe></div>`;
const feeds=[fbPage?frame('Facebook',`https://www.facebook.com/plugins/page.php?tabs=timeline&width=360&height=460&small_header=true&adapt_container_width=true&href=${encodeURIComponent(fbPage)}`):'',
 widget?frame('Instagram',widget,'sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"'):'',...posts.map(p=>frame(p.title||'Latest post',p.src))].filter(Boolean);
if(yes('show_social')&&feeds.length)h+=`<section class="section" id="social"><div class="wrap">${head('Social updates',esc(S.social_title))}<div class="feeds">${feeds.join('')}</div></div></section>`;
const T=on('testimonials');
if(yes('show_testimonials')&&T.length)h+=`<section class="section"><div class="wrap">${head('Testimonials','What our clients say')}<div class="rail">${T.map(t=>`<blockquote><p>“${esc(t.quote)}”</p><b>${esc(t.name)}</b> ${esc(t.role)}</blockquote>`).join('')}</div></div></section>`;

h+=`<section class="section" id="apply"><div class="wrap apply"><div class="apply-side" ${bg(S.cta_image)}><div><span class="eyebrow">Apply online</span><h2>Start your application</h2><p>${esc(S.cta_text)}</p><a class="btn btn-accent" href="tel:${tel(S.phone)}">${ic('phone')}${esc(S.phone)}</a></div></div>
<div class="panel">${applyForm()}</div></div></section>`;

const F=on('faqs');
if(yes('show_faqs')&&F.length)h+=`<section class="section soft" id="faqs"><div class="wrap">${head('FAQs','Frequently asked questions')}<div class="faqs">${F.map(f=>`<details><summary>${esc(f.question)}</summary><p>${esc(f.answer)}</p></details>`).join('')}</div></div></section>`;

if(BR.length)h+=`<section class="section" id="branches"><div class="wrap">${head('Find us','Our branches and locations')}<div class="branches"><div class="branch-list">${BR.map((b,i)=>`<div class="branch ${i?'':'on'}" data-map="${esc(b.map_query||b.address)}"><h3>${esc(b.name)}</h3><p>${ic('pin')}${esc(b.address)}</p>${b.hours?`<p>${ic('info')}${esc(b.hours)}</p>`:''}
<div class="actions">${b.phone?`<a class="btn btn-primary" href="tel:${tel(b.phone)}">${ic('phone')}Call</a>`:''}<a class="btn btn-line" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.map_query||b.address)}">${ic('pin')}Directions</a></div></div>`).join('')}</div>
<iframe class="map" title="Map" loading="lazy" src="${map(BR[0].map_query||BR[0].address)}"></iframe></div></div></section>`;
h+=promo('before-contact');

h+=`<section class="section soft" id="contact"><div class="wrap">${head('Contact us','We are here to help you')}<div class="contact">
<div><div class="ctiles">
<a href="tel:${tel(S.phone)}">${ic('phone')}<b>Call</b><span>${esc(S.phone)}</span></a>
<a href="${wa('Hello, I would like to ask about a loan.')}" target="_blank" rel="noopener">${waIc}<b>WhatsApp</b><span>Chat with us</span></a>
<a href="mailto:${esc(S.email)}">${ic('mail')}<b>Email</b><span>${esc(S.email).replace('@','@<wbr>')}</span></a>
<a href="#branches">${ic('pin')}<b>Visit</b><span>${esc(S.address)}</span></a></div>
<h4>All our lines</h4><div class="lines">${phones.map(n=>`<a href="tel:${tel(n)}">${esc(n)}</a>`).join('')}</div>${S.hours?`<p>${esc(S.hours)}</p>`:''}</div>
<div class="panel"><h3>Send a message or request a call</h3><form class="form" data-send="Website enquiry"><div class="two"><label>Name<input name="Name" required></label><label>Phone<input name="Phone" type="tel" required></label></div>
<label>Subject<select name="Subject"><option>Request a call back</option><option>Loan enquiry</option><option>General enquiry</option><option>Complaint</option></select></label><label>Message<textarea name="Message" rows="2"></textarea></label>${sendBtns}</form></div></div></div></section></main>`;

const social=['facebook','twitter','instagram','linkedin','tiktok','youtube'].filter(k=>S[k]).map(k=>`<a href="${url(S[k])}" target="_blank" rel="noopener">${k==='twitter'?'X':k[0].toUpperCase()+k.slice(1)}</a>`).join('');
h+=`<footer class="footer"><div class="wrap foot"><div class="foot-about"><div class="brand-card">${logo}</div><p>${esc(S.company)} is a non-deposit-taking microfinance company serving individuals and SMEs.</p><div class="social">${social}</div></div>
<div><h4>Loans</h4>${P.map(p=>`<a href="#loan-${esc(p.id)}">${esc(p.name)}</a>`).join('')}</div>
<div><h4>Company</h4>${nav.slice(0,6).filter(n=>n[0]!=='loans').map(([k,l])=>`<a href="#${k}">${l}</a>`).join('')}<a href="#legal-privacy">Privacy</a><a href="#legal-terms">Terms</a></div></div>
<div class="wrap copy">© ${new Date().getFullYear()} ${esc(S.company)} · <a href="admin.html">Admin</a></div></footer>
${yes('wa_button')&&S.whatsapp?`<div class="wa-wrap"><div class="wa-pop" hidden><button type="button" class="wa-x" aria-label="Close">×</button><div class="wa-who">${waIc}<b>${esc(S.wa_agent)}</b></div><p class="wa-msg" aria-live="polite"></p>
<div class="wa-loans">${P.map(p=>`<a target="_blank" rel="noopener" href="${wa('Hello, I am interested in '+p.name+'.')}">${esc(p.name)}</a>`).join('')}</div><a class="btn btn-wa wa-go" target="_blank" rel="noopener">${waIc}Chat on WhatsApp</a></div>
<button type="button" class="wa-btn" aria-label="Chat with us on WhatsApp" aria-expanded="false">${waIc}</button></div>`:''}
<nav class="bar" aria-label="Quick actions"><a href="tel:${tel(S.phone)}"><i>${ic('phone')}</i>Call</a><a href="${wa('Hello, I would like to ask about a loan.')}" target="_blank" rel="noopener"><i>${waIc}</i>WhatsApp</a><a href="#calculator"><i>${ic('calc')}</i>Calculator</a><a class="go" href="#apply"><i>${ic('send')}</i>Apply</a></nav>
<div class="modal" hidden><div class="sheet" role="dialog" aria-modal="true"><button class="close" aria-label="Close">×</button><div class="sheet-body"></div></div></div>`;
$('#app').innerHTML=h;
for(const[k,v]of[['primary',S.color_primary],['dark',S.color_dark],['accent',S.color_accent]])if(/^#[0-9a-f]{6}$/i.test(v))document.documentElement.style.setProperty('--'+k,v);

const splash=$('.splash');if(splash)setTimeout(()=>splash.classList.add('hide'),1500);
const drawer=$('.drawer'),burger=$('.burger');
const menu=o=>{drawer.hidden=!o;burger.classList.toggle('x',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>menu(drawer.hidden);
addEventListener('resize',()=>{if(innerWidth>1080)menu(false)});

const slides=$$('.slide');
if(slides.length>1){let i=0,t;const dots=$('.dots');
 const go=n=>{slides.forEach(s=>s.classList.remove('out'));if((n+slides.length)%slides.length!==i)slides[i].classList.add('out');slides[i].classList.remove('on');dots.children[i].classList.remove('on');i=(n+slides.length)%slides.length;slides[i].classList.add('on');dots.children[i].classList.add('on');clearTimeout(t);if(yes('hero_autoplay'))t=setTimeout(()=>go(i+1),(+S.slide_seconds||6)*1000)};
 slides.forEach((_,n)=>{const b=document.createElement('button');b.setAttribute('aria-label','Slide '+(n+1));b.onclick=()=>go(n);dots.append(b)});go(0);
 $('.prev').onclick=()=>go(i-1);$('.next').onclick=()=>go(i+1);
 let x=0;const hero=$('.hero');hero.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});hero.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)go(i+(d<0?1:-1))});}
$$('#tabs button').forEach(b=>b.onclick=()=>{$$('#tabs button').forEach(x=>x.classList.toggle('on',x===b));$$('.card').forEach(c=>c.hidden=!!b.dataset.cat&&c.dataset.cat!==b.dataset.cat)});

const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Auto-sliding runs only while on screen and not being touched or hovered.
function autoplay(box,secs,step){if(!secs||calm)return;let held=false,seen=!('IntersectionObserver'in window);
 box.addEventListener('mouseenter',()=>held=true);box.addEventListener('mouseleave',()=>held=false);
 box.addEventListener('touchstart',()=>held=true,{passive:true});box.addEventListener('touchend',()=>setTimeout(()=>held=false,3000),{passive:true});
 if(!seen)new IntersectionObserver(e=>seen=e[0].isIntersecting,{threshold:.3}).observe(box);
 setInterval(()=>{if(seen&&!held&&!document.hidden&&!document.body.classList.contains('lock'))step()},secs*1000)}
$$('.slider').forEach(box=>{const track=$('.track',box),n=track.children.length,dots=$('.sdots',box);if(n<2)return;let i=0,x=0;
 const go=k=>{i=(k+n)%n;track.style.transform=`translateX(-${i*100}%)`;[...dots.children].forEach((d,j)=>d.classList.toggle('on',j===i));[...track.children].forEach((c,j)=>c.inert=j!==i)};
 for(let j=0;j<n;j++){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show '+(j+1));b.onclick=()=>go(j);dots.append(b)}go(0);
 box.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});box.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>40)go(i+(d<0?1:-1))},{passive:true});
 autoplay(box,+box.dataset.secs,()=>go(i+1))});
const car=$('.cards.carousel');
if(car){const move=d=>{const card=$$('.card',car).find(c=>!c.hidden);if(!card)return;const w=card.offsetWidth+parseFloat(getComputedStyle(car).columnGap||0),max=car.scrollWidth-car.clientWidth;
   let to=car.scrollLeft+d*w;if(d>0&&car.scrollLeft>=max-4)to=0;if(d<0&&car.scrollLeft<=4)to=max;car.scrollTo({left:to,behavior:'smooth'})};
 $$('.car-nav button').forEach(b=>b.onclick=()=>move(+b.dataset.d));
 autoplay(car,yes('loan_autoplay')?Math.max(2,+S.loan_seconds||4):0,()=>move(1));$$('#tabs button').forEach(b=>b.addEventListener('click',()=>car.scrollLeft=0))}
const pop=$('.wa-pop');
if(pop){const btn=$('.wa-btn'),msg=$('.wa-msg'),go=$('.wa-go'),list=on('chatmsgs').filter(m=>!m.loan||P.some(p=>p.id===m.loan));let i=0,timer,closed=false;
 try{closed=!!sessionStorage.getItem('wa-closed')}catch(e){}
 const next=()=>{const m=list[i++%list.length]||{message:'Hello 👋 How can we help?'},p=P.find(x=>x.id===m.loan);msg.textContent=m.message;msg.style.animation='none';msg.offsetWidth;msg.style.animation='';
   go.href=wa(p?`Hello, I am interested in ${p.name}.`:'Hello, I would like to ask about a loan.')};
 const open_=o=>{pop.hidden=!o;btn.setAttribute('aria-expanded',o);clearInterval(timer);if(o){next();timer=setInterval(next,Math.max(4,+S.wa_every||9)*1000)}};
 btn.onclick=()=>open_(pop.hidden);$('.wa-x').onclick=()=>{open_(false);closed=true;try{sessionStorage.setItem('wa-closed','1')}catch(e){}};
 if(yes('wa_popup')&&!closed)setTimeout(()=>{if(pop.hidden&&!closed&&!document.body.classList.contains('lock'))open_(true)},Math.max(1,+S.wa_delay||5)*1000);
 // On a phone, tuck the bubble away once the visitor scrolls on, so it does not cover the page.
 let from=null;addEventListener('scroll',()=>{if(pop.hidden){from=null;return}from??=scrollY;if(innerWidth<721&&Math.abs(scrollY-from)>250)open_(false)},{passive:true})}

const sel=$('#c-product');
if(sel){const amt=$('#c-amount'),mon=$('#c-months'),sch=$('#schedule'),num=v=>Math.round(v).toLocaleString('en-KE'),kes=v=>'KES '+num(v);
 const run=()=>{const o=sel.selectedOptions[0];amt.max=o.dataset.max;mon.max=o.dataset.months;let bal=+amt.value;const n=+mon.value,r=o.dataset.rate/100,m=bal*r/(1-Math.pow(1+r,-n));
  $('#o-amount').textContent=kes(bal);$('#o-months').textContent=n+' months';$('#r-month').textContent=kes(m);$('#r-rate').textContent=o.dataset.rate+'% a month';$('#r-int').textContent=kes(m*n-bal);$('#r-total').textContent=kes(m*n);
  let t='<table><tr><th>Month</th><th>Pay</th><th>Interest</th><th>Balance</th></tr>';for(let i=1;i<=n;i++){const it=bal*r;bal=Math.max(0,bal-(m-it));t+=`<tr><td>${i}</td><td>${num(m)}</td><td>${num(it)}</td><td>${num(bal)}</td></tr>`}sch.innerHTML=t+'</table>'};
 [sel,amt,mon].forEach(e=>e.addEventListener('input',run));run();
 $('#c-sched').onclick=()=>sch.hidden=!sch.hidden;
 $('#c-apply').onclick=()=>{const f=$('#apply form');f.Loan.value=sel.value;f.Amount.value=amt.value};}
const doc=$('#doc-product');if(doc)doc.onchange=()=>$$('.docs').forEach(d=>d.hidden=d.dataset.for!==doc.value);
$$('.branch').forEach(b=>b.onclick=e=>{if(e.target.closest('a'))return;$$('.branch').forEach(x=>x.classList.toggle('on',x===b));$('.map').src=map(b.dataset.map)});

// No server: forms open WhatsApp or the visitor's email app with the message filled in.
document.addEventListener('submit',e=>{const f=e.target.closest('form[data-send]');if(!f)return;e.preventDefault();
 const text=f.dataset.send+'\n'+[...new FormData(f)].filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`).join('\n');
 if(e.submitter&&e.submitter.value==='mail')location.href=`mailto:${S.email}?subject=${encodeURIComponent(f.dataset.send)}&body=${encodeURIComponent(text)}`;
 else open(wa(text),'_blank','noopener')});

const modal=$('.modal'),body=$('.sheet-body');let lastY=0;
const show=html=>{body.innerHTML=html;modal.hidden=false;document.body.classList.add('lock');$('.sheet').scrollTop=0};
const hide=()=>{modal.hidden=true;document.body.classList.remove('lock')};
const close=()=>{hide();if(/^#(loan|news|legal)-/.test(location.hash)){history.replaceState(null,'',location.pathname+location.search)}};
function route(){const m=location.hash.match(/^#(loan|news|legal)-(.+)$/);menu(false);if(!m){hide();return}
 const[,type,id]=m;
 if(type==='loan'){const p=P.find(x=>x.id===id);if(!p)return;
  show(`<div class="sheet-top" ${bg(p.image)}><div><h2>${esc(p.name)}</h2><span class="pill"><b>${esc(p.rate)}</b> ${esc(p.highlight)}</span></div></div><div class="pad"><p>${esc(p.details)}</p>
  <h3>Key features</h3><ul>${lines(p.features).map(x=>`<li>${ic('check')}${esc(x)}</li>`).join('')}</ul><h3>What you need</h3><ul>${lines(p.requirements).map(x=>`<li>${ic('check')}${esc(x)}</li>`).join('')}</ul>
  <p class="note">Final requirements, rate and fees are confirmed in your loan agreement.</p><h3>Apply for this loan</h3>${applyForm(p.id)}</div>`)}
 else if(type==='news'){const n=N.find(x=>x.id===id);if(n)show(`<div class="sheet-top" ${bg(n.image)}><div><h2>${esc(n.title)}</h2></div></div><div class="pad">${lines(n.body).map(x=>`<p>${esc(x)}</p>`).join('')}</div>`)}
 else show(`<div class="pad"><h2>${id==='terms'?'Terms of use':'Privacy policy'}</h2>${lines(S[id==='terms'?'terms':'privacy']).map(x=>`<p>${esc(x)}</p>`).join('')}</div>`)}
addEventListener('hashchange',route);route();
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;menu(false);const to=a.getAttribute('href');
 if(!/^#(loan|news|legal)-/.test(to)){if(!modal.hidden)close()}else if(to===location.hash)route()});
$('.close').onclick=close;modal.onclick=e=>{if(e.target===modal)close()};addEventListener('keydown',e=>{if(e.key==='Escape'){close();menu(false)}});
$$('.gallery button').forEach(g=>g.onclick=()=>show(`<div class="sheet-photo" style="${esc(g.getAttribute('style')||'')}"></div><div class="pad"><h3>${esc(g.dataset.cap)}</h3></div>`));
$('#open-search').onclick=()=>{menu(false);const all=[...P.map(p=>['#loan-'+p.id,p.name,'Loan',p.summary]),...N.map(n=>['#news-'+n.id,n.title,'News',n.summary]),...F.map(f=>['#faqs',f.question,'FAQ',f.answer])];
 show(`<div class="pad"><h3>Search</h3><input type="search" id="q" placeholder="Loans, news, questions…"><div class="results">${all.map(([u,t,k,x])=>`<a href="${esc(u)}" data-s="${esc((t+' '+x).toLowerCase())}"><b>${esc(t)}</b><small>${k}</small></a>`).join('')}</div></div>`);
 const q=$('#q');q.oninput=()=>$$('.results a').forEach(a=>a.hidden=!a.dataset.s.includes(q.value.trim().toLowerCase()));q.focus()};
const target=!/^#(loan|news|legal)-/.test(location.hash)&&location.hash&&document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView();
})();
