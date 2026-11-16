import test from 'node:test';
import assert from 'node:assert/strict';
import { publicationDate, publicationMetadata, previewPublications } from '../src/next/preview-publications.js';

test('publication dates are optional and never inferred', () => {
  for (const value of [undefined, null, '', 'yesterday', '2026-02-30', '2026-13-01']) {
    assert.equal(publicationDate(value), null);
  }
  assert.equal(publicationDate('2026-10-09'), 'Oct 9, 2026');
  assert.equal(publicationDate('2026-10-09T23:30:00-07:00'), 'Oct 9, 2026');
  assert.equal(publicationMetadata({}, 'Performances').date, null);
  assert.ok(previewPublications.every(item => !item.credit));
  assert.ok(previewPublications.every(item => !item.mockPublishedAt));
  assert.ok(previewPublications.every(item => publicationMetadata(item, item.category).date));
});

test('real CMS-shaped articles replace all fictional stories', () => {
  assert.equal(previewPublications.length, 5);
  for (const item of previewPublications) {
    assert.ok(item.id && item.slug && item.title && item.excerpt && item.image && item.alt);
    assert.ok(item.body.every(block => block.id && (block.type === 'paragraph' ? block.text : block.type === 'image' && block.src && block.alt)));
    assert.equal(new Set(item.body.map(block => block.id)).size, item.body.length);
    assert.ok(!item.title.includes('Maya'));
  }
  const shadys = previewPublications.find(item => item.id === 'shadys-coffee-performance');
  const jennifer = previewPublications.find(item => item.id === 'jennifer-belle-live-session');
  const text = shadys.body.map(block => block.text).join(' ');
  for (const name of ['Owen Thompson', 'Madi Thompson', 'Collin Tang', 'Tyler Daigle', 'Samme Fosse', 'Wyatt Young', 'Londyn Morris']) assert.ok(text.includes(name));
  assert.ok(text.includes('our drum teacher'));
  assert.ok(!text.includes('2:00'));
  const studio = jennifer.body.map(block => block.text).join(' ');
  for (const name of ['Bobby Campbell', 'Alan “Al” Harrison', 'Bill McCoy', 'Craig Stegall', 'Trent Durst']) assert.ok(studio.includes(name));
  assert.ok(studio.includes('October 30 at 5 PM'));
  assert.ok(!studio.includes('Pacific'));
  assert.ok(jennifer.source.url.includes('/4473770866174647/'));
});

test('November stories cover the Anomaly Syndrome debut and link the opening reel', () => {
  const showcase = previewPublications.find(item => item.id === 'cross-roads-student-showcase-2026');
  assert.equal(showcase.title, 'Anomaly Syndrome’s first show at Cross Roads Pizza');
  const showcaseText = showcase.body.filter(block => block.type === 'paragraph').map(block => block.text).join(' ');
  for (const name of ['Leif Bryant', 'Owen and Madi Thompson', 'Londyn Morris', 'Samme Foss', 'Bre and Faith', 'Anomaly Syndrome']) assert.ok(showcaseText.includes(name));
  assert.ok(showcaseText.includes('first show'));
  for (const detail of ['Nirvana', 'Paramore', 'songs they wrote themselves', 'January 15']) assert.ok(showcaseText.includes(detail));
  assert.equal(showcase.publishedAt, '2026-11-13');
  assert.ok(showcase.body.some(block => block.type === 'image' && block.src.endsWith('cddaa78a-9e2c-4c22-aa65-e8165fb39c7f.png')));
  assert.ok(showcase.source.url.includes('/video/upload/'));
  assert.equal(showcase.source.label, 'Watch Anomaly Syndrome’s first set');

  const opening = previewPublications.find(item => item.id === 'grand-opening-2026');
  const openingText = opening.body.filter(block => block.type === 'paragraph').map(block => block.text).join(' ');
  for (const detail of ['Rocklin Chamber of Commerce', 'Sunkast', 'Traktion', 'Londyn', 'AJ', 'Samme']) assert.ok(openingText.includes(detail));
  assert.ok(openingText.includes('officially open our doors'));
  assert.equal(opening.source.url, 'https://www.instagram.com/reel/Dfik7NKpjZd/');
  assert.ok(opening.image.includes('c_crop,h_520,w_1040'));
  const flyer = opening.body.find(block => block.type === 'image');
  assert.ok(flyer.src.includes('c_crop,h_1046,w_1104'));
  const allCopy = previewPublications.flatMap(item => item.body.map(block => block.text || block.caption || '')).join(' ');
  assert.ok(!allCopy.includes('—'));
});

test('articles show supplied posting dates in newest-first order and include Wag & Walk', () => {
  assert.deepEqual(previewPublications.map(item => item.publishedAt), ['2026-11-13', '2026-11-06', '2026-10-17', '2026-10-15', '2026-10-10']);
  assert.deepEqual(previewPublications.map(item => publicationMetadata(item).date), ['Nov 13, 2026', 'Nov 6, 2026', 'Oct 17, 2026', 'Oct 15, 2026', 'Oct 10, 2026']);
  const wag = previewPublications.find(item => item.id === 'wag-and-walk-2026');
  const text = wag.body.filter(block => block.type === 'paragraph').map(block => block.text).join(' ');
  for (const detail of ['October 10', 'Placer SPCA', 'Sunkast', '8 AM', 'booth', 'ongoing relationship', 'dogs']) assert.ok(text.includes(detail));
  assert.ok(wag.image.endsWith('b997600c-d64c-46ec-bbd8-d91fd884d1b6.png'));
  assert.ok(wag.body.some(block => block.type === 'image' && block.src.endsWith('c21a5d7e-db1a-45e7-a163-3df6587c7f3d.png')));
});

test('metadata omits empty fields and supports independent labels, dates, and credits', () => {
  assert.deepEqual(publicationMetadata({}, undefined), { label: '', date: null, credit: '' });
  assert.deepEqual(publicationMetadata({ credit: '  ' }, '  '), { label: '', date: null, credit: '' });
  assert.deepEqual(publicationMetadata({ publishedAt: '2026-10-09', credit: ' Photos by staff ' }, ' Performances '), {
    label: 'Performances', date: 'Oct 9, 2026', credit: 'Photos by staff',
  });
  assert.deepEqual(publicationMetadata({ credit: 'Contributor credit' }), { label: '', date: null, credit: 'Contributor credit' });
});