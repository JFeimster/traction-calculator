'use strict';
const limits={goal:[0,10000,true],rate:[0,100,false],hours:[0,168,false],reserved:[0,168,false],minutes:[0.01,480,false],days:[1,7,true]};
function allocate(n,days){return Array.from({length:days},(_,i)=>Math.floor(n/days)+(i<n%days?1:0));}
function plan(input){
 const errors=[],v={};for(const [k,[min,max,integer]] of Object.entries(limits)){const raw=input[k];const num=typeof raw==='number'||typeof raw==='string'&&raw.trim()!==''?Number(raw):NaN;if(!Number.isFinite(num)||num<min||num>max||(integer&&!Number.isInteger(num)))errors.push(k+': enter '+(integer?'a whole number':'a number')+' from '+min+' to '+max+'.');v[k]=num;}
 if(errors.length)return {errors};if(v.reserved>v.hours)return {errors:['Reserved relationship hours cannot exceed total weekly hours.']};
 const available=v.hours-v.reserved;
 const capacity=Math.floor(available*60/v.minutes+1e-9);
 const required=v.goal===0?0:v.rate===0?null:Math.ceil(v.goal*100/v.rate-1e-9);
 if(required!==null&&!Number.isSafeInteger(required))return {errors:['The implied prospect target is too large. Use a practical conversion assumption.']};
 const scheduled=required===null?0:Math.min(required,capacity),shortfall=required===null?null:Math.max(0,required-capacity),requiredHours=required===null?null:required*v.minutes/60,requiredDaily=required===null?null:allocate(required,v.days),scheduledDaily=allocate(scheduled,v.days);
 const status=required===null?'Infeasible: a positive goal cannot be reached under a zero-rate assumption.':shortfall>0?'Capacity shortfall: '+shortfall+' unique prospects. Reduce the goal, adjust available time or use a measured process improvement.':'Preparation fits the entered budget; confirm reserved time covers actual relationship work.';
 const fmt=n=>Number(n.toFixed(2)).toLocaleString('en-US');
 const brief=['TRACTION Activity Plan — v1','Illustrative workload assumptions, not forecasts or conversion benchmarks.','Weekly conversation target: '+v.goal,'Assumed prospect-to-conversation rate: '+v.rate+'%','Weekly hours: '+v.hours,'Reserved conversation, follow-up and review hours: '+v.reserved,'Preparation hours available: '+fmt(available),'Minutes per prospect: '+v.minutes,'Working days: '+v.days,'Required unique prospects: '+(required===null?'N/A':required),'Preparation capacity: '+capacity,'Required preparation hours: '+(requiredHours===null?'N/A':fmt(requiredHours)),'Shortfall: '+(shortfall===null?'N/A':shortfall),status,'Daily allocation (required / capacity-limited):',...scheduledDaily.map((n,i)=>'Day '+(i+1)+': '+(requiredDaily===null?'N/A':requiredDaily[i])+' / '+n),'Daily checklist: respond to existing conversations; verify and organize unique candidates; review truthful introductions; respect preferences and suppression; record actual activity and next actions.','Weekly review: compare consistent cohorts and denominators, record actual outcomes separately, choose one controlled experiment.'].join('\n');
 return {errors:[],required,capacity,shortfall,requiredHours,available,scheduled,requiredDaily,scheduledDaily,status,brief};
}
if(typeof module!=='undefined')module.exports={plan,allocate};
