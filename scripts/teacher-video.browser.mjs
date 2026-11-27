import puppeteer from 'puppeteer';
import assert from 'node:assert/strict';

const base = process.env.TEACHER_TEST_URL || 'http://localhost:3231';
assert.ok(['localhost', '127.0.0.1'].includes(new URL(base).hostname));
const browser = await puppeteer.launch({ headless: true });
try {
  for (const [name, filename] of [['Drew', 'Drew_Guitar_Reel_mmuwzm.mp4'], ['Marshall', 'Marshall_Bass_Reel_xwf36u.mp4']]) {
  for (const width of [390, 1440]) {
    const page = await browser.newPage();
    await page.setViewport({ width, height: 900 });
    const errors = [], videoRequests = [], writes = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setRequestInterception(true);
    page.on('request', request => {
      if (request.method() === 'POST') { writes.push(request.url()); return request.abort(); }
      if (/\.(mp4|mov)(\?|$)/.test(request.url())) { videoRequests.push(request.url()); return request.continue(); }
      if (!request.url().startsWith(base)) return request.abort();
      return request.continue();
    });
    await page.goto(`${base}/teachers`, { waitUntil: 'networkidle0' });
    assert.equal(videoRequests.length, 0, 'Teacher grid must not load videos');
    await page.click(`[aria-label="Meet ${name}"]`);
    await page.waitForSelector('[role="dialog"] video');
    const video = await page.$eval('video', el => ({ preload: el.preload, autoplay: el.autoplay, muted: el.muted, inline: el.playsInline, controls: el.controls, fit: getComputedStyle(el).objectFit, src: el.src }));
    assert.equal(video.preload, 'none');
    assert.equal(video.autoplay, true);
    assert.equal(video.muted, true);
    assert.equal(video.inline, true);
    assert.equal(video.controls, true);
    assert.equal(video.fit, 'cover');
    assert.ok(video.src.endsWith(filename));
    await page.waitForFunction(() => {
      const video = document.querySelector('.tm-dialog video');
      return video && !video.paused && video.currentTime > 0;
    }, { timeout: 20000 });
    assert.equal(await page.$('.tm-play'), null, 'No click-to-play overlay');
    assert.ok(await page.$('.tm-content .tm-booking'), 'CTA belongs below the profile text');
    if (width > 640) {
      const heights = await page.evaluate(() => ({ video: document.querySelector('video').getBoundingClientRect().height, dialog: document.querySelector('.tm-dialog').getBoundingClientRect().height }));
      assert.ok(Math.abs(heights.video - heights.dialog) < 2, 'Video fills the full modal height');
    }
    await page.$eval('.tm-book-button', el => el.scrollIntoView({ block: 'center' }));
    const bounds = await page.$eval('.tm-book-button', el => { const r = el.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, right: r.right, text: el.textContent }; });
    assert.ok(bounds.text.includes(`Book a time with ${name}`));
    assert.ok(bounds.top >= 0 && bounds.bottom <= 900 && bounds.right <= width);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.screenshot({ path: `/tmp/headliner-teacher-video-${name}-${width}.png` });
    await page.click('.tm-book-button');
    await page.waitForFunction(() => !document.querySelector('.tm-dialog') && document.querySelector('input'));
    assert.equal(await page.$('video'), null, 'Video unmounts before normal booking');
    assert.equal(await page.evaluate(() => document.body.style.overflow), 'hidden', 'Booking retains its scroll lock');
    assert.deepEqual(writes, []);
    assert.deepEqual(errors, []);
    console.log(`PASS ${name} ${width}: portrait video, muted autoplay, visible CTA, normal booking, no submissions`);
    await page.close();
  }
  }
} finally { await browser.close(); }