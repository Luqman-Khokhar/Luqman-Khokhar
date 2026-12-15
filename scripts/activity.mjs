// Generates assets/contrib.svg and assets/langs.svg. Node 18+. GITHUB_TOKEN optional (adds the contribution grid).
import { writeFile } from 'node:fs/promises';
const USER = process.env.GH_USER || 'Luqman-Khokhar';
const TOKEN = process.env.GITHUB_TOKEN;
const C = { cream:'#F4ECDC', or:'#FF5E2B', orT:'#B8360C', bl:'#1F4FD8', dk:'#17163A', ye:'#FFC93C' };
const MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
const DISP = "Impact,Haettenschweiler,'Arial Narrow Bold',sans-serif";
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const hdr = { 'User-Agent':'readme-activity', ...(TOKEN ? { Authorization:'Bearer '+TOKEN } : {}) };
const res = await fetch('https://api.github.com/users/'+USER+'/repos?per_page=100&type=owner', { headers:hdr });
if (!res.ok) { console.error('repos request failed', res.status); process.exit(1); }
const repos = (await res.json()).filter(r => !r.fork && !r.archived && r.language);
const langs = {}; for (const r of repos) langs[r.language] = (langs[r.language]||0)+1;
const top = Object.entries(langs).sort((a,b)=>b[1]-a[1]).slice(0,5); const max = top[0]?.[1]||1;
let total = null, weeks = [];
if (TOKEN) {
  const q = '{ user(login:"'+USER+'") { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { contributionCount } } } } } }';
  const j = await (await fetch('https://api.github.com/graphql', { method:'POST', headers:{...hdr,'Content-Type':'application/json'}, body:JSON.stringify({query:q}) })).json();
  if (j.errors) console.error('graphql errors', JSON.stringify(j.errors));
  const cal = j.data?.user?.contributionsCollection?.contributionCalendar;
  if (cal) { total = cal.totalContributions; weeks = cal.weeks.slice(-24).map(w => w.contributionDays.map(d => d.contributionCount)); }
}
const shell = (inner, css) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 300" width="430" height="300" role="img"><defs><pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="4.5" cy="4.5" r="1.4" fill="'+C.bl+'" opacity=".16"/></pattern><style>'+(css||'')+'@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style></defs><rect width="430" height="300" fill="'+C.cream+'"/><rect width="430" height="300" fill="url(#dots)"/><rect x="10" y="10" width="400" height="280" fill="'+C.cream+'" stroke="'+C.dk+'" stroke-width="2.5"/>'+inner+'</svg>';
const t = (x,y,s,size,fill,extra) => '<text x="'+x+'" y="'+y+'" font-family="'+MONO+'" font-size="'+size+'" fill="'+fill+'" '+(extra||'')+'>'+esc(s)+'</text>';
const level = n => n===0 ? 0 : n<3 ? 1 : n<6 ? 2 : n<10 ? 3 : 4;
const cols = [C.dk, C.ye, C.or, C.bl, C.dk];
let grid = '';
const src = weeks.length ? weeks : Array.from({length:24}, () => Array(7).fill(0));
src.forEach((w,i) => w.forEach((n,j) => { const l = weeks.length ? level(n) : 0; grid += '<rect x="'+(i*15)+'" y="'+(j*15)+'" width="11" height="11" fill="'+(l?cols[l]:'none')+'" stroke="'+C.dk+'" stroke-width="'+(l?0:1)+'" opacity="'+(l?1:.22)+'"/>'; }));
const head = total === null
  ? t(0,34,'SYNCING',34,C.orT,'font-weight="700" letter-spacing="3"')+t(0,60,'first run after merge, then daily',14,C.dk)
  : '<text x="0" y="44" font-family="'+DISP+'" font-size="58" fill="'+C.orT+'">'+total.toLocaleString('en-US')+'</text>'+t(0,68,'CONTRIBUTIONS · LAST YEAR',13,C.dk,'letter-spacing="2" font-weight="700"');
await writeFile('assets/contrib.svg', shell('<g transform="translate(28 34)">'+head+'<g transform="translate(0 96)">'+grid+'</g></g>'));
const bars = top.map(([n,c],i) => t(0,i*44+16,n,16,C.dk)+'<rect x="128" y="'+(i*44)+'" width="'+Math.round(c/max*190)+'" height="22" fill="'+[C.or,C.bl,C.ye,C.dk,C.or][i]+'" class="bar" style="animation-delay:'+(i*.1)+'s"/>'+t(136+Math.round(c/max*190),i*44+16,String(c),14,C.dk,'font-weight="700"')).join('');
await writeFile('assets/langs.svg', shell('<g transform="translate(28 38)">'+t(0,0,'TOP LANGUAGES · BY REPO',13,C.bl,'letter-spacing="2" font-weight="700"')+'<g transform="translate(0 34)">'+bars+'</g></g>', '.bar{transform-box:fill-box;transform-origin:left;animation:g .7s cubic-bezier(.2,1,.3,1) both}@keyframes g{from{transform:scaleX(0)}}'));
console.log('activity written', { total, langs: top });
