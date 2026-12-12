/* Field: [key, label, type or option list, optional?] */
const CATS=DOMAINS;
const MOD={
 heat:{name:'Heat monitoring',fields:[['date','Date','date'],['time','Time','time'],['temp','Temperature °C','number'],['rh','Humidity %','number'],['hi','Heat index °C (blank = calculate)','number',1],['location','Location',['Classroom','Covered court','School grounds','Other']],['remarks','Remarks','text',1]]},
 water:{name:'Water readiness',fields:[['date','Date','date'],['time','Time','time'],['source','Source',['Water tank','Main water supply','Rainwater storage','Other']],['tank','Tank or location','text'],['capacity','Capacity (L)','number'],['available','Available (L)','number'],['daily','Daily use (L)','number',1],['remarks','Remarks','text',1]]},
 checklist:{name:'Readiness checklist',fields:[['title','Task','text'],['description','Description','text',1],['category','Category',CATS],['assigned','Assigned to','text'],['due','Due date','date'],['status','Status',['Not Started','In Progress','Completed','Needs Attention']],['remarks','Remarks','text',1]]},
 plans:{name:'Action plans',fields:[['title','Title','text'],['description','Description','text'],['category','Category',CATS],['assigned','Personnel','text'],['start','Start','date'],['due','Target date','date'],['priority','Priority',['Low','Medium','High','Urgent']],['status','Status',['Planned','Ongoing','Completed','Cancelled']],['remarks','Remarks','text',1]]},
 users:{name:'User management',fields:[['name','Name','text'],['email','Email','email'],['password','Demo password','text'],['role','Role',ROLES],['active','Active',['Yes','No']]]},
 log:{name:'Activity history',fields:[['date','Date','date'],['time','Time','time'],['user','User','text'],['action','Action','text'],['module','Module','text'],['description','Description','text']]}
};
/* PAGASA-style bands: confirm against the official source before real use. */
const band=x=>{const h=Math.round(x);return h>=52?'Extreme Danger':h>=42?'Danger':h>=33?'Extreme Caution':h>=27?'Caution':'Lower risk'};
const fourH=h=>{const n=Math.round(h);return n>=42?'HINTO':n>=33?'HINGA':n>=27?'HINAY':'HAYO'};
function check(k,r){
  if(k==='heat'){
    if(r.temp<10||r.temp>55)return 'Temperature must be 10 to 55 °C.';
    if(r.rh<0||r.rh>100)return 'Humidity must be 0 to 100%.';
    if(r.hi!==''&&(r.hi<0||r.hi>90))return 'Heat index must be 0 to 90 °C.';
  }
  if(k==='water'){
    if(r.capacity<=0)return 'Capacity must be above zero.';
    if(r.available<0||+r.available>+r.capacity)return 'Available water must be between 0 and capacity.';
    if(r.daily!==''&&r.daily<0)return 'Daily use cannot be negative.';
  }
  if(k==='plans'&&r.due<r.start)return 'Target date is before the start date.';
}
