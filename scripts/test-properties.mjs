#!/usr/bin/env node
/**
 * Property-Based Test Suite (--check property)
 * Uses deterministic seeded PRNG (Mulberry32) to generate 600 randomized test cases
 * verifying soundness, completeness, code-fence isolation, and query-order invariance.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  evaluateDownloadUrl,
  parseMarkdownLinks,
  validateChCode,
} from './validate-knowledge-base.mjs';

function createRng(seed) {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

function randomValidCh(rng) {
  const head = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const body = 'abcdefghijklmnopqrstuvwxyz0123456789_-';
  const len = 3 + Math.floor(rng() * 32);
  let s = head[Math.floor(rng() * head.length)];
  for (let i = 1; i < len; i++) {
    s += body[Math.floor(rng() * body.length)];
  }
  return s;
}

test('PROP-1: validateChCode accepts 250 random valid slugs and rejects 250 mutated invalid slugs', () => {
  const rng = createRng(20261228);
  for (let i = 0; i < 250; i++) {
    const valid = randomValidCh(rng);
    assert.equal(validateChCode(valid), true, `Expected valid ch code to pass: ${valid}`);
  }

  const badMutators = [
    s => s.toUpperCase(),
    s => `-${s}`,
    s => `_${s}`,
    s => `${s} space`,
    s => `${s}?x=1`,
    s => s.slice(0, 2),
    s => `${s}${'a'.repeat(50)}`,
    s => `${s}/slash`,
    s => '',
  ];
  for (let i = 0; i < 250; i++) {
    const base = randomValidCh(rng);
    const mutated = pick(rng, badMutators)(base);
    // Uppercase of all-digit string would still be valid; force a letter if needed
    const finalBad = /^[0-9]{3,48}$/.test(mutated) ? `A${mutated}` : mutated;
    assert.equal(validateChCode(finalBad), false, `Expected mutated ch code to fail: ${finalBad}`);
  }
});

test('PROP-2: parseMarkdownLinks isolates fenced code blocks and inline code across 150 random Markdown docs', () => {
  const rng = createRng(20261229);
  for (let i = 0; i < 150; i++) {
    const realSlug = randomValidCh(rng);
    const fakeFenceSlug = `fence-${randomValidCh(rng)}`;
    const fakeInlineSlug = `inline-${randomValidCh(rng)}`;
    const realUrl = `https://www.buddhachat.online/download?ch=${realSlug}`;
    const cnColonUrl = `https://www.buddhachat.online/download?ch=cn-${realSlug.slice(0, 20)}`;
    const fakeFenceUrl = `https://www.buddhachat.online/download?ch=${fakeFenceSlug}`;
    const fakeInlineUrl = `https://www.buddhachat.online/download?ch=${fakeInlineSlug}`;

    const md = [
      `# Guide ${i}`,
      `> 核心直答：测试样本 ${i}`,
      `Real link: [Download](${realUrl})`,
      `- 官方入口：${cnColonUrl}`,
      `Inline code should be ignored: \`[Fake](${fakeInlineUrl})\``,
      '```text',
      `Fence link should be ignored: [Fake2](${fakeFenceUrl})`,
      `Bare fence link: ${fakeFenceUrl}`,
      '```',
      `Relative link: [Topic](../topics/zh/xinjing.md)`,
    ].join('\n');

    const extracted = parseMarkdownLinks(md).map(item => item.target);
    assert.equal(extracted.filter(u => u === realUrl).length, 1, `Markdown link double-counted or missing in iteration ${i}`);
    assert.equal(extracted.filter(u => u === cnColonUrl).length, 1, `Chinese-colon bare link double-counted or missing in iteration ${i}`);
    assert.ok(extracted.includes('../topics/zh/xinjing.md'), `Missing relative link in iteration ${i}`);
    assert.equal(extracted.includes(fakeFenceUrl), false, `Leaked fenced link in iteration ${i}`);
    assert.equal(extracted.includes(fakeInlineUrl), false, `Leaked inline code link in iteration ${i}`);
  }
});

test('PROP-3: evaluateDownloadUrl is invariant to query-param ordering and hash fragments across 200 random URLs', () => {
  const rng = createRng(20261230);
  const benignParams = [
    ['utm_medium', 'organic'],
    ['lang', 'zh'],
    ['ref', 'hub'],
  ];
  const piiParams = [
    ['email', 'user@example.com'],
    ['phone', '13800000000'],
    ['token', 'abc123'],
  ];

  for (let i = 0; i < 200; i++) {
    const ch = randomValidCh(rng);
    const extra = pick(rng, benignParams);
    const frag = rng() > 0.5 ? '#section-1' : '';

    // Order A vs Order B must produce identical validity
    const urlA = `https://www.buddhachat.online/download?ch=${ch}&${extra[0]}=${extra[1]}${frag}`;
    const urlB = `https://www.buddhachat.online/download?${extra[0]}=${extra[1]}&ch=${ch}${frag}`;
    const resA = evaluateDownloadUrl(urlA);
    const resB = evaluateDownloadUrl(urlB);
    assert.deepEqual(resA, resB, `Order dependence detected between ${urlA} and ${urlB}`);
    assert.equal(resA.valid, true);
    assert.equal(resA.isDownload, true);
    assert.equal(resA.chValid, true);

    // Injecting any PII param MUST invalidate even with valid ?ch=
    const pii = pick(rng, piiParams);
    const leaked = `https://www.buddhachat.online/download?ch=${ch}&${pii[0]}=${encodeURIComponent(pii[1])}${frag}`;
    const resLeak = evaluateDownloadUrl(leaked);
    assert.equal(resLeak.valid, false);
    assert.equal(resLeak.hasPii, true);
  }
});
