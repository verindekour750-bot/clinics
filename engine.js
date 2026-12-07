/* Roit Cove preview engine: renders a clinic site from the master dental design */
(async function(){
const CDN='https://cdn.jsdelivr.net/gh/verindekour750-bot/dr-anant-pal-singh@769c0c684560540af1bcc39512701bde6fec6095/';
const RULES={"R": [["Dr Anant Pal <em>Singh</em>", "{{LOGO}}"], ["Signature of Dr Anant Pal Singh", "Signature of {{DOC}}"], [">Anant Pal Singh</text>", ">{{SIGN}}</text>"], ["Dr Anant Pal Singh", "{{DOC}}"], ["Dr Singh", "{{DRS}}"], ["Anant Pal Singh", "{{DOCNAME}}"], ["Medicare Clinic Juhu", "{{CLINIC}} {{AREA}}"], ["Medicare Clinic", "{{CLINIC}}"], ["General Physician and Surgeon", "{{ROLE}}"], ["General physician and surgeon", "{{ROLE}}"], ["MBBS (Bom), FAGE", "{{QUAL}}"], ["Justdial", "Google"], ["Juhu Mumbai", "{{AREA}} {{CITY}}"], ["<span class=\"w\" style=\"--i:0\" aria-hidden=\"true\">Dr</span><span class=\"w\" style=\"--i:1\" aria-hidden=\"true\">Anant</span><span class=\"w\" style=\"--i:2\" aria-hidden=\"true\">Pal</span><em class=\"w\" style=\"--i:3\" aria-hidden=\"true\">Singh</em>", "{{MAST}}"], ["Creado Apartments, Juhu Gaothan #2, Juhu Church Road, Vile Parle (W), Mumbai 400049", "{{ADDR}}"], ["Creado Apartments, Juhu Gaothan #2<br>Juhu Church Road, Vile Parle (W)<br>Mumbai 400049", "{{ADDRBR}}"], ["Juhu Gaothan #2, Vile Parle (W), Mumbai 400049. Near ISKCON Temple and Juhu Bus Depot, opposite Welcome Medical Store. Open daily till 11 PM.", "{{ADDRREST}} {{NEAR}} {{HOURS_SENT}}"], ["Near ISKCON Temple and Juhu Bus Depot, opposite Welcome Medical Store.", "{{NEAR}}"], ["Near ISKCON Temple and Juhu Bus Depot", "{{NEAR_SHORT}}"], ["Opposite Welcome Medical Store, a short walk from ISKCON Temple and Juhu Bus Depot. Open daily, till late.", "{{NEAR}} {{HOURS_SENT}}"], ["{{CLINIC}} is at Creado Apartments, Juhu Gaothan #2, on Juhu Church Road, Vile Parle (W). It has been {{DRS}}'s practice for more than three decades.", "{{CLINIC}} is at {{ADDR}}. {{CLINIC_LINE}}"], ["{{DOC}}, {{QUAL}}, has practised from {{CLINIC}}, Creado Apartments, Juhu Church Road, since 1992, a short walk from ISKCON Temple.", "{{ABOUT1}}"], ["Over three decades, patients who first came as young adults now bring their children and their parents. On Google, 515 patients give him an average of 4.8 out of 5 and describe him as compassionate, patient and attentive.", "{{ABOUT2}}"], ["{{CLINIC}} opened on Juhu Church Road in 1992. Patients who first came as young adults now bring their children and their parents. They describe {{DRS}} as compassionate, patient and attentive, and many have seen him for years.", "{{HOME_INTRO}}"], ["The chairs, the tools and the materials have changed many times since 1992. What patients come back for has stayed the same: a dentist who takes his time, explains honestly, and treats them like family.", "{{ARCHIVE}}"], ["The dentist behind {{CLINIC}} on Juhu Church Road, caring for the same families since 1992.", "{{ABOUT_LEDE}}"], ["34 years of gentle, careful dentistry", "{{YEARS}} years of gentle, careful dentistry"], ["Three decades on Juhu Church Road", "{{YEARS}} years in {{AREA}}"], ["{{CLINIC}} opens on Juhu Church Road.", "{{DRS}} begins practice."], ["Bombay University, year to add.", "{{EDU}}"], ["A neighbourhood dental clinic since 1992", "A neighbourhood dental clinic in {{AREA}}"], ["Listed as open daily until 11 PM. To be confirmed with the clinic before launch.", "{{HOURS_SENT}}"], ["Sketch map of Juhu Church Road, with the clinic near ISKCON Temple and Juhu Bus Depot", "Sketch map of {{STREET}}, with the clinic near {{LM1}} and {{LM2}}"], ["ISKCON Temple, Juhu, a short walk away", "{{LM1}}, nearby"], ["Juhu Bus Depot is right nearby", "{{LM2}} is close by"], ["Welcome Medical Store, directly opposite the clinic", "{{LM3}}"], ["Opposite Welcome Medical Store", "{{LM3}}"], ["ISKCON Temple", "{{LM1}}"], ["Juhu Bus Depot", "{{LM2}}"], ["Welcome", "{{LM3S}}"], ["Clinic entrance on Juhu Church Road", "The clinic, {{AREA}}"], ["Daily, till 11 PM", "{{HOURS_SHORT}}"], ["Open daily, till 11 PM", "{{HOURS_SHORT}}"], ["Open daily till 11 PM", "{{HOURS_SHORT}}"], ["Years on Juhu Church Road", "Years in practice"], ["Juhu Church Road", "{{STREET}}"], ["<b data-n=\"1992\" data-from=\"1940\">1992", "<b data-n=\"{{SINCE}}\" data-from=\"1940\">{{SINCE}}"], ["<b data-n=\"34\">34", "<b data-n=\"{{YEARS}}\">{{YEARS}}"], ["<b data-n=\"4.8\" data-d=\"1\">4.8", "<b data-n=\"{{RATING}}\" data-d=\"1\">{{RATING}}"], ["<span data-n=\"4.8\" data-d=\"1\">4.8", "<span data-n=\"{{RATING}}\" data-d=\"1\">{{RATING}}"], ["<b data-n=\"515\">515", "<b data-n=\"{{COUNT}}\">{{COUNT}}"], ["515 ratings, an average of 4.8 out of 5, and families who keep coming back.", "{{COUNT}} ratings, an average of {{RATING}} out of 5, and families who keep coming back."], ["4.8 average from 515", "{{RATING}} average from {{COUNT}}"], ["4.8 from 515", "{{RATING}} from {{COUNT}}"], ["515 patient ratings", "{{COUNT}} patient ratings"], ["of 515", "of {{COUNT}}"], ["three generations of smiles", "{{THREEGEN}}"], ["Since 1992", "Since {{SINCE}}"], ["since 1992", "since {{SINCE}}"], ["Issue 34", "Issue {{YEARS}}"], ["issue 34", "issue {{YEARS}}"], ["A short review helps other families in Juhu", "A short review helps other families in {{AREA}}"], ["CLINIC={wa:'',phone:''}", "CLINIC={wa:'{{WA}}',phone:'{{PHONE}}'}"]], "REG2": [["https://www\\.google\\.com/maps/search/\\?api=1&query=Medicare[^\"]*", "{{MAPS}}"], ["https://www\\.justdial\\.com/[^\"]*", "{{MAPS}}"], ["(?<![\\w/.-])Juhu(?![\\w-])", "{{AREA}}"], [">1992<", ">{{SINCE}}<"], ["Mumbai 400049", "{{ADDR3}}"]], "R3": [["\"Many have been going to him for years, and recommend him highly to others.\"", "\"{{QUOTE2}}\""], ["\"Compassionate, patient and attentive to his patients' needs.\"", "\"{{QUOTE1}}\""], ["\"Compassionate, patient and attentive to his patients' needs\"", "\"{{QUOTE1}}\""], ["\"Many have been going to him for years.\"", "\"{{QUOTE2}}\""], ["\"Many have been going to him for years\"", "\"{{QUOTE2}}\""], ["How he works", "How {{HE}} works"], ["Read his story", "Read {{HIS}} story"], ["he treats", "{{HE}} treats"], ["Raise a hand and he pauses", "Raise a hand and {{HE}} pauses"], ["before he begins", "before {{HE}} begins"], ["explain what he finds", "explain what {{HE}} finds"], [", he will say so", ", {{HE}} will say so"], ["Creado Apartments, ", "{{ADDR1}}, "], ["data-d=\"1\" style=\"font:800 clamp(100px,13vw,180px)/.9 var(--serif);font-stretch:76%\">4.8", "data-d=\"1\" style=\"font:800 clamp(100px,13vw,180px)/.9 var(--serif);font-stretch:76%\">{{RATING}}"], ["Where to find him", "Where to find {{HIM}}"], ["Justdial", "Google"], ["<p class=\"legal\">", "<p class=\"legal\">Design preview by Roit Cove, not yet the clinic's official website<i class=\"sep\"></i>"]], "REG3": [[">4\\.8<", ">{{RATING}}<"]]};
const parts=location.pathname.split('/').filter(Boolean); // [repo, slug, page]
const slug=window.__SLUG||parts[1]||''; let C=window.CLINIC_DATA||(window.CLINICS||{})[slug];
if(!C){document.title='Not found';document.body&&(document.body.innerHTML='<p style="font:16px sans-serif;padding:40px">Page not found.</p>');return;}
if(!window.__PAGE && parts.length===2 && !location.pathname.endsWith('/')){location.replace(location.pathname+'/'+location.search);return;}
const esc=s=>String(s==null?'':s);
const words=s=>esc(s).trim().split(/\s+/);
const doc=C.doc||'';                       // e.g. "Dr Rani Patil" or ""
const docname=doc.replace(/^Dr\.?\s*/i,'');
const g=C.gender||'';
const HE=doc?(g==='f'?'she':'he'):'the dentist', HIS=doc?(g==='f'?'her':'his'):"the clinic's", HIM=doc?(g==='f'?'her':'him'):'the clinic';
const DRS=doc?('Dr '+words(docname).slice(-1)[0]):'the dentist';
const head=doc||C.clinic;
const hw=words(doc||C.mastName||head);
const MAST=hw.map((w,i)=>i===hw.length-1&&hw.length>1?`<em class="w" style="--i:${i}" aria-hidden="true">${w}</em>`:`<span class="w" style="--i:${i}" aria-hidden="true">${w}</span>`).join('');
const lw=words(head); const LOGO=lw.length>1?lw.slice(0,-1).join(' ')+' <em>'+lw.slice(-1)[0]+'</em>':head;
const since=+C.since||0, YEARS=since?Math.max(1,2026-since):0;
const V={
 LOGO, MAST, DOC:head, DOCNAME:docname||C.clinic, SIGN:docname||C.clinic, DRS, HE, HIS, HIM,
 CLINIC:C.clinic, AREA:C.area, CITY:C.city, STREET:C.street||C.area, ROLE:C.role||'Dental Surgeon', QUAL:C.qual||'BDS',
 ADDR:C.addr, ADDR1:C.addr1||C.clinic, ADDRBR:esc(C.addr).split(/,\s*/).reduce((a,p,i,arr)=>a+(i?(i%2?', ':'<br>'):'')+p,''),
 ADDRREST:C.addr, ADDR3:C.city, NEAR:C.near||('In '+C.area+', '+C.city+'.'), NEAR_SHORT:C.nearShort||('In '+C.area),
 LM1:C.lm1||C.area, LM2:C.lm2||C.city, LM3:C.lm3||(C.area+', '+C.city), LM3S:C.lm3s||C.area,
 HOURS_SHORT:C.hours||'Hours on Google', HOURS_SENT:C.hoursSent||((C.hours||'See Google for hours')+'.'),
 RATING:C.rating, COUNT:C.count, SINCE:since, YEARS,
 MAPS:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(C.clinic+' '+(C.addr||C.city)),
 WA:C.wa||'', PHONE:C.phone||'',
 QUOTE1:C.quote1||'Explains everything clearly, painless treatment', QUOTE2:C.quote2||'Patients recommend the clinic to family and friends',
 THREEGEN:C.threegen||((+C.count>=1000?'thousands':'hundreds')+' of happy smiles'),
 HOME_INTRO:C.intro||(doc?`${doc} has cared for patients in ${C.area}, ${C.city}${since?' since '+since:''}. ${C.count} patients rate ${HIM} ${C.rating} out of 5 on Google, and many come back with their families.`:null)||`${C.clinic} has cared for patients in ${C.area}, ${C.city}${since?' since '+since:''}. ${C.count} patients rate it ${C.rating} out of 5 on Google, and many come back with their families.`,
 ARCHIVE:C.archive||`Dentistry keeps changing, from digital X rays to modern implants and aligners. What patients come back for has stayed the same: unhurried care, honest explanations, and treatment that is planned around them.`,
 ABOUT_LEDE:C.lede||(doc?`${C.role||'Dental surgeon'} in ${C.area}, caring for families${since?' since '+since:' across '+C.city}.`:null)||`The team behind ${C.clinic} in ${C.area}, caring for families${since?' since '+since:' across '+C.city}.`,
 ABOUT1:C.about1||`${head} has looked after patients at ${C.clinic}, ${C.area}${since?', since '+since:''}.`,
 ABOUT2:C.about2||`On Google, ${C.count} patients give the clinic an average of ${C.rating} out of 5.`,
 CLINIC_LINE:C.clinicLine||(since?`It has served ${C.area} since ${since}.`:`Patients come from across ${C.city}.`),
 STREETUP:esc(C.street||C.area).toUpperCase(), DAYS:C.days||7, QUALSHORT:(C.qual||'BDS').split(/[ ,]/)[0], EDU:C.edu||'Qualified dental surgeons, registered with the Dental Council of India.'
};

const EXTRA=[["from './optics.js'","from '"+CDN+"optics.js'"],
['>MBBS</b>','>{{QUALSHORT}}</b>'],['>FAGE</b>','>{{COUNT}}</b>'],['Fellowship, year to add.','Patients who have reviewed the clinic on Google.'],
['>2000s</b>','>{{CITY}}</b>'],['A second generation of patients begins to arrive.','Families from across {{CITY}} keep coming back.'],
['Outlined cards are milestones still to collect from {{DRS}}','Details shared by the clinic'],
['JUHU CHURCH ROAD','{{STREETUP}}'],['{{DOC}}, left','Inside {{CLINIC}}'],

["Google's summary of {{COUNT}} patient ratings",'From a patient review on Google'],
[', arms folded, in a light blue shirt and white turban',''],[', left, in a white shirt and turban, with a guest',' at the clinic'],['{{DRS}} with a guest','At the clinic'],['{{DRS}} with a patient','With a patient']];
if(!doc) EXTRA.push(['>His story<','>Our story<'],['One dentist, one address,','One clinic, one address,'],['One dentist across the years means your dental history is already understood','One team across the years means your dental history is already understood']);
const NOSINCE=[['<b data-n="{{SINCE}}" data-from="1940">{{SINCE}}</b><span>{{CLINIC}} opens</span>','<b data-n="8">8</b><span>Core treatments</span>'],
['<b data-n="{{YEARS}}">{{YEARS}}</b><span>Years in practice</span>','<b data-n="{{DAYS}}">{{DAYS}}</b><span>Days open a week</span>'],
['Issue {{YEARS}}','Issue 01'],['issue {{YEARS}}','issue 01'],['Since {{SINCE}}<i class="sep"></i>{{AREA}}','{{CITY}}<i class="sep"></i>{{AREA}}'],['since {{SINCE}}','rated {{RATING}}'],
['<b class="outline" aria-hidden="true">{{SINCE}}</b>','<b class="outline" aria-hidden="true">{{RATING}}</b>'],
['<dt>In practice since</dt><dd>{{SINCE}}</dd>','<dt>Open</dt><dd>{{HOURS_SHORT}}</dd>'],
['{{YEARS}} years of gentle, careful dentistry','Gentle, careful dentistry'],['{{YEARS}} years in {{AREA}}','A clinic in {{AREA}}'],
['>{{SINCE}}</b><p style="margin:0;font-size:17px">{{DRS}} begins practice.','>{{AREA}}</b><p style="margin:0;font-size:17px">{{CLINIC}} opens its doors.']];
const tx=s=>{
 for(const [a,b] of RULES.R) s=s.split(a).join(b);
 for(const [p,b] of RULES.REG2) s=s.replace(new RegExp(p,'g'),b);
 for(const [a,b] of RULES.R3) s=s.split(a).join(b);
 for(const [p,b] of RULES.REG3) s=s.replace(new RegExp(p,'g'),b);
 for(const [a,b] of EXTRA) s=s.split(a).join(b);
 if(!C.since) for(const [a,b] of NOSINCE) s=s.split(a).join(b);
 s=s.replace(/,[^",]*(?:arms folded|white shirt)[^"]*turban[^"]*/g,'');
 s=s.replace(/\{\{(\w+)\}\}/g,(m,k)=>k in V?(/^(MAPS|WA|PHONE)$/.test(k)?esc(V[k]):esc(V[k]).replace(/'/g,'\u2019')):m);
 const ph=[...(C.docPhoto?[C.docPhoto]:[]),...(C.photos||[])].map(p=>/^(https?:|data:)/.test(p)?p:'https://lh3.googleusercontent.com/grass-cs/'+p+'=w1200-h1500-k-no');
 const mono=()=>{const nm=(doc||C.clinic);const ini=nm.replace(/^Dr\.?\s+/,'').split(/\s+/).filter(w=>/^[A-Za-z]/.test(w)).map(w=>w[0].toUpperCase()).slice(0,2).join('');const role=(C.role||'Dental Surgeon').toUpperCase();const e=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 853 1150"><defs><radialGradient id="g" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#ffffff" stop-opacity=".10"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs><circle cx="426" cy="540" r="340" fill="url(#g)"/><circle cx="426" cy="540" r="330" fill="none" stroke="ACCENTCLR" stroke-width="5"/><circle cx="426" cy="540" r="300" fill="none" stroke="#f4f1ea" stroke-opacity=".25" stroke-width="1.5"/><text x="426" y="${ini.length>1?640:650}" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="${ini.length>1?290:330}" fill="#f4f1ea">${e(ini)}</text><text x="426" y="960" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="38" letter-spacing="6" fill="ACCENTCLR">${e(nm.toUpperCase())}</text><text x="426" y="1015" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="24" letter-spacing="8" fill="#f4f1ea" fill-opacity=".7">${e(role)}</text></svg>`;
return 'data:image/svg+xml,'+encodeURIComponent(svg).replace(/ACCENTCLR/g,'ACCENTCLR')};
const clinicPh=(C.photos||[]).map(p=>/^(https?:|data:)/.test(p)?p:'https://lh3.googleusercontent.com/grass-cs/'+p+'=w1200-h1500-k-no');
const holder=()=>{const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 800"><rect x="0" y="0" width="640" height="800" rx="28" fill="#ffffff"/><rect x="22" y="22" width="596" height="756" rx="18" fill="none" stroke="#c9c4ba" stroke-width="3" stroke-dasharray="14 12"/><g fill="none" stroke="#9a958c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><circle cx="320" cy="268" r="74"/><path d="M178 470c22-70 80-108 142-108s120 38 142 108"/></g><text x="320" y="575" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="44" fill="#2b2a27">Your picture</text><text x="320" y="630" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="44" fill="#2b2a27">would be here</text></svg>`;return 'data:image/svg+xml,'+encodeURIComponent(svg)};
s=s.split('doctor.webp').join(C.docPhoto?ph[0]:holder());
 s=s.split('moment.webp').join((C.docPhoto?ph[1]:clinicPh[0])||'tools.webp');
 let k=2; s=s.replace(/\[''\s*,\s*'/g,m=>ph[k]?"['"+ph[k++]+"','":m);
 s=s.split(C.clinic+', '+C.clinic).join(C.clinic).split(C.addr1+', <em>'+(C.street||C.area)+'</em>').join(C.addr1+', <em>'+C.area+'</em>');
 if(!doc) s=s.replace(/\. the dentist/g,'. The dentist').replace(/before the dentist begins/g,'before treatment begins');
 return s;
};
const page=window.__PAGE||(/\.html$/.test(parts[2]||'')?parts[2]:'index.html');
if(C.docPhoto&&/\.txt$/.test(C.docPhoto)){try{C.docPhoto=(await fetch(C.docPhoto).then(r=>r.ok?r.text():'')).trim()}catch(e){C.docPhoto=''}}
const [h,j,css]=await Promise.all([fetch(CDN+page).then(r=>r.ok?r.text():fetch(CDN+'index.html').then(x=>x.text())),fetch(CDN+'site.js').then(r=>r.text()),fetch(CDN+'site.css').then(r=>r.ok?r.text():'')]);
let html=tx(h), sj=tx(j);
html=html.replace(/(src="|href="|url\()(?!https?:|data:|#|\$\{|\/)([\w.-]+\.(?:webp|css|png|jpg|svg|js))/g,(m,a,b)=>b==='site.js'?m:a+CDN+b);

const TH=[["#2bd46e","#0c7a3d","#b8f28c","Playfair Display"],["#ff6b4a","#b8381f","#ffc2a8","Fraunces"],["#3d8bff","#1f4fb8","#a8ccff","DM Serif Display"],["#f2b632","#9a6a00","#ffe29a","Cormorant Garamond"],["#9b6bff","#5b2fc4","#d4c2ff","Instrument Serif"],["#ff4f9a","#b3175c","#ffc0dc","Playfair Display"],["#22d3c5","#0b7f77","#a7f3ec","Fraunces"],["#ff8a1f","#b45309","#ffd2a1","DM Serif Display"],["#ff4d5e","#b4142a","#ffb3bb","Cormorant Garamond"],["#38bdf8","#0369a1","#bae6fd","Instrument Serif"],["#a3e635","#4d7c0f","#e2fbb0","Playfair Display"],["#e8a087","#9a4f3a","#f6d3c6","Fraunces"]];
const hsh=x=>[...x].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const th=TH[(C.theme!=null?+C.theme:hsh(slug))%TH.length];
const hexHue=h=>{const r=parseInt(h.slice(1,3),16)/255,g=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5,7),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return 0;let H=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return (H*60+360)%360};
const rot=Math.round(hexHue(th[0])-hexHue('#2bd46e'));const rgb=[1,3,5].map(i=>parseInt(th[0].slice(i,i+2),16)).join(',');
const recolor=x=>x.split('#2bd46e').join(th[0]).split('#3ddc84').join(th[0]).split('#0c7a3d').join(th[1]).split('#b8f28c').join(th[2]).split('43,212,110').join(rgb);
const fam=th[3],famQ=fam.replace(/ /g,'+');
const themeHead=`<link href="https://fonts.googleapis.com/css2?family=${famQ}:ital,wght@0,400;1,400${fam==='Instrument Serif'||fam==='DM Serif Display'?'':';1,600;1,700'}&display=swap" rel="stylesheet"><style>:root{--accent:light-dark(${th[1]},${th[0]});--green:${th[0]};--lime:${th[2]};--it:"${fam}",Georgia,serif;--name:"${fam}",Georgia,serif}</style>`;
const person=(x,isIndex)=>{if(!doc)return x;const DOCn=esc(doc),ROLE=esc(V.ROLE),AREA=esc(C.area),DRSn=DRS;
 const cls=[...new Set([C.clinic,C.clinic.replace(/'/g,'’')])];
 for(const cl of cls){x=x.split(cl+' '+C.area).join(ROLE+', '+AREA).split('<small>'+cl+' <b>').join('<small>'+ROLE+' <b>')}
 x=x.split("not yet the clinic's official website").join('not yet '+DOCn+'’s official website').split("['clinic.html','Clinic','clinic']").join("['clinic.html','Practice','clinic']").split("'clinic.html':'The clinic'").join("'clinic.html':'The practice'");
 if(!isIndex)return x;
 for(const cl of cls){x=x.split('<span>'+cl+' opens</span>').join('<span>Practising since</span>').split('Inside '+cl).join('At the chair, '+AREA).split('<b>'+cl+'</b>').join('<b>'+DOCn+'</b>').split('>'+cl+', ').join('>')}
 x=x.split('From the clinic').join('From '+DRSn).split('The clinic confirms your slot').join(DRSn+'’s desk confirms your slot').split('Short answers from the clinic').join('Short answers from '+DRSn).split('Please confirm timings with the clinic.').join('Please confirm timings before you visit.').split('>The clinic</a>').join('>The practice</a>').split('with the clinic near').join('with the practice near').split("The clinic's WhatsApp number").join('The WhatsApp number');
 for(const cl of cls)x=x.split(cl).join(DOCn);
 return x};
html=recolor(person(html,page==='index.html'));sj=recolor(person(sj,page==='index.html'));
const heroCss='<style>.cover .star{display:flex;align-items:flex-end;justify-content:center;width:min(42vw,600px);--ds:'+(C.docScale||1)+'}.cover .star img{height:auto;width:auto;max-width:calc(100% * var(--ds));max-height:100%;object-fit:contain}@media(max-width:700px){.cover .star{width:82vw;bottom:205px}.cover .star img{-webkit-mask-image:linear-gradient(#000 80%,transparent);mask-image:linear-gradient(#000 80%,transparent)}.cover .star img[src^="data:image/svg"]{-webkit-mask-image:none;mask-image:none;max-width:62%}}@media (hover:none),(max-width:700px){.edit{height:auto!important}.edit .pinbox{position:static;height:auto;overflow:visible;padding:64px 0 32px}.edit .track{overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;transform:none!important;padding-bottom:12px;scrollbar-width:none}.edit .track::-webkit-scrollbar{display:none}.edit figure{scroll-snap-align:center}.edit .bar2{display:none}.sw .w{padding-bottom:.24em;margin-bottom:-.08em}.sw .w>span{transition-duration:.75s}[data-cine]{clip-path:none!important}}</style>';
html=html.replace('</head>',themeHead+heroCss+'</head>');
html=html.split('ACCENTCLR').join(encodeURIComponent(th[0]));
const jsAsset=x=>x.replace(/(['"`])([\w-]+\.(?:webp|png|jpg|svg))\1/g,(m,q,b)=>q+CDN+b+q);html=jsAsset(html);sj=jsAsset(sj);
const MOBQ="matchMedia('(hover: none), (max-width: 700px)').matches";
sj='const MOB='+MOBQ+';'+sj;
sj=sj.replace("const px=[...document.querySelectorAll('[data-speed]')];","const px=MOB?[]:[...document.querySelectorAll('[data-speed]')];");
sj=sj.replace("const cine=[...document.querySelectorAll('[data-cine]')];","const cine=MOB?[]:[...document.querySelectorAll('[data-cine]')];");
sj=sj.replace("if(!tr||reduce)return;","if(!tr||reduce||MOB)return;");
html=html.replace("addEventListener('scroll',cov,{passive:true});cov()","if(!"+MOBQ+")addEventListener('scroll',cov,{passive:true});cov()");

html=html.replace('<head>','<head><meta name="robots" content="noindex,nofollow">');
if(css)html=html.replace('<link rel="stylesheet" href="'+CDN+'site.css">','<style>'+recolor(css.replace(/url\((?!data:|https?:|"|\')([\w.-]+)\)/g,'url('+CDN+'$1)'))+'</style>');
html=html.replace('<script src="site.js"></script>','<script>'+sj.replace(/<\/script/gi,'<\\/script')+'<\/script>');
document.open();document.write(html);document.close();
})();
