const $=s=>document.querySelector(s);
let user=null,view=sessionStorage.iwView||'dashboard',q='',from='',to='',filt={},sort='new',report='all';
const store=()=>{try{return JSON.parse(sessionStorage.iw||localStorage.iwUser||'null')}catch{return null}};
const session=()=>db.users.find(u=>u.id===store()&&u.active==='Yes')||null;
const toast=m=>{$('#toast').textContent=m;setTimeout(()=>$('#toast').textContent='',2500)};
const stamp=r=>(r.date||r.due||'')+(r.time||'');
const rank={Low:1,Medium:2,High:3,Urgent:4};
const rows=k=>db[k].filter(r=>{const d=r.date||r.due||'';return(!from||d>=from)&&(!to||d<=to)&&Object.entries(filt).every(([f,v])=>!v||r[f]===v)&&Object.values(r).join(' ').toLowerCase().includes(q.toLowerCase())}).sort((a,b)=>sort==='due'?(a.due||'').localeCompare(b.due||''):sort==='priority'?(rank[b.priority]||0)-(rank[a.priority]||0):sort==='old'?stamp(a).localeCompare(stamp(b)):stamp(b).localeCompare(stamp(a)));
const latest=k=>[...db[k]].sort((a,b)=>stamp(b).localeCompare(stamp(a)))[0];
const pct=w=>Math.round(w.available/w.capacity*100);
const level=p=>p<=db.settings.critical?'Critical':p<=db.settings.low?'Needs Attention':'Adequate';
const tanks=(l=db.water)=>Object.values([...l].sort((a,b)=>stamp(a).localeCompare(stamp(b))).reduce((m,w)=>(m[w.tank]=w,m),{}));
const overdue=r=>!!r.due&&r.due<day()&&!['Completed','Cancelled'].includes(r.status);
const I={dashboard:'M3 3h8v8H3zM13 3h8v5h-8zM13 12h8v9h-8zM3 15h8v6H3z',heat:'M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0',water:'M12 3s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12z',fourh:'M4 5h16M4 10h16M4 15h16M4 20h16',checklist:'M4 12l5 5L20 6',plans:'M5 3v18M5 4h13l-3 4 3 4H5',notes:'M6 16V10a6 6 0 0 1 12 0v6l2 2H4zM10 21h4',reports:'M6 3h9l4 4v14H6zM9 13h7M9 17h7',log:'M12 7v5l3 3M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',users:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21a8 7 0 0 1 16 0',settings:'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4'};
const icon=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const NAV=[['Main',{dashboard:'Dashboard'}],['Monitoring',{heat:'Heat monitoring',water:'Water readiness'}],['Preparedness',{fourh:'4H scenario reference',checklist:'Readiness checklist',plans:'Action plans'}],['Reports',{reports:'Reports and analytics',notes:'Notifications',log:'Activity history'}],['Administration',{users:'User management',settings:'School and settings'}]];
const allowed=k=>k==='users'||k==='settings'?user.role==='Administrator':k==='log'?user.role==='Administrator':true;
function render(){
  user=session();
  if(!user){$('#root').innerHTML=`<div class="auth"><section><img src="assets/logo.svg" width="64" alt=""><h1>InitWatch</h1><p>El Niño heat and water readiness monitoring for schools in Cabuyao City, Laguna.</p></section><form class="box" id="login"><h2>Log in</h2><p class="note">DEMO ENVIRONMENT — Use the provided demonstration accounts.</p><input name="email" type="email" placeholder="Email" required><input name="pw" type="password" placeholder="Password" required><p><label><input type="checkbox" id="show"> Show password</label> <label><input type="checkbox" name="keep"> Remember me</label></p><button class="pri">Log in</button><p class="bad" id="err"></p><small>admin@initwatch.demo / Admin123!<br>coordinator@initwatch.demo / Coord123!<br>staff@initwatch.demo / Staff123!</small></form></div>`;return}
  if(!allowed(view))view='dashboard';
  sessionStorage.iwView=view;
  const opts=t=>t.split(',').map(x=>x.trim()).filter(Boolean);
  MOD.heat.fields.find(f=>f[0]==='location')[2]=opts(db.settings.locations);MOD.water.fields.find(f=>f[0]==='source')[2]=opts(db.settings.sources);
  const title=NAV.flatMap(n=>Object.entries(n[1])).find(e=>e[0]===view)[1],unread=db.notes.filter(n=>!n.read).length;
  const pages={dashboard,fourh:fourHView,notes:notesView,reports,settings};
  $('#root').innerHTML=`<div class="shell ${localStorage.iwMini?'mini':''}"><nav><div class="brand"><img src="assets/logo.svg" width="34" alt=""><b>InitWatch</b><button id="mini" aria-label="Collapse sidebar">‹</button><button class="menu">Menu</button></div><div class="links">${NAV.map(([g,items])=>{const l=Object.entries(items).filter(e=>allowed(e[0]));return l.length?`<h6>${g}</h6>`+l.map(([k,n])=>`<a href="#" title="${n}" data-go="${k}" class="${k===view?'on':''}">${icon(k)}<span>${n}</span></a>`).join(''):''}).join('')}<div class="me"><span>${esc(user.name)}<br><small>${user.role}</small></span><button id="out">Log out</button></div></div></nav><div class="page"><header><div><small>InitWatch / ${title}</small><h1>${title}</h1></div><div class="tools"><span>${esc(db.settings.school)}</span><details><summary aria-label="Notifications">${icon('notes')}<b class="count">${unread}</b></summary><div class="box drop">${db.notes.slice(0,4).map(n=>`<p>${esc(n.text)}</p>`).join('')||'No notifications.'}<button data-go="notes">View all</button></div></details><details><summary><span class="avatar">${esc(user.name[0])}</span></summary><div class="box drop">${esc(user.name)}<br>${esc(user.email)}<br>${user.role}</div></details></div></header><main>${(pages[view]||(()=>moduleView(view)))()}<footer>InitWatch is a school preparedness and monitoring prototype. Its records are for organizational and informational purposes only. It does not replace official PAGASA advisories, DepEd policies, professional medical guidance, or decisions made by authorized school officials. Data is stored in this browser's LocalStorage for demonstration; do not store confidential information.</footer></main></div></div>`;
}
function dialog(html){const d=$('#dlg');d.innerHTML=html+'<button type="button" id="cancel">Close</button>';d.showModal();d.querySelector('#cancel').onclick=()=>d.close();return d}
function edit(id){
  const k=view,old=db[k].find(r=>r.id===id);if(!can(id?'edit':'add',k,old))return toast('Your role cannot do that');
  const limited=user.role==='Staff'&&k==='checklist';
  const d=dialog(`<form><h2>${id?'Edit':'Add'} record</h2>${MOD[k].fields.map(([key,l,t,opt])=>{const v=old?.[key]??(t==='date'?day():t==='time'?now():''),off=limited&&!['status','remarks'].includes(key)?'disabled':'';return `<label>${l}${Array.isArray(t)?`<select name="${key}" ${off}>${[...new Set([...t,...(v?[v]:[])])].map(o=>`<option ${o===v?'selected':''}>${esc(o)}</option>`).join('')}</select>`:`<input name="${key}" type="${t}" ${t==='number'?'step="any"':''} ${opt?'':'required'} ${off} value="${esc(key==='hi'&&!old?.manual?'':v)}">`}</label>`}).join('')}<p class="bad" id="ferr"></p><button class="pri">Save record</button></form>`);
  d.querySelector('form').onsubmit=e=>{
    e.preventDefault();const r={...old,...Object.fromEntries(new FormData(e.target))};
    let bad=check(k,r);
    if(k==='users'){const rest=db.users.filter(u=>u.id!==id);if(rest.some(u=>u.email.toLowerCase()===r.email.toLowerCase()))bad='That email is already used.';if(![...rest,r].some(u=>u.role==='Administrator'&&u.active==='Yes'))bad='Keep at least one active Administrator.'}
    if(bad){d.querySelector('#ferr').textContent=bad;return}
    if(k==='heat'&&r.hi===''&&heatIndex(+r.temp,+r.rh)>58)bad='These values are beyond the range of the calculation. Enter a heat index from an official source.';
    if(bad){d.querySelector('#ferr').textContent=bad;return}
    if(k==='heat'){r.manual=r.hi!=='';r.hi=r.manual?+r.hi:heatIndex(+r.temp,+r.rh)}
    const prev=k==='water'&&tanks().find(t=>t.tank===r.tank);
    r.id=id||uid();r.updated=day();if(!old)r.by=user.name;
    if(k==='checklist'&&old?.status!==r.status)r.history=[...(old?.history||[]),`${day()} ${now()}: ${r.status} by ${user.name}`];
    db[k]=old?db[k].map(x=>x.id===id?r:x):[...db[k],r];
    events(k,r,old,prev?level(pct(prev)):null);syncOverdue();d.close();render();toast('Record saved');
  };
}
function download(name,text,label){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text]));a.download=name;a.click();URL.revokeObjectURL(a.href);log('Exported','Data',label||name);save()}
function goodRecords(d){
  return ['heat','water','checklist','plans'].every(k=>d[k].every(r=>typeof r.id==='string'&&MOD[k].fields.every(([key,,type,opt])=>{const val=r[key];if(!opt&&(val===undefined||val===''))return false;if(type==='date')return /^\d{4}-\d\d-\d\d$/.test(val);if(type==='number')return val===undefined||val===''||Number.isFinite(+val);return true})&&!check(k,r)))&&['notes','log'].every(k=>(d[k]||[]).every(r=>r&&typeof r==='object'));
}
addEventListener('storage',e=>{if(e.key===KEY)location.reload()});
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');if(!b)return;const s=b.dataset,admin=user?.role==='Administrator';
  if(s.go){e.preventDefault();view=s.go;q=from=to='';filt={};sort='new';render()}
  else if('edit' in s)edit(s.edit);
  else if(s.view){const r=db[view].find(x=>x.id===s.view);dialog(`<h2>Record details</h2>${MOD[view].fields.filter(f=>f[0]!=='password').map(f=>`<p><b>${f[1]}:</b> ${esc(r[f[0]])}</p>`).join('')}<p><b>Updated:</b> ${esc(r.updated)}</p>${(r.history||[]).map(h=>`<p>${esc(h)}</p>`).join('')}`)}
  else if(s.del&&can('del',view)&&view!=='users'&&confirm('Delete this record?')){const r=db[view].find(x=>x.id===s.del);db[view]=db[view].filter(x=>x!==r);log('Deleted',MOD[view].name,r.title||r.location||r.tank);save();render();toast('Record deleted')}
  else if(s.csv){const keys=MOD[s.csv].fields.map(f=>f[0]).concat(s.csv==='log'?[]:['by']),cell=v=>`"${String(v??'').replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')}"`;download(s.csv+'.csv',[keys,...rows(s.csv).map(r=>keys.map(k=>r[k]))].map(l=>l.map(cell).join()).join('\n'))}
  else if(s.read){db.notes.find(n=>n.id===s.read).read=true;save();render()}
  else if(b.id==='readall'){db.notes.forEach(n=>n.read=true);save();render()}
  else if(b.id==='clear'&&confirm('Clear all notifications?')){db.notes=[];save();render()}
  else if(b.id==='mini'){localStorage.iwMini=localStorage.iwMini?'':'1';render()}
  else if(b.className==='menu')b.closest('nav').classList.toggle('open');
  else if(b.id==='out'){log('Logout','Account',user.email);save();sessionStorage.removeItem('iw');sessionStorage.removeItem('iwView');view='dashboard';localStorage.removeItem('iwUser');render()}
  else if(b.id==='print')print();
  else if(b.id==='backup'&&admin)download('initwatch-backup.json',JSON.stringify(db,null,2),'JSON backup');
  else if(b.id==='reset'&&admin&&confirm('Replace all records and users with demo data?')){db=migrate(demo());log('Restored','Data','Demo data');save();render();toast('Demo data restored')}
});
document.addEventListener('change',async e=>{
  const t=e.target;
  if(t.id==='show')$('[name=pw]').type=t.checked?'text':'password';
  if(t.id==='q'){q=t.value;render()}
  if(t.id==='from'){from=t.value;render()}
  if(t.id==='to'){to=t.value;render()}
  if(t.id==='sort'){sort=t.value;render()}
  if(t.id==='report'){report=t.value;filt={};q='';render()}
  if(t.dataset.f){filt[t.dataset.f]=t.value;render()}
  if(t.id==='logo'&&user.role==='Administrator'&&t.files[0]){const f=t.files[0];if(!/^image\/(png|jpeg)$/.test(f.type)||f.size>200000)return toast('Use a PNG or JPEG under 200 KB');const rd=new FileReader();rd.onload=()=>{db.settings.logo=rd.result;log('Changed','Settings','School logo');save();render()};rd.readAsDataURL(f)}
  if(t.id==='imp'&&user.role==='Administrator'&&t.files[0]){try{const d=JSON.parse(await t.files[0].text());if(!valid(d)||!goodRecords(d)||['users','notes','log','seen'].some(k=>d[k]&&!Array.isArray(d[k])))throw 0;if(d.users&&!d.users.some(u=>u?.role==='Administrator'&&u.active==='Yes'&&u.email&&u.name))throw 0;if(confirm('Replace current records with this backup?')){db=migrate(d);log('Imported','Data','JSON backup');save();render();toast('Backup restored')}}catch{toast('Import failed: not a valid InitWatch backup')}}
});
document.addEventListener('submit',e=>{
  const f=e.target,v=Object.fromEntries(new FormData(f));
  if(f.id==='login'){e.preventDefault();const u=db.users.find(u=>u.email.toLowerCase()===v.email.trim().toLowerCase()&&u.password===v.pw&&u.active==='Yes');if(!u){$('#err').textContent='Email or password is incorrect, or the account is inactive.';return}(v.keep?localStorage:sessionStorage)[v.keep?'iwUser':'iw']=JSON.stringify(u.id);user=u;log('Login','Account',u.email);syncOverdue();view='dashboard';render()}
  if(f.id==='set'){e.preventDefault();if(user.role!=='Administrator')return;if(+v.critical>=+v.low)return toast('Critical must be lower than Needs Attention');if(!v.locations.replace(/[, ]/g,''))return toast('Add at least one location');delete v.file;db.settings={...db.settings,...v};log('Changed','Settings','School profile and settings');save();render();toast('Settings saved')}
});
