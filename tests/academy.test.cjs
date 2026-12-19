const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
test('Academy contains the canonical sequence and complete learner activities', () => {
  const stages = ['Target your territory','Research real businesses','Assemble your prospect pipeline','Craft relevant conversations','Take the conversation offline','Implement disciplined follow-up','Observe the results','Normalize and duplicate the process'];
  const landing = read('resources/academy/index.html');
  for (let i = 0; i < 8; i++) {
    const route = `/resources/academy/modules/module-${String(i + 1).padStart(2, '0')}.html`;
    const page = read(route.slice(1));
    assert.ok(landing.includes(route));
    assert.ok(page.includes(stages[i]));
    for (const heading of ['Objective','Lesson','Field assignment','Assessment rubric','Knowledge check','Expected artifact']) assert.ok(page.includes(`<h2>${heading}</h2>`), `${route}: ${heading}`);
    assert.ok(!page.includes('Instructor notes'));
  }
});
test('Academy local links resolve and key resources are discoverable', () => {
  const files = ['resources/academy/index.html','resources/academy/onboarding.html','resources/academy/worksheets.html','resources/academy/capstone.html', ...Array.from({length:8}, (_, i) => `resources/academy/modules/module-${String(i+1).padStart(2,'0')}.html`)];
  for (const f of files) {
    const html = read(f);
    for (const [, url] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"#?]*)/g)) {
      let target = path.join(root, url.slice(1));
      if (url.endsWith('/')) target = path.join(target, 'index.html');
      assert.ok(fs.existsSync(target), `${f}: ${url}`);
    }
    assert.ok(read('sitemap.xml').includes('https://traction-calculator.vercel.app/' + (f.endsWith('/index.html') ? f.slice(0,-10) : f)));
  }
  assert.ok(read('resources/index.html').includes('href="/resources/academy/"'));
  assert.ok(read('resources/academy/capstone.html').includes('does not assess submissions'));
});

test('published Academy enrollment is distinct from freely accessible resources', () => {
  const url = 'https://www.distilledfunding.com/challenge-page/traction-academy';
  for (const file of ['resources/index.html', 'resources/academy/index.html', 'resources/academy/onboarding.html', 'resources/academy/capstone.html']) {
    const html = read(file);
    assert.ok(html.includes(`href="${url}">Join TRACTION Academy — Free</a>`), file);
    assert.ok(html.includes('freely accessible without enrollment'), file);
    assert.ok(html.includes('enrollment requires approval'), file);
  }
  const academy = JSON.parse(read('docs/tools-registry.json')).tools.find(t => t.id === 'traction-academy');
  assert.equal(academy.enrollment.url, url);
  assert.equal(academy.enrollment.programId, '559d9fe1-7d2c-4140-8891-b4653cdbdf4e');
  assert.equal(academy.enrollment.access, 'private_approval_based');
});

test('production artwork pairs and diagram equivalents are present', () => {
  const manifest = JSON.parse(read('assets/traction/asset-manifest.json'));
  const hub = read('resources/index.html');
  for (const slug of ['self-assessment','target-your-territory','weekly-activity','research-and-assemble','self-guided-learning']) {
    for (const size of ['desktop','mobile']) {
      const name = `traction-resource-${slug}-editorial-${size}.webp`;
      assert.ok(hub.includes(name), name);
      assert.ok(fs.existsSync(path.join(root, 'assets/traction/resource-editorial', name)), name);
    }
  }
  for (let i=1;i<=8;i++) {
    const page=read(`resources/academy/modules/module-${String(i).padStart(2,'0')}.html`);
    assert.ok(page.includes('Diagram text equivalent'));
    assert.match(page, /corrected\.webp/);
  }
  assert.ok(read('resources/academy/capstone.html').includes('Diagram text equivalent'));
  for (const entry of manifest.filter(e => /assets\/traction\/(academy|resource-editorial)\//.test(e.repository_path || ''))) {
    const bytes=fs.readFileSync(path.join(root, entry.repository_path));
    assert.equal(bytes.length,entry.web_bytes);
    assert.equal(require('node:crypto').createHash('sha256').update(bytes).digest('hex'),entry.web_sha256);
  }
});

test('approved Academy covers and campaign artwork appear in their intended sections', () => {
  const manifest = JSON.parse(read('assets/traction/asset-manifest.json'));
  const placements = [
    ['resources/academy/modules/module-06.html', 'traction-academy-m06-i-cover.webp', 'academy-module-cover'],
    ['resources/academy/modules/module-07.html', 'traction-academy-m07-o-cover.webp', 'academy-module-cover'],
    ['resources/academy/index.html', 'traction-academy-launch-campaign.webp', 'Put your learning to work']
  ];
  for (const [page, filename, section] of placements) {
    const html = read(page);
    const image = `/assets/traction/academy/${filename}`;
    assert.ok(html.includes(section));
    assert.ok(html.indexOf(image) > html.indexOf(section), `${page}: ${filename}`);
    assert.equal(manifest.filter(entry => entry.repository_path === image.slice(1)).length, 1);
  }
});
