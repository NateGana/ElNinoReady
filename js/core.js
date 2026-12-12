const KEY='initwatch.v1';
const day=(n=0)=>{const d=new Date(Date.now()+n*864e5);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
/* NOAA/NWS heat index (Steadman check, then Rothfusz regression with adjustments). Input °C and %RH. */
function heatIndex(c,r){
  const t=c*9/5+32;let h=.5*(t+61+(t-68)*1.2+r*.094);
  if((h+t)/2>=80){
    h=-42.379+2.04901523*t+10.14333127*r-.22475541*t*r-.00683783*t*t-.05481717*r*r+.00122874*t*t*r+.00085282*t*r*r-.00000199*t*t*r*r;
    if(r<13&&t>=80&&t<=112)h-=(13-r)/4*Math.sqrt((17-Math.abs(t-95))/17);
    if(r>85&&t>=80&&t<=87)h+=(r-85)/10*(87-t)/5;
  }
  return Math.round((h-32)*50/9)/10;
}
function demo(){
  const heat=[[31,62],[32,66],[33,64],[34,68],[33,70],[35,65],[34,63]].map(([t,h],i)=>({id:uid(),date:day(i-6),time:'13:00',temp:t,rh:h,hi:heatIndex(t,h),location:i%2?'Covered court':'Classroom',remarks:'Demo reading',by:'Demo'}));
  const water=[8200,7600,6900,6100,5200,4300,3600].map((v,i)=>({id:uid(),date:day(i-6),time:'08:00',source:'Water tank',tank:'Tank A (demo)',capacity:10000,available:v,daily:800,remarks:'Demo record',by:'Demo'}));
  const task=(title,category,status,due)=>({id:uid(),title,category,assigned:'Coordinator',due:day(due),status:status,remarks:'',updated:day()});
  return {heat,water,
    checklist:[task('Inspect drinking water stations','Water','Completed',-2),task('Check tanks for leaks','Water','In Progress',-1),task('Check classroom ventilation','Facilities','Completed',1),task('Identify shaded rest areas','Facilities','Not Started',5),task('Brief staff on heat reporting','People','In Progress',3),task('Update emergency contacts','Coordination','Needs Attention',2),{...task('Check fire extinguishers','Fire and electrical','Not Started',4),assigned:'Staff'},{...task('Review feeding supply storage','Food and resources','In Progress',6),assigned:'Staff'},task('Prepare printed learning packets','Learning continuity','Not Started',8)],
    plans:[{id:uid(),title:'Water conservation drive',description:'Demo activity',category:'Water',assigned:'Staff',start:day(-3),due:day(7),priority:'High',status:'Ongoing',remarks:''}],
    settings:{school:'Cabuyao Integrated School — DEMO',address:'Cabuyao City, Laguna (fictional)',low:50,critical:25}};
}
const valid=d=>d&&['heat','water','checklist','plans'].every(k=>Array.isArray(d[k])&&d[k].every(x=>x&&typeof x==='object'))&&d.settings&&typeof d.settings==='object';
let db;try{db=JSON.parse(localStorage.getItem(KEY))}catch{}
const ROLES=['Administrator','Coordinator','Staff'];
/* Adds what the upgrade needs without overwriting saved records. */
function migrate(d){
  d.users||=[['Administrator','admin','Admin123!',0],['Coordinator','coordinator','Coord123!',1],['School Staff','staff','Staff123!',2]].map(([name,e,password,r])=>({id:e,name,email:e+'@initwatch.demo',password,role:ROLES[r],active:'Yes'}));
  d.notes||=[];d.log||=[];d.seen||=[];
  d.settings={sources:'Water tank, Main water supply, Rainwater storage, Other',notify:'Yes',stale:2,logo:'',city:'Cabuyao City, Laguna',contact:'Not set (demo)',head:'',description:'Fictional demonstration school.',locations:'Classroom, Covered court, School grounds, Other',...d.settings};
  const map={Water:DOMAINS[1],Facilities:DOMAINS[0],People:DOMAINS[4],Coordination:DOMAINS[4]};
  d.checklist.forEach(t=>t.category=map[t.category]||t.category);d.plans.forEach(t=>t.category=map[t.category]||t.category);
  return d;
}
const DOMAINS=['Heat and classrooms','Water and WASH','Fire and electrical','Food and resources','Learning continuity'];
if(!valid(db)){const raw=localStorage.getItem(KEY);if(raw)localStorage.setItem(KEY+'.broken',raw);db=demo()}
db=migrate(db);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch{alert('Could not save: browser storage is unavailable or full.')}};
/* DEMO ONLY: client-side accounts and roles are not secure. */
