// Analytics is the Cloudflare beacon only. This runs BaseLayout's real inline
// script against a fake page; e2e covers it less directly, since the script
// skips analytics on localhost.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const layout = readFileSync(new URL('./layouts/BaseLayout.astro', import.meta.url), 'utf8');
const script = [...layout.matchAll(/^\t\t<script>\r?\n([\s\S]*?)^\t\t<\/script>/gm)]
  .map((m) => m[1])
  .find((body) => body.includes('cloudflareinsights.com/beacon'));

function run({ hostname = 'dougrosenberg.com' } = {}) {
  const appended = [];
  const context = {
    window: { location: { hostname } },
    document: {
      head: { appendChild: (el) => appended.push(el) },
      createElement: () => ({
        setAttribute(name, value) {
          this[name] = value;
        },
      }),
    },
  };
  vm.runInNewContext(script, context);
  const beacon = () => appended.find((el) => el.src?.includes('cloudflareinsights.com'));
  return { appended, beacon };
}

test('the analytics script block is found', () => {
  assert.ok(script);
});

test('a real hostname loads the Cloudflare beacon and nothing else', () => {
  const page = run();
  assert.equal(page.appended.length, 1);
  assert.ok(page.beacon());
});

test('localhost loads no analytics', () => {
  assert.equal(run({ hostname: 'localhost' }).appended.length, 0);
});

// GA4 was removed on 2026-12-12: it never reported anything.
test('the layout has no Google Analytics code', () => {
  assert.doesNotMatch(layout, /googletagmanager|gtag\(|dataLayer/);
});

// StaffNav rewrites the address on scroll. With the beacon's SPA tracking on,
// each rewrite counted as another page view (2026-12-08).
test('the Cloudflare beacon does not count address changes as page views', () => {
  const config = JSON.parse(run().beacon()['data-cf-beacon']);
  assert.equal(config.spa, false);
});
