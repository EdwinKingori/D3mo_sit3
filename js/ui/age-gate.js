/* Age gate */
const gate=$('#gate');
const ss={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
const lockOut=()=>{$('#gatein').innerHTML='<div class="logo"><span class="d">DEMO</span><span class="n">Winery and Bottling</span></div><h1>Sorry, you cannot enter</h1><p>You must be 18 or over to visit this site. We look forward to welcoming you when you are of legal drinking age.</p>'};
const showGate=()=>{gate.hidden=false;document.body.classList.add('locked')};
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
{const dd=$('#dob-d'),mm=$('#dob-m'),yy=$('#dob-y'),ny=new Date().getFullYear();
 dd.innerHTML='<option value="">Day</option>'+Array.from({length:31},(_,i)=>`<option>${i+1}</option>`).join('');
 mm.innerHTML='<option value="">Month</option>'+MONTHS.map((m,i)=>`<option value="${i+1}">${m}</option>`).join('');
 yy.innerHTML='<option value="">Year</option>'+Array.from({length:101},(_,i)=>`<option>${ny-i}</option>`).join('');}
if(ss.get('dwb-age')==='no'){showGate();lockOut()}
else if(ls.get('dwb-age')!=='yes')showGate();
$('#agef').addEventListener('submit',e=>{
 e.preventDefault();
 const d=+$('#dob-d').value,m=+$('#dob-m').value,y=+$('#dob-y').value,err=$('#age-err');
 if(!d||!m||!y){err.textContent='Please choose your day, month and year of birth.';return}
 const born=new Date(y,m-1,d);
 if(born.getMonth()!==m-1||born.getDate()!==d){err.textContent='That date does not exist. Please check the day and month.';return}
 const now=new Date();
 if(born>now){err.textContent='Please enter a date in the past.';return}
 let age=now.getFullYear()-y;if(now.getMonth()<m-1||(now.getMonth()===m-1&&now.getDate()<d))age--;
 if(age<18){ss.set('dwb-age','no');lockOut();return}
 ls.set('dwb-age','yes');gate.hidden=true;document.body.classList.remove('locked');
 if($('#hs'))hsGo(-1);
});
