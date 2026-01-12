const { test } = require('@playwright/test');

test('Debug: search for UI keywords and iframes', async ({ page }) => {
  await page.goto('https://community.cloud.automationanywhere.digital/#/automation');
  await page.waitForTimeout(3000);

  const keywords = ['Task Bot', 'Create', 'Automation', 'Message Box', 'Task'];
  for (const kw of keywords) {
    const matches = await page.$$eval('*', (els, kw) =>
      els.filter(e => (e.innerText || '').includes(kw) || (e.getAttribute && ((e.getAttribute('aria-label')||'').includes(kw) || (e.getAttribute('title')||'').includes(kw))))
        .slice(0, 20)
        .map(e => ({ tag: e.tagName, text: (e.innerText||'').slice(0,100), aria: e.getAttribute && e.getAttribute('aria-label'), title: e.getAttribute && e.getAttribute('title'), class: e.className }))
    , kw);
    console.log(`Matches for "${kw}":`, matches);
  }

  const iframes = await page.$$eval('iframe', ifs => ifs.map(f => ({ src: f.src, title: f.title, name: f.name })));
  console.log('Iframes:', iframes);

  // Print first 200 elements with ARIA labels or roles
  const ariaRoles = await page.$$eval('*', els => els.filter(e => e.getAttribute && (e.getAttribute('role') || e.getAttribute('aria-label'))).slice(0,200).map(e => ({ tag: e.tagName, role: e.getAttribute('role'), ariaLabel: e.getAttribute('aria-label'), text: (e.innerText||'').slice(0,120) })));
  console.log('Elements with roles/aria-labels (first 200):', ariaRoles);

  await page.screenshot({ path: 'debug_search_ui.png', fullPage: true });
  await page.waitForTimeout(5000);
});