import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { bulletinPosters, bulletinEvents } from '../src/next/bulletin-posters.js';

test('bulletin board uses the seven supplied flyers with accessible descriptions', () => {
  assert.equal(bulletinPosters.length, 7);
  for (const poster of bulletinPosters) {
    assert.ok(poster.flyerImage.startsWith('https://res.cloudinary.com/'));
    assert.ok(poster.flyerAlt);
    assert.ok(poster.description);
  }
  const byTitle = title => bulletinPosters.find(poster => poster.title === title);
  assert.ok(byTitle('Student Showcase, January 15').flyerImage.endsWith('09650b81-a9f0-4d5f-b8ac-fc3d96386eb4.png'));
  assert.ok(byTitle('Student Showcase at Cross Roads Pizza').flyerImage.endsWith('a52026b9-0267-4104-94c9-80879c6e1b5f.png'));
  assert.ok(byTitle('Grand Opening and Ribbon Cutting').flyerImage.includes('c_crop,h_1046,w_1104'));
  assert.ok(byTitle('Closed November 26 and 27').flyerImage.endsWith('5913ef26-a3a4-424d-bfbe-9c91c4783ea0.png'));
  assert.ok(byTitle('Halloween Sidewalk Showcase').flyerImage.endsWith('32d5df78-d533-4af8-b163-2ccb5bab2bf2.png'));
  assert.ok(byTitle('Leave us a review').flyerImage.endsWith('277c9121-7340-4931-a6a2-89bf04cc637c.png'));
  assert.ok(byTitle('Little Rockers').flyerImage.endsWith('787f8caf-f20d-4e83-adb2-8dd59786cf4e.png'));
});

test('dated events appear in the calendar in board order', () => {
  assert.deepEqual(bulletinEvents.map(event => event.title), [
    'Student Showcase, January 15',
    'Student Showcase at Cross Roads Pizza',
    'Grand Opening and Ribbon Cutting',
    'Closed November 26 and 27',
    'Halloween Sidewalk Showcase',
  ]);
  assert.equal(bulletinEvents[0].startsAt, '2027-01-15T18:30:00-08:00');
  assert.equal(bulletinEvents[1].startsAt, '2026-11-13T18:30:00-08:00');
  assert.equal(bulletinEvents[2].startsAt, '2026-11-06T15:00:00-08:00');
  assert.equal(bulletinEvents[3].allDay, true);
  assert.equal(bulletinEvents[3].startsAt, '2026-11-26T00:00:00-08:00');
  assert.ok(bulletinPosters.filter(poster => ['Leave us a review', 'Little Rockers'].includes(poster.title)).every(poster => !poster.startsAt));
});

test('flyer details support full-size artwork and optional event facts', () => {
  const details = readFileSync(new URL('../src/next/PreviewEvents.jsx', import.meta.url), 'utf8');
  assert.ok(details.includes('Open full-size flyer:'));
  assert.ok(details.includes('event.startsAt && <dl'));
  assert.ok(details.includes('{!event.allDay && <small>'));
  assert.ok(!details.includes('Fictional event for this preview'));
  assert.ok(details.includes('onCancel={(e) =>'));
  assert.ok(!details.includes('onClose={onClose}'));
  const home = readFileSync(new URL('../src/next/HomePreview.jsx', import.meta.url), 'utf8');
  assert.ok(home.includes('events={bulletinEvents}'));
  assert.ok(!home.includes("title: 'Open mic night'"));
});

test('flyer hover and focus gently rotate with a reduced-motion alternative', () => {
  const css = readFileSync(new URL('../src/next/home-preview.module.css', import.meta.url), 'utf8');
  assert.ok(css.includes('.poster.uploadedPoster:focus-visible'));
  assert.ok(css.includes('rotate(-.6deg)'));
  assert.ok(css.includes('rotate(.6deg)'));
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'));
  assert.ok(css.includes('.poster.uploadedPoster { transition: none; }'));
});