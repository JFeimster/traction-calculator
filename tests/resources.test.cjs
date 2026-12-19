const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const binary = f => fs.readFileSync(path.join(root, f));
const downloads = 'resources/downloads/';
const course = 'https://www.distilledfunding.com/challenge-page/traction-seven-day-field-challenge';
const kitFiles = [
  'traction-framework.md', 'traction-prompt-pack.md', '7-day-traction-challenge.md',
  'prospect-registry-template.csv', 'traction-seven-day-field-workbook.pdf',
  'source-verification-log.csv', 'activity-followup-log.csv', 'weekly-scorecard.csv',
  'scorecard-guide.md', 'operating-workflow.md',
];
const newFiles = kitFiles.slice(4);
const newArt = ["field-challenge-cover.webp","field-workbook-cover.webp","field-kit-mockup.webp","resource-covers/01-eight-step-framework.webp","resource-covers/02-six-prompt-pack.webp","resource-covers/03-seven-day-checklist.webp","resource-covers/04-blank-prospect-registry.webp","resource-covers/05-source-verification-log.webp","resource-covers/06-activity-follow-up-log.webp","resource-covers/07-weekly-scorecard.webp","resource-covers/08-scorecard-guide.webp","resource-covers/09-operating-workflow.webp"];

test('resource hub preserves controls, routes and all public downloads', () => {
  const h = read('resources/index.html');
  assert.equal((h.match(/data-copy=/g) || []).length, 6);
  assert.equal((h.match(/type="checkbox"/g) || []).length, 7);
  assert.equal((h.match(/class="letter"/g) || []).length, 8);
  const links = [...h.matchAll(/href="(\/resources\/downloads\/[^"?#]+)"/g)].map(m => m[1]);
  for (const name of [...kitFiles, 'traction-field-kit.zip']) {
    assert.ok(links.includes('/' + downloads + name), `Missing download link: ${name}`);
  }
  for (const link of links) assert.ok(binary(link.slice(1)).length, link);
  for (const id of ['framework','workflow','prompts','challenge','downloads']) assert.ok(h.includes('id="' + id + '"'));
  assert.ok(!h.includes('id="shareHub"'));
  assert.ok(h.includes('class="challenge-join"'));
  assert.equal((h.match(/class="prompt-icon"/g) || []).length, 6);
  assert.ok(read('index.html').includes('href="/resources/"'));
  assert.ok(read('sitemap.xml').includes('https://traction-calculator.vercel.app/resources/'));
  assert.ok(h.includes('href="#challenge"'));
  assert.ok(h.includes('href="https://tally.so/r/mOe658"'));
  new Function(read('resources/hub.js'));
  new Function(read('resources/attribution.js'));
});

test('published external course CTA, role-play and privacy safeguards', () => {
  const h = read('resources/index.html');
  assert.ok(h.includes(`href="${course}"`));
  assert.ok(h.includes('No sending is required'));
  assert.ok(h.includes('permission blocker'));
  assert.ok(h.includes('three verified records'));
  assert.ok(h.includes('three draft messages'));
  assert.ok(h.includes('next action per record'));
  assert.ok(h.includes('Do not store sensitive borrower documents here.'));
  assert.ok(read(downloads + '7-day-traction-challenge.md').includes('role-play'));
  assert.ok(read(downloads + '7-day-traction-challenge.md').includes('two illustrative calculator scenarios'));
});

test('all approved artwork assets are present and have alt text', () => {
  const h = read('resources/index.html');
  const images = [...h.matchAll(/<img\b[^>]*\bsrc="(\/assets\/traction\/[^"?#]+)"[^>]*>/g)];
  assert.equal(images.length, 17);
  for (const [tag, url] of images) {
    const b = binary(url.slice(1));
    assert.equal(b.toString('ascii', 0, 4), 'RIFF', url);
    assert.equal(b.toString('ascii', 8, 12), 'WEBP', url);
    assert.match(tag, /\balt="[^"\s][^"]*"/);
  }
  const m = JSON.parse(read('assets/traction/asset-manifest.json'));
  for (const n of newArt) {
    assert.ok(images.some(i => i[1] === '/assets/traction/' + n));
    assert.ok(m.some(a => a.repository_path === 'assets/traction/' + n));
  }
});

// Read the central directory and local file records of the small, unencrypted public ZIP.
// No external packages; stored and deflated entries only. Compare actual entry bytes to public files.
function unpack(z) {
  assert.ok(z.length >= 22);
  let eocd = -1;
  for (let i = z.length - 22; i >= Math.max(0, z.length - 65557); i--) {
    if (z.readUInt32LE(i) === 0x06054b50 && i + 22 + z.readUInt16LE(i + 20) === z.length) { eocd = i; break; }
  }
  assert.ok(eocd >= 0, 'Missing end of central directory');
  assert.equal(z.readUInt16LE(eocd + 4), 0); assert.equal(z.readUInt16LE(eocd + 6), 0);
  const count = z.readUInt16LE(eocd + 10);
  assert.equal(z.readUInt16LE(eocd + 8), count);
  const end = z.readUInt32LE(eocd + 16) + z.readUInt32LE(eocd + 12);
  assert.equal(end, eocd);
  let p = z.readUInt32LE(eocd + 16);
  const found = new Map();
  for (let i = 0; i < count; i++) {
    assert.equal(z.readUInt32LE(p), 0x02014b50);
    const flags = z.readUInt16LE(p + 8), method = z.readUInt16LE(p + 10);
    assert.equal(flags & 1, 0, 'Encrypted entry');
    const compressed = z.readUInt32LE(p + 20), size = z.readUInt32LE(p + 24);
    const n = z.readUInt16LE(p + 28), extra = z.readUInt16LE(p + 30), comment = z.readUInt16LE(p + 32);
    const local = z.readUInt32LE(p + 42);
    const name = z.toString('utf8', p + 46, p + 46 + n);
    assert.match(name, /^[a-z0-9][a-z0-9.-]+$/);
    assert.ok(!found.has(name), `Duplicate ZIP entry: ${name}`);
    assert.equal(z.readUInt32LE(local), 0x04034b50);
    assert.equal(z.readUInt16LE(local + 8), method);
    const ln = z.readUInt16LE(local + 26), le = z.readUInt16LE(local + 28);
    assert.equal(z.toString('utf8', local + 30, local + 30 + ln), name);
    const start = local + 30 + ln + le;
    assert.ok(start + compressed <= z.readUInt32LE(eocd + 16));
    const buf = z.subarray(start, start + compressed);
    assert.ok(method === 0 || method === 8);
    const contents = method === 0 ? buf : zlib.inflateRawSync(buf, { maxOutputLength: 16 * 1024 * 1024 });
    assert.equal(contents.length, size);
    found.set(name, contents);
    p += 46 + n + extra + comment;
  }
  assert.equal(p, end);
  return found;
}

test('expanded Field Kit contains exactly ten matching participant resources', () => {
  const entries = unpack(binary(downloads + 'traction-field-kit.zip'));
  assert.deepEqual([...entries.keys()].sort(), [...kitFiles].sort());
  for (const [name, b] of entries) {
    const expected = binary(downloads + name);
    if (/\.(csv|md)$/i.test(name)) {
      const normalize = buf =>
        Buffer.from(buf.toString('latin1').replace(/\r\n/g, '\n'), 'latin1');
      assert.deepEqual(normalize(b), normalize(expected), name);
    } else {
      assert.deepEqual(b, expected, name);
    }
  }
  const pdf = entries.get('traction-seven-day-field-workbook.pdf');
  assert.match(pdf.subarray(0, 8).toString('ascii'), /^%PDF-\d\.\d/);
  assert.match(pdf.subarray(-1024).toString('ascii'), /%%EOF\s*$/);
  for (const name of ['source-verification-log.csv','activity-followup-log.csv','weekly-scorecard.csv','prospect-registry-template.csv']) {
    assert.equal(entries.get(name).toString('utf8').trim().split(/\r?\n/).length, 1, 'CSV must be a blank template');
  }
});

test('registry contains the six added downloads without duplicate tool ids', () => {
  const reg = JSON.parse(read('docs/tools-registry.json'));
  assert.equal(new Set(reg.tools.map(t => t.id)).size, reg.tools.length);
  for (const name of newFiles) {
    const item = reg.tools.find(t => t.path === '/' + downloads + name);
    assert.ok(item, name); assert.equal(item.status, 'implemented');
    assert.equal(item.kind, 'download'); assert.equal(item.source, downloads + name);
  }
  assert.ok(read('docs/ecosystem.md').includes(course));
});

test('resource library contains nine illustrated download cards', () => {
  const h = read('resources/index.html');
  const cards = [...h.matchAll(/<article class="resource-card">([\s\S]*?)<\/article>/g)];
  assert.equal(cards.length, 9);
  const expected = ["traction-framework.md","traction-prompt-pack.md","7-day-traction-challenge.md","prospect-registry-template.csv","source-verification-log.csv","activity-followup-log.csv","weekly-scorecard.csv","scorecard-guide.md","operating-workflow.md"];
  cards.forEach(([, card], i) => {
    assert.match(card, /loading="lazy"/);
    assert.match(card, /width="800" height="600"/);
    assert.ok(card.includes('href="/' + downloads + expected[i] + '" download'));
    assert.ok(card.includes('class="resource-format"'));
  });
});

 test('Power Hour event feature preserves participant resources and uses approved local artwork', () => {
 const h=read('resources/index.html'); const section=h.match(/<section id="power-hour"[\s\S]*?<\/section>/)[0];
 for(const url of ['https://www.distilledfunding.com/event-details-registration/traction-live-prospecting-power-hour','/resources/downloads/traction-field-kit.zip','#prompts','/tools/prospect-intelligence/','/resources/downloads/prospect-registry-template.csv','/resources/downloads/source-verification-log.csv','/resources/downloads/activity-followup-log.csv','/','https://jasonfeimster.wixforms.com/f/7540054248306770950','https://jasonfeimster.wixforms.com/f/7540054252928893959','/resources/downloads/weekly-scorecard.csv','#challenge','/resources/academy/']) assert.ok(section.includes('href="'+url+'"'),url);
 assert.ok(section.includes('src="/assets/traction/traction-power-hour.webp"'));assert.ok(!section.includes('meet.google.com'));assert.ok(JSON.parse(read('assets/traction/asset-manifest.json')).some(a=>a.repository_path==='assets/traction/traction-power-hour.webp'));
 });
