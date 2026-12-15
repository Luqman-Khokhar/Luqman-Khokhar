// Generates the static SVG assets for the profile README. Run: node scripts/build-assets.mjs
import { writeFile } from 'node:fs/promises';
const C = { cream:'#F4ECDC', or:'#FF5E2B', orT:'#B8360C', bl:'#1F4FD8', dk:'#17163A', ye:'#FFC93C' };
const MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
const DISP = "Impact,Haettenschweiler,'Arial Narrow Bold',sans-serif";
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const RM = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}';
const base = (w,h,inner,css) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" role="img"><defs><pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="4.5" cy="4.5" r="1.4" fill="'+C.bl+'" opacity=".16"/></pattern><style>'+(css||'')+RM+'</style></defs><rect width="'+w+'" height="'+h+'" fill="'+C.cream+'"/><rect width="'+w+'" height="'+h+'" fill="url(#dots)"/>'+inner+'</svg>';
const out = (n,s) => writeFile('assets/'+n+'.svg', s);
const txt = (x,y,s,size,fill,extra) => '<text x="'+x+'" y="'+y+'" font-family="'+MONO+'" font-size="'+size+'" fill="'+fill+'" '+(extra||'')+'>'+esc(s)+'</text>';
const wrap = (s,n) => { const o=[]; let l=''; for (const w of s.split(' ')) { if ((l+' '+w).trim().length>n) { o.push(l); l=w; } else l=(l+' '+w).trim(); } if (l) o.push(l); return o; };
const G = { L:'M0 0V100H58', U:'M0 0V68A29 32 0 0 0 58 68V0', Q:'M29 0A29 50 0 1 0 29 100A29 50 0 1 0 29 0M40 78L64 108', M:'M0 100V0L34 62L68 0V100', A:'M0 100L32 0L64 100M14 68H50', N:'M0 100V0L60 100V0' };
const GW = { L:60, U:60, Q:64, M:68, A:64, N:60 };
let gx = 0, letters = '';
[...'LUQMAN'].forEach((ch,i) => { const p = '<path d="'+G[ch]+'" fill="none" stroke-width="20" stroke-linejoin="bevel" stroke-miterlimit="1.5"';
  letters += '<g transform="translate('+gx+' 0)" class="g g'+i+'"><g class="pb"><g transform="translate(6 5)">'+p+' stroke="'+C.bl+'"/></g></g><g class="po">'+p+' stroke="'+C.or+'"/></g></g>'; gx += GW[ch]+34; });
const rim = 'MERN ✺ REACT NATIVE ✺ KOTLIN ✺ NODE ✺ ';
const hcss = '.g .po,.g .pb{transform-box:fill-box;transform-origin:center}.g .po{animation:stamp .55s cubic-bezier(.2,1.5,.4,1) both}.g .pb{animation:stamp .55s .07s cubic-bezier(.2,1.5,.4,1) both,drift 7s 1.4s ease-in-out infinite alternate}.g1 *{animation-delay:.12s}.g2 .po{animation-delay:.24s}.g3 .po{animation-delay:.36s}.g4 .po{animation-delay:.48s}.g5 .po{animation-delay:.6s}.g2 .pb{animation-delay:.31s,1.4s}.g3 .pb{animation-delay:.43s,1.4s}.g4 .pb{animation-delay:.55s,1.4s}.g5 .pb{animation-delay:.67s,1.4s}@keyframes stamp{0%{opacity:0;transform:scale(1.3)}100%{opacity:1;transform:scale(1)}}@keyframes drift{to{transform:translate(-3px,3px)}}.spin{animation:rot 22s linear infinite}@keyframes rot{to{transform:rotate(360deg)}}';
out('header', base(860,300,
  '<rect x="16" y="16" width="828" height="268" fill="none" stroke="'+C.dk+'" stroke-width="3"/>'+
  '<circle cx="742" cy="190" r="50" fill="'+C.bl+'"/><circle cx="768" cy="168" r="50" fill="'+C.ye+'"/>'+
  '<g transform="translate(768 168)"><g class="spin"><path id="rim" d="M-33 0A33 33 0 1 1 33 0A33 33 0 1 1 -33 0" fill="none"/><text font-family="'+MONO+'" font-size="9.5" letter-spacing="1.6" fill="'+C.dk+'"><textPath href="#rim">'+rim+'</textPath></text></g></g>'+
  '<g transform="translate(48 62) scale(1.06)">'+letters+'</g>'+
  '<g transform="translate(48 206) rotate(-1.2)"><rect width="330" height="44" fill="'+C.dk+'"/>'+txt(165,29,'FULL-STACK DEVELOPER',19,C.cream,'text-anchor="middle" letter-spacing="2"')+'</g>'+
  '<g transform="translate(398 208) rotate(1)"><rect width="290" height="42" fill="none" stroke="'+C.orT+'" stroke-width="3"/>'+txt(145,28,'MERN + REACT NATIVE',17,C.orT,'text-anchor="middle" letter-spacing="1.5" font-weight="700"')+'</g>', hcss));
const heading = (n,t) => base(860,76, '<g transform="translate(18 10)"><circle cx="28" cy="28" r="28" fill="'+C.or+'"/><circle cx="36" cy="33" r="28" fill="'+C.bl+'" opacity=".5"/>'+txt(30,38,n,24,C.dk,'text-anchor="middle" font-weight="700"')+'</g><text x="96" y="54" font-family="'+DISP+'" font-size="44" letter-spacing="3" fill="'+C.dk+'">'+esc(t)+'</text><path d="M0 70H860" stroke="'+C.dk+'" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>');
for (const [n,t,f] of [['01','STACK','stack'],['02','IN PROGRESS','progress'],['03','SELECTED WORK','work'],['04','ACTIVITY','activity'],['05','SAY HELLO','hello']]) await out('h-'+f, heading(n,t));
const groups = [['FRONTEND',C.or,C.dk,['React JS','Next.js','TypeScript','Tailwind CSS','MUI','HTML / CSS']],['MOBILE',C.bl,C.cream,['React Native','Expo','Kotlin','Jetpack Compose']],['BACKEND',C.dk,C.cream,['Node.js','Express','MongoDB','REST APIs']],['TOOLING',C.ye,C.dk,['Git','GitHub Actions','Electron','VS Code']]];
for (const [i,[name,col,ink,items]] of groups.entries()) { let rows=''; for (let k=0;k<6;k++) rows += (items[k]?txt(22,92+k*40,items[k],19,C.dk):'')+'<path d="M22 '+(102+k*40)+'H398" stroke="'+C.dk+'" stroke-width="1.2" stroke-dasharray="1 6" stroke-linecap="round"/>';
  await out('stack-'+name.toLowerCase(), base(430,350,'<g transform="translate(10 12) rotate('+[-.8,.7,.5,-.6][i]+' 205 160)"><rect x="7" y="7" width="400" height="320" fill="'+col+'" opacity=".3"/><rect width="400" height="320" fill="'+C.cream+'" stroke="'+C.dk+'" stroke-width="2.5"/><rect width="400" height="44" fill="'+col+'"/>'+txt(22,29,name,19,ink,'font-weight="700" letter-spacing="4"')+rows+'</g>', '.k{animation:rise .6s both}@keyframes rise{from{opacity:0;transform:translateY(10px)}}')); }
const P = [
['Frameo','JavaScript','JavaScript app. Details in the repo.',['JavaScript'],'Frameo'],
['NexGen','Formerly Vantage','Node + MongoDB backend. Formerly Vantage.',['Node.js','MongoDB'],null],
['Keystride','TypeScript','Fast, minimal typing test with themes and live stats.',['TypeScript'],'Keystride'],
['LuckySaver','Kotlin','Instagram media downloader for Android.',['Kotlin','Jetpack'],'LuckySaver'],
['Lucky-Player','TypeScript','Offline video player built with React Native Expo.',['React Native','Expo'],'Lucky-Player'],
['Shipped-Works','TypeScript','TypeScript project. Details in the repo.',['TypeScript'],'Shipped-Works'],
['TwoFast Computer Academy','Web','Computer academy website.',['Web'],null],
['GradeGrid','JavaScript','JavaScript app. Details in the repo.',['JavaScript'],'GradeGrid'],
['Portfolio','TypeScript','My portfolio site.',['TypeScript'],'portfolio-resume'],
];
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g,'-');
for (const [i,[name,lang,desc,tags,repo]] of P.entries()) { const col=[C.or,C.bl,C.ye][i%3], ink=col===C.ye?C.dk:(col===C.or?C.dk:C.cream);
  let tx=22; const tg = tags.map(t => { const w=t.length*9.6+22; const o='<g transform="translate('+tx+' 176)"><rect width="'+w+'" height="30" fill="none" stroke="'+C.dk+'" stroke-width="1.8"/>'+txt(w/2,20.5,t,14,C.dk,'text-anchor="middle"')+'</g>'; tx+=w+8; return o; }).join('');
  const nm = name.toUpperCase(), size = Math.min(30, Math.floor(370/(nm.length*0.5)));
  const lines = wrap(desc,36).slice(0,2).map((l,k) => txt(22,108+k*21,l,15,C.dk)).join('');
  const mark = repo ? '<g transform="translate(364 44)"><circle r="20" fill="'+col+'"/><path d="M-7 7L7 -7M-7 -7H7V7" stroke="'+ink+'" stroke-width="3" fill="none"/></g>' : '';
  await out('project-'+slug(name), base(430,240,'<g transform="translate(10 10) rotate('+[-.7,.6][i%2]+' 205 105)" class="pc"><rect x="7" y="7" width="400" height="210" fill="'+col+'" opacity=".32"/><rect width="400" height="210" fill="'+C.cream+'" stroke="'+C.dk+'" stroke-width="2.5"/><rect width="400" height="9" fill="'+col+'"/>'+txt(22,40,'№ 0'+(i+1)+' · '+lang.toUpperCase(),13,C.bl,'letter-spacing="2" font-weight="700"')+'<text x="22" y="82" font-family="'+DISP+'" font-size="'+size+'" letter-spacing="1.2" fill="'+C.dk+'">'+esc(nm)+'</text>'+lines+tg+mark+'</g>', '.pc{animation:rise .6s '+(i*.06)+'s cubic-bezier(.2,1,.3,1) both}@keyframes rise{from{opacity:0;transform:translateY(10px)}}')); }
