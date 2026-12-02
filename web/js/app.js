/* Shared storage, calculations and page shell. Everything stays in this browser. */
(() => {
  const KEY='spendwise-academic-v1', PROFILE='spendwise-profile-v1', CLEARED='spendwise-user-cleared-v1', CATEGORIES=['Food','Travel','Education','Shopping','Entertainment','Bills','Health','Other'];let memoryData=null,memoryProfile=null;
  const pad=n=>String(n).padStart(2,'0'), today=new Date(), currentMonth=`${today.getFullYear()}-${pad(today.getMonth()+1)}`;
  const dateAt=(offset)=>{const d=new Date(today.getFullYear(),today.getMonth(),Math.max(1,today.getDate()-offset));return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
  const samples=()=>({version:1, income:18000, expenses:[
    {id:crypto.randomUUID(),title:'College lunch',amount:120,category:'Food',date:dateAt(0),note:'Campus canteen'},
    {id:crypto.randomUUID(),title:'Bus fare',amount:40,category:'Travel',date:dateAt(1),note:'Daily commute'},
    {id:crypto.randomUUID(),title:'Programming book',amount:450,category:'Education',date:dateAt(3),note:'Web development reference'},
    {id:crypto.randomUUID(),title:'Movie ticket',amount:250,category:'Entertainment',date:dateAt(5),note:''},
    {id:crypto.randomUUID(),title:'Notebook and stationery',amount:180,category:'Education',date:dateAt(7),note:''},
    {id:crypto.randomUUID(),title:'Mobile recharge',amount:299,category:'Bills',date:dateAt(9),note:'Monthly plan'}],
    budgets:{month:12000,categories:{Food:2500,Travel:1800,Education:2500,Shopping:1200,Entertainment:1000,Bills:1500,Health:700,Other:800}},
    goals:[{id:crypto.randomUUID(),name:'New headphones',target:4500,current:1750,date:''},{id:crypto.randomUUID(),name:'Semester books',target:3000,current:1200,date:''}], selectedMonth:currentMonth});
  const validMonth=value=>typeof value==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(value);
  const validDate=value=>{
    if(typeof value!=='string'||!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(value))return false;
    const [year,month,day]=value.split('-').map(Number),date=new Date(year,month-1,day);
    return date.getFullYear()===year&&date.getMonth()===month-1&&date.getDate()===day;
  };
  const validData=d=>{
    if(!d||typeof d!=='object'||!Array.isArray(d.expenses)||!Array.isArray(d.goals)||!d.budgets||typeof d.budgets.categories!=='object'||!Number.isFinite(Number(d.income))||Number(d.income)<0||!Number.isFinite(Number(d.budgets.month))||Number(d.budgets.month)<0)return false;
    if(d.selectedMonth!=null&&!validMonth(d.selectedMonth))return false;
    if(!CATEGORIES.every(c=>Number.isFinite(Number(d.budgets.categories[c]))&&Number(d.budgets.categories[c])>=0))return false;
    if(!d.expenses.every(e=>e&&typeof e==='object'&&String(e.title||'').trim()&&Number.isFinite(Number(e.amount))&&Number(e.amount)>0&&CATEGORIES.includes(e.category)&&validDate(e.date)))return false;
    return d.goals.every(g=>g&&typeof g==='object'&&String(g.name||'').trim()&&Number.isFinite(Number(g.target))&&Number(g.target)>0&&Number.isFinite(Number(g.current))&&Number(g.current)>=0&&Number(g.current)<=Number(g.target)&&(!g.date||validDate(g.date)));
  };
  function getData(){try{const raw=localStorage.getItem(KEY);if(raw){const d=JSON.parse(raw);if(validData(d))return d;localStorage.removeItem(KEY)}if(localStorage.getItem(CLEARED)==='1')return {version:1,income:0,expenses:[],budgets:{month:0,categories:Object.fromEntries(CATEGORIES.map(c=>[c,0]))},goals:[],selectedMonth:currentMonth}}catch(e){console.warn('SpendWise storage was unavailable or unreadable; using browser memory for this visit.',e);try{localStorage.removeItem(KEY)}catch{}if(memoryData)return memoryData}
    const d=samples();saveData(d);return d}
  function saveData(d){memoryData=d;try{localStorage.removeItem(CLEARED);localStorage.setItem(KEY,JSON.stringify(d))}catch(e){console.warn('SpendWise could not persist data; changes will remain in memory for this visit.',e)}window.dispatchEvent(new CustomEvent('spendwise:change',{detail:d}));return d}
  function profile(){try{return {...{name:'Student',monthlyBudget:12000,theme:'dark'},...JSON.parse(localStorage.getItem(PROFILE)||'{}')}}catch{return memoryProfile||{name:'Student',monthlyBudget:12000,theme:'dark'}}}
  function saveProfile(p){memoryProfile=p;try{localStorage.setItem(PROFILE,JSON.stringify(p))}catch(e){console.warn('SpendWise could not persist profile preferences.',e)}document.body.classList.toggle('light',p.theme==='light')}
  const currency=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(n)||0);
  const monthLabel=m=>{const [y,mo]=m.split('-').map(Number);return new Date(y,mo-1,1).toLocaleDateString('en-IN',{month:'long',year:'numeric'})};
  const monthExpenses=(d,m)=>d.expenses.filter(e=>e.date?.slice(0,7)===m);
  const sum=es=>es.reduce((n,e)=>n+Number(e.amount||0),0);
  const categoryTotals=es=>CATEGORIES.reduce((o,c)=>(o[c]=sum(es.filter(e=>e.category===c)),o),{});
  const uid=()=>crypto.randomUUID();
  function toast(message,type='success'){let box=document.querySelector('.toast-region');if(!box){box=document.createElement('div');box.className='toast-region';box.setAttribute('aria-live','polite');box.setAttribute('aria-atomic','false');document.body.append(box)}const el=document.createElement('div');el.className=`toast ${type==='error'?'error':''}`;el.setAttribute('role','status');el.textContent=message;box.append(el);setTimeout(()=>el.remove(),3500)}
  function shell(){
    const path=location.pathname.split('/').pop()||'index.html', links=[['index.html','Dashboard'],['expenses.html','Expenses'],['budget.html','Budget Planner'],['savings.html','Savings Goals'],['analytics.html','Analytics'],['profile.html','Profile & Settings']];
    const header=document.createElement('header');header.className='topbar';header.innerHTML=`<div class="shell" style="display:flex;align-items:center;justify-content:space-between;position:relative"><a class="brand" href="index.html" aria-label="SpendWise overview"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 17.5 9 12l3.2 3.2L20 7" stroke="white" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5 7H20v4.5" stroke="white" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>SpendWise</a><nav class="nav" id="main-nav" aria-label="Main navigation">${links.map(([href,name])=>`<a href="${href}" ${path===href?'class="active" aria-current="page"':''}>${name}</a>`).join('')}</nav><div class="header-actions"><span class="notice-icon" role="img" aria-label="Decorative status mark, not a notification feature" title="Academic demo marker"><svg class="icon" viewBox="0 0 24 24" fill="none"><path d="M12 3v2m0 14v2M5.6 5.6 7 7m10 10 1.4 1.4M3 12h2m14 0h2M5.6 18.4 7 17m10-10 1.4-1.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span><button class="mobile-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="main-nav"><svg class="icon" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div></div>`;
    document.body.prepend(header);const footer=document.createElement('footer');footer.className='footer';footer.innerHTML='<div class="shell footer-inner"><span>SpendWise · Local academic demonstration</span><span>Demo data stays in this browser. Not a banking or financial service.</span></div>';document.body.append(footer);
    const top=document.createElement('button');top.className='back-top';top.type='button';top.setAttribute('aria-label','Back to top');top.textContent='↑';document.body.append(top);
    const toggle=document.querySelector('.mobile-toggle'),nav=document.querySelector('.nav');function close(){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation menu');nav.classList.remove('open')}toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');nav.classList.toggle('open',open)});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});window.addEventListener('scroll',()=>top.classList.toggle('show',window.scrollY>280));top.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
    document.body.classList.toggle('light',profile().theme==='light');
  }
  function init(){getData();shell();window.addEventListener('storage',e=>{if(e.key===KEY||e.key===PROFILE)location.reload()})}
  window.SpendWise={KEY,PROFILE,CLEARED,CATEGORIES,currentMonth,uid,getData,saveData,profile,saveProfile,currency,monthLabel,monthExpenses,sum,categoryTotals,toast,init,samples,validData};
  document.addEventListener('DOMContentLoaded',init);
})();
