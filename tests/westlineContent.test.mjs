import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  companyInfo,
  lawnCareServices,
  desertIrrigationServices,
  cleanupMakeReadyServices,
  serviceAreas,
} from '../src/data/westlineContent.ts';

test('companyInfo matches Westline Property Management LLC details', () => {
  assert.equal(companyInfo.name, 'WESTLINE PROPERTY MANAGEMENT LLC');
  assert.equal(companyInfo.email, 'info@westlinepros.com');
  assert.equal(companyInfo.domain, 'westlinepros.com');
  assert.equal(companyInfo.address, '1050 W AVENUE J14, LANCASTER, CA 93534');
  assert.ok(companyInfo.hours.includes('9:00 AM'));
  assert.ok(companyInfo.hours.includes('5:00 PM'));
});

test('landscaping service pillars and areas are populated', () => {
  assert.equal(lawnCareServices.length, 4);
  assert.equal(desertIrrigationServices.length, 4);
  assert.equal(cleanupMakeReadyServices.length, 10);
  assert.equal(serviceAreas.length, 4);
});

test('Westline uses pure white background and forest green brand theme', () => {
  const css = fs.readFileSync(path.resolve('src/index.css'), 'utf8');
  assert.ok(/background-color:\s*#ffffff/i.test(css), 'index.css should use pure white background');
  assert.ok(/#15803d/i.test(css), 'index.css should define forest green #15803d');
  assert.ok(!/#0063a6/i.test(css), 'index.css must not reuse Homesync blue #0063a6');
});
