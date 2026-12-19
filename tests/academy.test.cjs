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
