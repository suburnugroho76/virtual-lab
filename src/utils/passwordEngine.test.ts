import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzePassword,
  CATEGORIES,
  formatCombinations,
  formatDuration,
} from './passwordEngine';

test('analyzePassword handles empty input safely', () => {
  const res = analyzePassword('', 'gpu');
  assert.equal(res.L, 0);
  assert.equal(res.N, 0);
  assert.equal(res.entropy, 0);
  assert.equal(res.formattedComb, '-');
  assert.equal(res.formattedTime, '-');
  assert.equal(res.strength.label, 'Belum ada input');
});

test('analyzePassword computes accurate charset and entropy for digits only', () => {
  const res = analyzePassword('4829', 'gpu');
  assert.equal(res.L, 4);
  assert.equal(res.N, 10);
  assert.ok(Math.abs(res.entropy - 4 * Math.log2(10)) < 0.01);
  assert.equal(res.combinations, 10000);
  assert.equal(res.strength.label, 'Sangat Lemah');
});

test('analyzePassword proves kucingtidur has higher entropy than a@9!', () => {
  const shortSym = analyzePassword('a@9!', 'gpu');
  const longLower = analyzePassword('kucingtidur', 'gpu');
  // a@9! has lowercase (26) + digit (10) + symbol (32) = 68
  assert.equal(shortSym.N, 68);
  assert.equal(shortSym.L, 4);
  assert.ok(shortSym.entropy > 24 && shortSym.entropy < 25);
  assert.equal(longLower.N, 26);
  assert.equal(longLower.L, 11);
  assert.ok(longLower.entropy > 51 && longLower.entropy < 52);
  assert.ok(longLower.entropy > shortSym.entropy);
});

test('analyzePassword classifies strong 15-char mixed password as Sangat Kuat', () => {
  const res = analyzePassword('Kucing!Merah#92', 'gpu');
  assert.equal(res.L, 15);
  assert.equal(res.N, 94);
  assert.ok(res.entropy >= 80);
  assert.equal(res.isCommon, false);
  assert.equal(res.strength.label, 'Sangat Kuat');
});

test('analyzePassword detects common dictionary, repeated, sequential, and birthdate patterns', () => {
  assert.equal(analyzePassword('123456', 'pc').isCommon, true);
  assert.equal(analyzePassword('password', 'pc').isCommon, true);
  assert.equal(analyzePassword('aaaa', 'pc').isCommon, true);
  assert.equal(analyzePassword('1234567890', 'pc').isCommon, true);
  assert.equal(analyzePassword('19052008', 'pc').isCommon, true);
  assert.match(analyzePassword('password', 'pc').formattedTime, /Instan/);
});

test('hardware speed scales crack time correctly', () => {
  const pc = analyzePassword('kucing', 'pc');
  const gpu = analyzePassword('kucing', 'gpu');
  const sup = analyzePassword('kucing', 'super');
  assert.ok(pc.seconds > gpu.seconds);
  assert.ok(gpu.seconds > sup.seconds);
  assert.equal(Math.round(pc.seconds / gpu.seconds), 1000);
});

test('formatCombinations and formatDuration return Indonesian readable labels', () => {
  assert.equal(formatCombinations(5000), '5.000');
  assert.equal(formatCombinations(2.5e6), '2.50 Juta');
  assert.equal(formatCombinations(3e9), '3.00 Miliar');
  assert.match(formatDuration(0.0001), /milidetik/);
  assert.match(formatDuration(15), /detik/);
  assert.match(formatDuration(120), /menit/);
  assert.match(formatDuration(7200), /jam/);
  assert.match(formatDuration(86400 * 10), /hari/);
  assert.match(formatDuration(86400 * 365.25 * 50), /tahun/);
});

test('category validators match intended rules', () => {
  assert.equal(CATEGORIES.cat1.validate('4829'), true);
  assert.equal(CATEGORIES.cat1.validate('4829a'), false);
  assert.equal(CATEGORIES.cat2.validate('kucing'), true);
  assert.equal(CATEGORIES.cat2.validate('Kucing'), false);
  assert.equal(CATEGORIES.cat3.validate('Bima2027'), true);
  assert.equal(CATEGORIES.cat3.validate('Bima202!'), false);
  assert.equal(CATEGORIES.cat4.validate('Kucing!Merah#92'), true);
  assert.equal(CATEGORIES.cat4.validate('Kucing12'), false);
});
