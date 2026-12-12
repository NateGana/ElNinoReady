const now=()=>new Date().toTimeString().slice(0,5);
function log(action,module,description){db.log.push({id:uid(),date:day(),time:now(),user:user?.name||'System',action,module,description})}
/* key makes a notification one-time, even after it is cleared */
function notify(type,text,key){if(db.settings.notify==='No')return;if(key){if(db.seen.includes(key))return;db.seen.push(key)}db.notes.unshift({id:uid(),date:day(),time:now(),type,text,read:false})}
function syncOverdue(){[...db.checklist,...db.plans].filter(overdue).forEach(x=>notify('Overdue',`Overdue: ${x.title} (due ${x.due})`,'o'+x.id+x.due));save()}
function can(a,k,r){
  if(!user||k==='log')return false;
  if(user.role==='Administrator')return true;
  if(k==='users')return false;
  if(user.role==='Coordinator')return true;
  return (a==='add'&&(k==='heat'||k==='water'))||(a==='edit'&&k==='checklist'&&!!r&&[user.name,'Staff'].includes(r.assigned));
}
function events(k,r,old,prevLevel){
  const name=MOD[k].name;log(old?'Updated':'Created',name,r.title||r.location||r.tank||r.name);
  if(k==='heat'&&r.hi>=33)notify('Heat',`Heat index ${r.hi} °C at ${r.location} (${band(r.hi)}).`);
  if(k==='water'){const l=level(pct(r));if(l!=='Adequate'&&l!==prevLevel)notify('Water',`${r.tank} is at ${pct(r)}% (${l}).`)}
  if(k==='plans'&&(!old||old.assigned!==r.assigned))notify('Plan',`${r.title} assigned to ${r.assigned}.`);
  if(r.status==='Completed'&&old?.status!=='Completed')notify('Completed',`Completed: ${r.title}`);
  else if(old&&k!=='users')notify('Update',`${name} record updated by ${user.name}.`);
}
/* Text follows the project brief's summary of DepEd Memorandum No. 064, s. 2026. Check it against the memorandum. */
const FOURH=[
 ['HAYO','Manageable conditions','Below 27 °C','#16a34a','Face-to-face classes may continue with heat-adapted measures.','Regular hydration, safe drinking water, ventilation, outdoor activities in cooler periods.'],
 ['HINAY','Caution','27–32 °C','#eab308','Modified schedules may be considered.','Reduced face-to-face hours, hybrid or home-based learning may be appropriate.'],
 ['HINGA','Extreme caution','33–41 °C','#f97316','Face-to-face arrangements and academic demands are adjusted to put learner well-being first.','Light learning tasks, learning packets, check-ins and other well-being measures.'],
 ['HINTO','Danger and extreme danger','42 °C and above','#DC2626','Academic activities are suspended under the applicable conditions.','Safety, essential needs, communication with families and appropriate referrals.']];
const fourHView=()=>`<p class="note">4H Scenario information is provided for reference only. Actual learning-continuity arrangements and class suspension decisions must be determined by authorized school officials in accordance with current DepEd guidance and actual local conditions.</p><div class="cards">${FOURH.map(f=>`<div class="box" style="border-top:6px solid ${f[3]}"><div class="big">${f[0]}</div><b>${f[1]}</b><p>${f[2]}</p><p><b>Learning arrangement:</b> ${f[4]}</p><p><b>Measures:</b> ${f[5]}</p><p><b>School preparation (InitWatch suggestion):</b> ${{HAYO:'Check drinking water and ventilation.',HINAY:'Review adjusted schedules and shaded areas.',HINGA:'Have learning packets and a check-in list ready.',HINTO:'Confirm family contacts and referral steps.'}[f[0]]}</p><small>Reference: DepEd Memorandum No. 064, s. 2026</small></div>`).join('')}</div><p>PAGASA effect categories (Caution to Extreme Danger) are a separate labeling system. HINTO covers both Danger and Extreme Danger. Decimal readings are rounded to whole degrees. Source: DepEd Memorandum No. 064, s. 2026, as summarized in the project brief; confirm the wording against the memorandum.</p>`;
