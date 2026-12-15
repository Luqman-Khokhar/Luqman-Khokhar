// Generates assets/activity.svg. Needs Node 18+. GITHUB_TOKEN optional (adds contribution grid).
import { writeFile } from 'node:fs/promises';
const USER = process.env.GH_USER || 'Luqman-Khokhar';
const TOKEN = process.env.GITHUB_TOKEN;
const C = { cream:'#F4ECDC', or:'#FF5E2B', bl:'#1F4FD8', dk:'#17163A', ye:'#FFC93C' };
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";
const hdr = { 'User-Agent':'readme-activity', ...(TOKEN ? { Authorization:'Bearer '+TOKEN } : {}) };
const repos = (await (await fetch('https://api.github.com/users/'+USER+'/repos?per_page=100&type=owner', { headers:hdr })).json()).filter(r => !r.fork && !r.archived && r.language);
const langs = {}; for (const r of repos) langs[r.language] = (langs[r.language]||0)+1;
const top = Object.entries(langs).sort((a,b)=>b[1]-a[1]).slice(0,5); const max = top[0]?.[1]||1;
let total = null, weeks = [];
if (TOKEN) {
  const q = '{ user(login:"'+USER+'") { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { contributionCount } } } } } }';
  const j = await (await fetch('https://api.github.com/graphql', { method:'POST', headers:{...hdr,'Content-Type':'application/json'}, body:JSON.stringify({query:q}) })).json();
  const cal = j.data?.user?.contributionsCollection?.contributionCalendar;
  if (cal) { total = cal.totalContributions; weeks = cal.weeks.slice(-30).map(w => w.contributionDays.map(d => d.contributionCount)); }
}
const level = n => n===0 ? 0 : n<3 ? 1 : n<6 ? 2 : n<10 ? 3 : 4;
const cols = [C.dk, C.ye, C.or, C.bl, C.dk];
let grid = '';
weeks.forEach((w,i) => w.forEach((n,j) => { const l = level(n); grid += '<rect x="'+(i*15)+'" y="'+(j*15)+'" width="11" height="11" fill="'+(l?cols[l]:'none')+'" stroke="'+C.dk+'" stroke-width="'+(l?0:1)+'" opacity="'+(l?1:.25)+'"/>'; }));
const bars = top.map(([n,c],i) => '<text x="0" y="'+(i*38+14)+'" font-family="'+MONO+'" font-size="13" fill="'+C.dk+'">'+n+'</text><rect x="120" y="'+(i*38)+'" width="'+Math.round(c/max*170)+'" height="18" fill="'+[C.or,C.bl,C.ye,C.dk,C.or][i]+'" class="bar" style="animation-delay:'+(i*.1)+'s"/><text x="'+(126+Math.round(c/max*170))+'" y="'+(i*38+14)+'" font-family="'+MONO+'" font-size="12" fill="'+C.dk+'">'+c+'</text>').join('');
const left = total === null
  ? '<text x="0" y="60" font-family="'+MONO+'" font-size="13" fill="'+C.bl+'">CONTRIBUTION GRID UPDATES DAILY</text>'
  : '<text x="0" y="58" font-family="Impact,Arial Narrow Bold,sans-serif" font-size="64" fill="'+C.or+'">'+total.toLocaleString('en-US')+'</text><text x="0" y="82" font-family="'+MONO+'" font-size="12" letter-spacing="2" fill="'+C.dk+'">CONTRIBUTIONS · LAST YEAR</text><g transform="translate(0 104)">'+grid+'</g>';
const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 300" width="860" height="300" role="img" aria-label="GitHub activity"><style>.bar{transform-box:fill-box;transform-origin:left;animation:g .7s cubic-bezier(.2,1,.3,1) both}@keyframes g{from{transform:scaleX(0)}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style><rect width="860" height="300" fill="'+C.cream+'"/><rect x="1.5" y="1.5" width="857" height="297" fill="none" stroke="'+C.dk+'" stroke-width="3"/><g transform="translate(36 40)">'+left+'</g><path d="M500 30V270" stroke="'+C.dk+'" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/><text x="540" y="52" font-family="'+MONO+'" font-size="12" letter-spacing="2" fill="'+C.bl+'">TOP LANGUAGES · BY REPO</text><g transform="translate(540 76)">'+bars+'</g></svg>';
await writeFile('assets/activity.svg', svg);
console.log('activity.svg written', { total, langs: top });
