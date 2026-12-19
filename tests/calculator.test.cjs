// Run: node --test tests/calculator.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const start=html.indexOf('function clamp('),end=html.indexOf('const fields=',start);
const calculate=vm.runInNewContext(html.slice(start,end)+'\ncalculate');
function exercise(calculate, assert){
  const defaults={prospects:100,conversationRate:10,applicationRate:25,fundingRate:30,commission:1000,cost:30,manualHours:15,assistedHours:5};
  const check=(name,patch,expect)=>{const r=calculate({...defaults,...patch});for(const [key,val] of Object.entries(expect))assert(r[key]===val,name+': '+key+' expected '+val+' got '+r[key]);};
  check('default',{}, {prospects:100,conversations:10,applications:2.5,funded:.75,gross:750,net:720,hours:10,costPerDeal:40,breakEven:1});
  check('zero prospects',{prospects:0},{conversations:0,applications:0,funded:0,gross:0,net:-30,costPerDeal:null});
  check('zero conversation',{conversationRate:0},{funded:0,costPerDeal:null});
  check('zero application',{applicationRate:0},{funded:0,costPerDeal:null});
  check('zero funding',{fundingRate:0},{funded:0,costPerDeal:null});
  check('zero commission',{commission:0},{gross:0,net:-30,breakEven:null});
  check('zero cost',{cost:0},{net:750,costPerDeal:0,breakEven:0});
  check('break even',{cost:2001},{breakEven:3});
  check('negative hours saved',{assistedHours:25},{hours:-10});
  check('clamping',{prospects:-100,conversationRate:200,cost:-1,manualHours:-1},{prospects:0,gross:0,net:0,hours:-5});
  check('fractional prospects',{prospects:10.9},{prospects:10});
  check('invalid number',{prospects:'bad',commission:Infinity},{prospects:0,gross:0});
  check('max bounds',{prospects:1e10,conversationRate:1000,applicationRate:1000,fundingRate:1000,commission:1e10},{prospects:1e9,funded:1e9,gross:1e18});
  check('empty inputs',{prospects:'',cost:''},{prospects:0,net:0,breakEven:0});
  return 14;
}
test('14 calculation and edge-case scenarios',()=>assert.equal(exercise(calculate,(ok,msg)=>assert.ok(ok,msg)),14));
test('interface controls, labels, validation and metadata',()=>{
  for(const id of ['prospects','conversationRate','applicationRate','fundingRate','commission','cost','manualHours','assistedHours']) {
    assert.match(html,new RegExp('<label>[^<]+<input id="'+id+'"[^>]+required aria-describedby="inputHelp '+id+'Error"'));
    assert.ok(html.includes('id="'+id+'Error"'));
  }
  for(const id of ['copyResults','printResults','copyStatus','resultStatus','copyText']) assert.ok(html.includes('id="'+id+'"'));
  assert.ok(html.includes('navigator.clipboard.writeText'));
  assert.ok(html.includes('window.print()'));
  assert.ok(html.includes('@media(max-width:650px)'));
  assert.ok(html.includes('application/ld+json'));
  assert.ok(html.includes('https://tally.so/r/mOe658'));
  assert.ok(html.includes('7327196925177327617'));
});

test('production URL, social metadata, sitemap and metric labels',()=>{
  const root='https://traction-calculator.vercel.app/';
  for(const part of ['rel="canonical" href="'+root+'"','property="og:url" content="'+root+'"','property="og:image" content="'+root+'assets/social-preview.png"','name="twitter:image" content="'+root+'assets/social-preview.png"','name="twitter:card" content="summary_large_image"'])assert.ok(html.includes(part));
  for(const id of ['gross','net','hours','costPerDeal','breakEven'])assert.ok(html.includes('id="'+id+'" aria-labelledby="'+id+'Label"'));
  assert.ok(fs.readFileSync(path.join(__dirname,'../sitemap.xml'),'utf8').includes('<loc>'+root+'</loc>'));
  assert.ok(fs.readFileSync(path.join(__dirname,'../robots.txt'),'utf8').includes('Sitemap: '+root+'sitemap.xml'));
});
