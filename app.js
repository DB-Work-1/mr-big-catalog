const $=s=>document.querySelector(s),S=['XL','2XL','3XL','4XL','5XL','6XL'];
const C={w:['أبيض','#fdfdfd'],k:['أسود','#26262a'],n:['كحلي','#1f2f52'],g:['رمادي','#8b8e94'],b:['بيج','#c9ae86'],o:['زيتي','#66703f'],m:['نبيتي','#77202f'],u:['أزرق','#4a78ad']};
const K={s:'قمصان',t:'تيشيرتات',p:'بناطيل',j:'جاكيتات'},SE={s:'صيفي',w:'شتوي',a:'كل المواسم'},SC={n:'وصل حديثًا',s:'تخفيضات',f:'مختارات'};
const SO={new:'الأحدث',up:'السعر: من الأقل للأعلى',down:'السعر: من الأعلى للأقل',pop:'الأكثر طلبًا'};
const ICON={home:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',catalog:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',shop:'M3 9l2-5h14l2 5zM5 9v11h14V9M10 20v-6h4v6'};
const raw=`قميص أكسفورد كلاسيك|s|650|0|wun|a|320|f
قميص كتان مريح|s|720|0|bwo|s|210|n
قميص كاروه شتوي|s|590|750|mn|w|180|s
قميص جينز|s|690|0|un|a|140|f
تيشيرت قطن سادة|t|280|0|kwng|s|510|f
تيشيرت بولو|t|420|520|nmw|s|390|s
تيشيرت بياقة دائرية|t|300|0|ok|s|95|n
هودي Balmain|t|680|0|nmk|w|310|n
بنطلون جينز مستقيم|p|780|0|unk|a|460|f
بنطلون قماش رسمي|p|690|0|kgn|a|230|f
بنطلون شينو|p|640|800|bon|a|275|s
بنطلون رياضي مريح|p|450|0|kg|a|300|n
جاكيت كارجو SP بسوستة|j|1250|1550|kg|w|340|s
جاكيت بامب BOSS|j|1450|0|bkw|w|420|n
جاكيت جينز|j|1100|0|u|a|150|f
جاكيت بسوستة بجيوب أمامية|j|980|1150|ng|a|240|s`.split('\n');
const IMG={
rack:'images/WhatsApp Image 2026-12-31 at 2.49.07 PM.jpeg',
hNavy:'images/WhatsApp Image 2026-12-31 at 2.49.12 PM (1).jpeg',
hMaroon:'images/WhatsApp Image 2026-12-31 at 2.49.12 PM.jpeg',
hBlack:'images/WhatsApp Image 2026-12-31 at 2.49.13 PM (1).jpeg',
zNavy:'images/WhatsApp Image 2026-12-31 at 2.49.13 PM.jpeg',
pBeige:'images/WhatsApp Image 2026-12-31 at 2.49.14 PM (1).jpeg',
pWhite:'images/WhatsApp Image 2026-12-31 at 2.49.14 PM (2).jpeg',
pBlack:'images/WhatsApp Image 2026-12-31 at 2.49.14 PM.jpeg',
spGrey:'images/WhatsApp Image 2026-12-31 at 2.49.15 PM (1).jpeg',
zGrey:'images/WhatsApp Image 2026-12-31 at 2.49.15 PM (2).jpeg',
spBlack:'images/WhatsApp Image 2026-12-31 at 2.49.15 PM.jpeg'
};
const ITEM_PHOTOS={
7:{photos:[IMG.hNavy,IMG.hMaroon,IMG.hBlack],colIdx:{n:0,m:1,k:2}},
12:{photos:[IMG.spBlack,IMG.spGrey],colIdx:{k:0,g:1}},
13:{photos:[IMG.rack,IMG.pBeige,IMG.pBlack,IMG.pWhite],colIdx:{b:1,k:2,w:3}},
15:{photos:[IMG.zNavy,IMG.zGrey],colIdx:{n:0,g:1}}
};
const CAT_IMG={j:IMG.rack};
function seed(){return raw.map((l,i)=>{const [name,cat,price,old,cs,season,views,sec]=l.split('|'),stock={};
const media=ITEM_PHOTOS[i];
const colors=media&&media.colIdx?Object.keys(media.colIdx):[...cs];
colors.forEach((c,x)=>S.forEach((z,y)=>stock[c+'|'+z]=i==6?0:i%5==2?(y==x+1?2:0):(i+x*2+y)%6));
return {id:i+1,name,cat,price:+price,old:+old,colors,season,views:+views,sec,stock,upd:16-i,out:[],photos:media?[...media.photos]:[],colIdx:media?media.colIdx:null,desc:'خامة مريحة وقصّة واسعة مصممة للمقاسات الكبيرة، تمنحك راحة في الحركة ومظهرًا أنيقًا.'}})}
let items;try{items=JSON.parse(localStorage.mrbig_v4)}catch(e){}
if(!items)items=seed();
const save=()=>{try{localStorage.mrbig_v4=JSON.stringify(items)}catch(e){toast('لن يُحفظ التغيير بعد إغلاق الصفحة')}};
const qs=new URLSearchParams(location.search);
const isOwner=()=>sessionStorage.getItem('mrbig_owner')==='1';
const setOwner=v=>v?sessionStorage.setItem('mrbig_owner','1'):sessionStorage.removeItem('mrbig_owner');
const get=id=>items.find(i=>i.id==id),esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const bounds=()=>{const p=items.map(i=>i.price);return [Math.floor(Math.min(...p)/100)*100,Math.ceil(Math.max(...p)/100)*100]};
const total=i=>Object.values(i.stock).reduce((a,b)=>a+b,0);
const status=i=>{const n=total(i);return n==0?'<span class="st no">نفدت الكمية</span>':n<=5?'<span class="st low">كمية قليلة</span>':'<span class="st ok">متوفر</span>'};
const money=n=>n.toLocaleString('en')+' ج.م';
const price=i=>i.old>i.price?`<span class="sale">${money(i.price)}</span><s>${money(i.old)}</s>`:`<b>${money(i.price)}</b>`;
const pct=i=>i.old>i.price?Math.round((1-i.price/i.old)*100):0;
const hasImg=i=>i.photos&&i.photos.length?1:0;
const none=()=>({cat:'',size:'',color:'',min:'',max:'',season:'',av:''});
const sizeO=Object.fromEntries(S.map(s=>[s,s])),colO=Object.fromEntries(Object.entries(C).map(([k,v])=>[k,v[0]]));
const chips=(k,o,cur,act='f')=>`<div class="chips">${Object.entries(o).map(([v,n])=>`<button data-${act}="${k}" data-v="${v}" class="${cur==v?'on':''}" aria-pressed="${cur==v}">${cur==v?'✓ ':''}${n}</button>`).join('')}</div>`;
function pic(i,v=0,col){col=col||i.colors[0];if(i.photos&&i.photos[v])return `<img class="pic" src="${i.photos[v]}" alt="${esc(i.name)}">`;
const h=C[col][1],ln=col=='w'||col=='b'?'#555':'#ffffffb0';
let body,d='';
if(v==2){d=`<rect width="200" height="220" fill="${h}"/><path stroke="${ln}" stroke-width="3" opacity=".45" fill="none" d="${Array.from({length:22},(_,k)=>`M0 ${k*11}H200M${k*11} 0V220`).join('')}"/>`}
else{body={t:'M70 30Q100 46 130 30L175 48L192 92L162 104L156 88Q172 145 162 195Q100 207 38 195Q28 145 44 88L38 104L8 92L25 48Z',p:'M45 22H155Q170 60 160 102L150 205H112L100 98L88 205H50L40 102Q30 60 45 22Z'}[i.cat]||'M72 28Q100 40 128 28L166 44L192 168L168 173L155 98Q170 150 162 196Q100 209 38 196Q30 150 45 98L32 173L8 168L34 44Z';
const det=i.cat=='p'?(v?'M44 40H156M58 58h30v26l-15 10-15-10zM112 58h30v26l-15 10-15-10z':'M44 40H156M100 40V98M55 42q2 24-13 30M145 42q-2 24 13 30'):v?'M44 62Q100 78 156 62':{s:'M74 29l26 30 26-30M100 59V201M106 80v2M106 110v2M106 140v2M106 170v2',t:'M72 34Q100 62 128 34',j:'M74 29l12 34 14-18 14 18 12-34M100 45V201M58 140l20 30M142 140l-20 30'}[i.cat];
d=`<path d="${body}" fill="${h}" stroke="#555" stroke-width="2"/><path d="${det}" fill="none" stroke="${ln}" stroke-width="3" stroke-linecap="round"/>`}
return `<svg class="pic" viewBox="0 0 200 220" role="img" aria-label="${esc(i.name)} ${C[col][0]}">${d}</svg>`}
const card=i=>{const p=pct(i);return `<a class="card" href="item.html?id=${i.id}"><div class="picw">${pic(i)}${p?`<span class="badge-sale">خصم ${p}%</span>`:''}</div><span class="ctitle">${esc(i.name)}</span><div class="cprice">${price(i)}</div>${i.colors.length>1?`<div class="dots" aria-hidden="true">${i.colors.map(c=>`<span class="dot" style="background:${C[c][1]}"></span>`).join('')}</div>`:''}${status(i)}</a>`};
const grid=l=>`<div class="grid">${l.map(card).join('')}</div>`;
let timer;
function toast(m){const t=$('#toast');if(!t)return;t.textContent=m;t.hidden=false;clearTimeout(timer);timer=setTimeout(()=>t.hidden=true,2600)}
function chrome(page,right){
const h=$('header'),n=$('nav');
if(h){h.innerHTML=`<button class="logo" data-a="logo" aria-label="MR. Big"><small>MR.</small><b>Big</b></button>`+(right||'<span class="hsub">مقاسك عندنا</span>')}
if(n){n.innerHTML=Object.entries({home:['الرئيسية','index.html'],catalog:['كل الملابس','catalog.html'],shop:['المحل','shop.html']}).map(([k,[lbl,href]])=>`<a href="${href}" class="${page==k?'on':''}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${ICON[k]}"/></svg>${lbl}</a>`).join('')}
let tap=0,tt;
document.addEventListener('click',e=>{const b=e.target.closest('[data-a="logo"]');if(!b)return;clearTimeout(tt);if(++tap>=5){tap=0;location.href='owner.html'}else tt=setTimeout(()=>tap=0,4000)});
}
const backBtn=fallback=>`<a href="${fallback}" onclick="if(history.length>1){history.back();return false}">→ رجوع</a>`;
const pageName=document.body.dataset.page||'home';
if(pageName=='home'){
chrome('home');
$('main').innerHTML=`<h1>اختر نوع الملابس</h1><div class="grid cats">${Object.entries({s:'u',t:'m',p:'n',j:'k'}).map(([c,col])=>{const cnt=items.filter(x=>x.cat==c).length;return `<a href="catalog.html?cat=${c}">${pic({name:K[c],cat:c,colors:[col],photos:CAT_IMG[c]?[CAT_IMG[c]]:[]})}<span>${K[c]}</span><small>${cnt} قطع</small></a>`}).join('')}</div>`+
Object.entries(SC).map(([k,n])=>`<h2><span>${n}</span><a class="sec-more" href="catalog.html">عرض الكل ←</a></h2>${grid(items.filter(i=>i.sec==k||k=='s'&&i.old>i.price).sort((a,b)=>(hasImg(b)-hasImg(a))||(b.upd-a.upd)).slice(0,4))}`).join('');
}
if(pageName=='catalog'){
const f={...none(),cat:qs.get('cat')||''};
let sort='new';
chrome('catalog',f.cat?backBtn('index.html'):'<span class="hsub">مقاسك عندنا</span>');
const list=()=>items.filter(i=>(!f.cat||i.cat==f.cat)&&(!f.season||i.season==f.season)&&(!f.min||i.price>=+f.min)&&(!f.max||i.price<=+f.max)
&&(!f.color||i.colors.includes(f.color))&&(!(f.size||f.color)||Object.entries(i.stock).some(([k,q])=>{const [c,z]=k.split('|');return (!f.color||c==f.color)&&(!f.size||z==f.size)&&(q>0||f.av=='no')}))
&&(!f.av||(f.av=='no'?total(i)==0:f.av=='low'?total(i)>0&&total(i)<=5:total(i)>5)))
.sort((a,b)=>sort=='up'?a.price-b.price:sort=='down'?b.price-a.price:sort=='pop'?b.views-a.views:(hasImg(b)-hasImg(a))||(b.upd-a.upd));
const draw=()=>{const l=list(),n=Object.values(f).filter(Boolean).length;
$('main').innerHTML=`<h1>${K[f.cat]||'كل الملابس'} (${l.length})</h1><div class="bar"><button data-a="filter" class="${n?'active':''}">تصفية${n?` (${n})`:''}</button><button data-a="sort">ترتيب: ${SO[sort]}</button></div>${f.size?`<p class="note">مقاسك: <b dir="ltr">${f.size}</b></p>`:''}${n?'<button data-a="clear" style="margin-bottom:12px;width:100%">إلغاء التصفية وعرض الكل</button>':''}${l.length?grid(l):'<p class="note">لا توجد قطع بهذه الاختيارات. غيّر التصفية أو ألغها.</p>'}`};
const sheet=t=>{$('#sh').innerHTML=!t?'':`<div class="sheet"><div role="dialog" aria-modal="true"><button data-a="close">إغلاق ✕</button>${t=='sort'?`<h2>الترتيب</h2>${Object.entries(SO).map(([k,n])=>`<button class="a ${sort==k?'on':''}" style="width:100%" data-sort="${k}">${n}</button>`).join('')}`:
`<h2>النوع</h2>${chips('cat',K,f.cat)}<h2>المقاس</h2>${chips('size',sizeO,f.size)}<h2>اللون</h2>${chips('color',colO,f.color)}<h2>السعر (ج.م)</h2>${[['min','من'],['max','إلى']].map(([k,n],x)=>{const b=bounds(),v=f[k]||b[x];return `<label>${n}: <output id="v${k}">${money(+v)}</output><input type="range" data-r="${k}" min="${b[0]}" max="${b[1]}" step="10" value="${v}"></label>`}).join('')}<h2>الموسم</h2>${chips('season',SE,f.season)}<h2>التوفر</h2>${chips('av',{ok:'متوفر',low:'كمية قليلة',no:'نفدت الكمية'},f.av)}
<div class="foot"><button data-a="clear" style="width:100%;margin-bottom:8px">مسح الاختيارات</button><button class="pri" data-a="close" id="count">عرض النتائج (${list().length})</button></div>`}</div></div>`};
const refilter=()=>{const t=$('.sheet>div').scrollTop;sheet('filter');$('.sheet>div').scrollTop=t;draw()};
document.addEventListener('click',e=>{if(e.target.classList.contains('sheet'))return sheet();const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.a=='filter'||d.a=='sort')sheet(d.a);
else if(d.a=='close')sheet();
else if(d.a=='clear'){Object.assign(f,none());$('.sheet')?refilter():draw()}
else if(d.f){f[d.f]=f[d.f]==d.v?'':d.v;refilter()}
else if(d.sort){sort=d.sort;sheet();draw()}});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(!d.r)return;
const b=bounds(),mn=d.r=='min',v=mn?Math.min(+t.value,+(f.max||b[1])):Math.max(+t.value,+(f.min||b[0]));
t.value=v;f[d.r]=v==b[mn?0:1]?'':v;$('#v'+d.r).textContent=money(v);$('#count').textContent=`عرض النتائج (${list().length})`;draw()});
draw();
}
if(pageName=='item'){
const i=get(+qs.get('id'));
chrome('',backBtn('catalog.html'));
if(!i){$('main').innerHTML=`<p class="note">القطعة غير موجودة.</p><a class="pri" href="catalog.html">عرض كل الملابس</a>`}
else{
document.title=`${i.name} | MR. Big`;
i.views++;save();
let pick={c:i.colors.find(c=>S.some(z=>i.stock[c+'|'+z]))||i.colors[0],z:''},view=i.colIdx&&i.colIdx[pick.c]!=null?i.colIdx[pick.c]:0,zoom=1;
const draw=()=>{const c=pick.c;if(!i.stock[c+'|'+pick.z])pick.z='';const q=i.stock[c+'|'+pick.z]||0,p=pct(i);
const rel=items.filter(x=>x.cat==i.cat&&x!=i).sort((a,b)=>hasImg(b)-hasImg(a)).slice(0,2);
$('main').innerHTML=`<div class="zoomwrap"><div class="zoom"><div style="width:${zoom*100}%">${pic(i,view,c)}</div></div><div class="zbtns"><button data-a="in" aria-label="تكبير">+</button><button data-a="outz" aria-label="تصغير">−</button></div></div>
${i.photos.length>1?`<div class="thumbs">${i.photos.map((s,v)=>`<button data-a="view" data-v="${v}" class="${view==v?'on':''}" aria-label="صورة ${v+1}">${pic(i,v,c)}</button>`).join('')}</div>`:''}
<div class="meta"><span class="tag">${K[i.cat]}</span><span class="tag">${SE[i.season]}</span>${p?`<span class="badge-sale" style="position:static">خصم ${p}%</span>`:''}</div>
<h1>${esc(i.name)}</h1><div class="cprice" style="font-size:20px;margin-bottom:6px">${price(i)}</div>${status(i)}<p style="color:#444;margin:10px 0">${esc(i.desc)}</p>
<h2>اللون: ${C[c][0]}</h2><div class="chips">${i.colors.map(x=>`<button data-p="c" data-v="${x}" class="chip-col ${c==x?'on':''}" aria-pressed="${c==x}"><span class="sw" style="background:${C[x][1]}"></span>${C[x][0]}</button>`).join('')}</div>
<h2>المقاس</h2><div class="chips">${S.map(z=>`<button data-p="z" data-v="${z}" class="size-chip ${pick.z==z?'on':''}" ${i.stock[c+'|'+z]?'':'disabled'}><bdi>${z}</bdi><small>${i.stock[c+'|'+z]?'متوفر':'نفد'}</small></button>`).join('')}</div>
<p class="note">${pick.z?`مقاس <bdi>${pick.z}</bdi> ${C[c][0]}: ${q<=2?'كمية قليلة، المتبقي '+q:'متوفر'}`:S.some(z=>i.stock[c+'|'+z])?'اختر المقاس المناسب لمعرفة التوفر':'هذا اللون غير متوفر حاليًا'}</p>
<h2>قطع مشابهة</h2>${grid(rel)}`};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.p){pick[d.p]=d.v;if(d.p=='c'&&i.colIdx&&i.colIdx[d.v]!=null)view=i.colIdx[d.v];draw()}
else if(d.a=='view'){view=+d.v;zoom=1;draw()}
else if(d.a=='in'||d.a=='outz'){zoom=Math.max(1,Math.min(3,zoom+(d.a=='in'?.5:-.5)));draw();const z=$('.zoom');z.scrollLeft=(z.scrollWidth-z.clientWidth)/2;z.scrollTop=(z.scrollHeight-z.clientHeight)/2}});
draw();
}}
if(pageName=='shop'){
chrome('shop');
$('main').innerHTML=`<h1>المحل</h1>
<iframe class="map" src="https://maps.google.com/maps?q=30.0748696,31.2481001&z=16&output=embed" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" title="موقع المحل على خرائط جوجل"></iframe>
<a class="pri" href="https://maps.app.goo.gl/BEPNn1edNGvGrbNH9" target="_blank" rel="noopener">فتح في خرائط جوجل</a>
<h2>تواصل معنا</h2>
<a class="a" href="tel:01280685805">اتصال: <bdi dir="ltr">012 80685805</bdi></a>
<a class="a" href="https://www.tiktok.com/@ahmedkamal20204?_r=1&_t=ZS-9CFgL0WWAuS" target="_blank" rel="noopener">تيك توك</a>`;
}
if(pageName=='owner'){
const draw=()=>{
if(!isOwner()){
chrome('',backBtn('index.html'));
$('main').innerHTML=`<h1>دخول صاحب المحل</h1><p class="note">دخول تجريبي. الرمز: <b>1234</b></p><label for="pin">الرمز السري</label><input id="pin" type="password" inputmode="numeric"><p><button class="pri" data-a="login">دخول</button></p>`;
return}
chrome('','<button data-a="exit">خروج</button>');
const out=items.filter(i=>!total(i)),row=(i,x)=>`<div class="line"><span><b>${esc(i.name)}</b><br>${x}</span><a class="a" style="margin:0" href="edit.html?id=${i.id}">تعديل</a></div>`;
$('main').innerHTML=`<h1>لوحة التحكم</h1><a class="pri" href="edit.html">+ إضافة قطعة</a><div class="stats"><div class="stat">كل القطع<b>${items.length}</b></div><div class="stat alert">نفدت الكمية<b>${out.length}</b></div></div>
<h2>نفدت الكمية</h2>${out.map(i=>row(i,money(i.price))).join('')||'<p>لا يوجد</p>'}
<h2>أضيفت أو عُدّلت مؤخرًا</h2>${[...items].sort((a,b)=>b.upd-a.upd).slice(0,4).map(i=>row(i,money(i.price))).join('')}
<h2>الأكثر مشاهدة</h2>${[...items].sort((a,b)=>b.views-a.views).slice(0,5).map(i=>row(i,i.views+' مشاهدة')).join('')}
<h2>كل القطع</h2>${items.map(i=>row(i,status(i))).join('')}<p><button data-a="reset" style="width:100%">استرجاع البيانات التجريبية</button></p>`};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
if(a=='login'){if($('#pin').value=='1234'){setOwner(true);draw()}else toast('الرمز غير صحيح')}
else if(a=='exit'){setOwner(false);location.href='index.html'}
else if(a=='reset'){if(b.dataset.sure){items=seed();save();draw()}else{b.dataset.sure=1;b.textContent='اضغط مرة أخرى للتأكيد'}}});
draw();
}
if(pageName=='edit'){
if(!isOwner()){location.href='owner.html'}
else{
chrome('',backBtn('owner.html'));
const id=+qs.get('id'),i=get(id);
const form=i?{...i,colors:[...i.colors],stock:{...i.stock},photos:[...i.photos],sizes:S.filter(z=>i.colors.some(c=>i.stock[c+'|'+z])),outfit:i.out[0]||''}:{name:'',price:'',old:'',cat:'s',sec:'n',colors:[],sizes:[],stock:{},photos:[],outfit:''};
const opt=(o,c)=>Object.entries(o).map(([v,n])=>`<option value="${v}" ${c==v?'selected':''}>${n}</option>`).join('');
const draw=()=>{const d=form;
$('main').innerHTML=`<h1>${d.id?'تعديل قطعة':'إضافة قطعة'}</h1>
<label>الصور</label><input type="file" id="ph" accept="image/*" multiple><div class="row">${d.photos.map(s=>`<img class="pic" style="max-width:31%" src="${s}" alt="">`).join('')}</div>
<label>اسم القطعة</label><input data-k="name" value="${esc(d.name)}">
<div class="row"><div><label>السعر (ج.م)</label><input data-k="price" type="number" inputmode="numeric" value="${d.price||''}"></div><div><label>قبل التخفيض</label><input data-k="old" type="number" inputmode="numeric" value="${d.old||''}" placeholder="اختياري"></div></div>
<label>النوع</label><select data-k="cat">${opt(K,d.cat)}</select><label>القسم</label><select data-k="sec">${opt(SC,d.sec)}</select>
<label>الألوان</label>${chips('colors',colO,'','m').replace(/data-v="(\w)" class=""/g,(m,c)=>`data-v="${c}" class="${d.colors.includes(c)?'on':''}"`)}
<label>المقاسات</label><div class="chips">${S.map(z=>`<button data-m="sizes" data-v="${z}" class="${d.sizes.includes(z)?'on':''}">${z}</button>`).join('')}</div>
<label>الكمية لكل لون ومقاس</label>${d.colors.flatMap(c=>d.sizes.map(z=>{const k=c+'|'+z;return `<div class="line"><span>${C[c][0]} <bdi>${z}</bdi></span><input data-q="${k}" type="number" min="0" inputmode="numeric" style="width:96px" value="${d.stock[k]??3}"></div>`})).join('')||'<p class="note">اختر لونًا ومقاسًا أولًا</p>'}
<p><button class="pri" data-a="save">حفظ القطعة</button></p>`};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.m){const l=form[d.m],x=l.indexOf(d.v);x<0?l.push(d.v):l.splice(x,1);draw()}
else if(d.a=='save'){const x=form,stock={};x.colors.forEach(c=>x.sizes.forEach(z=>stock[c+'|'+z]=Math.max(0,+(x.stock[c+'|'+z]??3))));
if(!x.name.trim()||!(+x.price>0)||!x.colors.length||!x.sizes.length)return toast('أكمل الاسم والسعر واللون والمقاس');
const old=get(x.id),it={id:x.id||Math.max(...items.map(i=>i.id))+1,name:x.name.trim(),price:+x.price,old:+x.old,cat:x.cat,sec:x.sec,colors:x.colors,stock,photos:x.photos,out:x.outfit?[+x.outfit]:[],season:old?old.season:'a',views:old?old.views:0,desc:old?old.desc:'قصّة واسعة ومريحة للمقاسات الكبيرة.',upd:Date.now()};
old?items[items.indexOf(old)]=it:items.push(it);save();location.href='owner.html'}});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(d.k)form[d.k]=t.value;if(d.q)form.stock[d.q]=t.value});
document.addEventListener('change',async e=>{if(e.target.id!='ph')return;const out=[];
for(const file of [...e.target.files].slice(0,3)){try{const m=await createImageBitmap(file),k=Math.min(1,700/m.width),c=document.createElement('canvas');c.width=m.width*k;c.height=m.height*k;c.getContext('2d').drawImage(m,0,0,c.width,c.height);out.push(c.toDataURL('image/jpeg',.75))}catch(x){toast('تعذر قراءة إحدى الصور')}}
form.photos=out;draw()});
draw();
}}