await out('zuno', base(860,220,'<rect x="16" y="16" width="828" height="188" fill="'+C.cream+'" stroke="'+C.dk+'" stroke-width="3"/><rect x="16" y="16" width="828" height="10" fill="'+C.or+'"/><text x="44" y="100" font-family="'+DISP+'" font-size="64" letter-spacing="3" fill="'+C.dk+'">ZUNO</text>'+txt(46,136,'Native Android app · Kotlin · in development',18,C.dk)+'<g transform="translate(44 156)"><rect width="772" height="22" fill="none" stroke="'+C.dk+'" stroke-width="2.5"/><clipPath id="bar"><rect x="3" y="3" width="766" height="16"/></clipPath><g clip-path="url(#bar)"><g class="belt"><path d="M-60 22L-30 0H0L-30 22ZM0 22L30 0H60L30 22ZM60 22L90 0H120L90 22Z" fill="'+C.or+'"/></g></g></g><g transform="translate(676 70) rotate(-5)"><rect width="140" height="40" fill="'+C.bl+'"/>'+txt(70,26,'IN PROGRESS',15,C.cream,'text-anchor="middle" font-weight="700" letter-spacing="2"')+'</g>', '.belt{animation:belt 1.6s linear infinite}@keyframes belt{from{transform:translateX(0)}to{transform:translateX(60px)}}'.replace('<g class="belt">','')));
const btn = (f,label,col,ink) => out('btn-'+f, base(280,70,'<rect x="8" y="8" width="262" height="52" fill="'+col+'" opacity=".35"/><rect x="3" y="3" width="262" height="52" fill="'+col+'" stroke="'+C.dk+'" stroke-width="2.5"/>'+txt(134,36,label,19,ink,'text-anchor="middle" font-weight="700" letter-spacing="3"')));
await btn('email','EMAIL ME',C.or,C.dk); await btn('linkedin','LINKEDIN',C.bl,C.cream); await btn('github','ALL REPOS',C.ye,C.dk);
console.log('assets built');
