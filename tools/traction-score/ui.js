'use strict';
const fields=[...document.querySelectorAll('[data-stage]')],$=id=>document.getElementById(id);
function update(){
 const ratings=fields.map(f=>f.value===''?null:Number(f.value)),count=ratings.filter(x=>x!==null).length,r=assess(ratings);
 $('progress').value=count;$('progress-text').textContent=count+' of 8 stages assessed';$('score').textContent=r?r.score+'/100':'— / 100';
 $('results').hidden=!r;$('copy').disabled=!r;$('print').disabled=!r;$('manual').hidden=true;$('copy-status').textContent='';$('summary').value=summary(ratings);$('recommendations').replaceChildren();$('breakdown').replaceChildren();if(!r)return;
 for(const [i,s] of stages.entries()){const li=document.createElement('li');li.textContent=s[1]+': '+ratings[i]+'/5';$('breakdown').append(li);}
 $('next').textContent=r.weakest.length?'Start here: '+r.weakest[0][1]:'Maintain and independently review your process.';$('tie-note').hidden=r.weakest.length<2;
 for(const s of r.weakest){const li=document.createElement('li'),a=document.createElement('a');a.href=s[3];a.textContent=s[1]+': '+s[2];li.append(a);$('recommendations').append(li);}
}
fields.forEach(f=>f.addEventListener('change',update));$('reset').addEventListener('click',()=>{fields.forEach(f=>f.value='');update();fields[0].focus();});$('print').addEventListener('click',()=>window.print());$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('summary').value);$('copy-status').textContent='Copied.';}catch{$('manual').hidden=false;$('summary').focus();$('summary').select();$('copy-status').textContent='Select and copy the highlighted summary.';}});update();
