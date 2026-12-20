const {test}=require('node:test'),assert=require('node:assert/strict'),F=require('../tools/follow-up-planner/model.js');
const good=()=>({...F.fromRegistry(['A','','','','','','','','','Appropriate follow-up','Email','No','Review agreed next step','2026-12-20']),permission:'confirmed',channel:'Email'});
test('unknown permission and suppression block drafts',()=>{const r=good();r.permission='unknown';assert.equal(F.assess(r,[r],'2026-12-20').eligible,false);r.suppression='Yes';assert.equal(F.assess(r,[r],'2026-12-20').group,'Suppressed');});
test('suppressed duplicates override permission and dates',()=>{const a=good(),b=good();b.suppression='Yes';assert.equal(F.assess(a,[a,b],'2026-12-20').group,'Suppressed');assert.match(F.exportRegistry([a,b]),/"Yes"/);});
test('quoted CSV BOM CRLF and malformed input',()=>{const x=F.parse('\ufeffa,b\r\n"hello, world","a""b"\r\n');assert.deepEqual(x.rows,[['hello, world','a"b']]);assert.throws(()=>F.parse('a,b\n"bad'));});
test('CSV export protects spreadsheet formulas',()=>assert.match(F.csv([['=SUM(1,1)',' +1','@x','-1']]),/"'=SUM/));
test('dates and frequency are handled by calendar date',()=>{const r=good();r.lastContact='2026-12-19';r.frequency='3';assert.equal(F.assess(r,[r],'2026-12-20').eligible,false);assert.equal(F.validDate('2026-02-30'),false);});
test('unknown imported stages remain unmapped',()=>{const r=good();r.stage='';r.originalStatus='Not a known state';assert.equal(F.assess(r,[r],'2026-12-20').eligible,false);assert.match(F.exportRegistry([r]),/Not a known state/);});
