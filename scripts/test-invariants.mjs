#!/usr/bin/env node
/**
 * Implicit Invariant Verification Suite (--check invariant)
 * Verifies 8 implicit structural, attribution, privacy, and non-destructive invariants
 * across buddhachat-dharma-knowledge.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  DEFAULT_REPO_ROOT,
  checkRelativeLinksInFile,
  evaluateDownloadUrl,
  listMarkdownFiles,
  parseMarkdownLinks,
  validateKnowledgeBase,
} from './validate-knowledge-base.mjs';

test('INV-1: Bilingual topic bijection (64 topics/zh === 64 topics/en)', () => {
  const zh = listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, 'topics/zh')).map(p => path.basename(p));
  const en = listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, 'topics/en')).map(p => path.basename(p));
  assert.equal(zh.length, 64);
  assert.equal(en.length, 64);
  assert.deepEqual(zh, en);
});

test('INV-2: Zero broken relative Markdown links across README, qa-top50 index, guides, and docs', () => {
  const targets = [
    path.join(DEFAULT_REPO_ROOT, 'README.md'),
    path.join(DEFAULT_REPO_ROOT, 'qa-top50/README.md'),
    ...listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, 'guides')),
    ...listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, 'docs')),
  ];
  for (const filePath of targets) {
    const broken = checkRelativeLinksInFile(filePath, DEFAULT_REPO_ROOT);
    assert.deepEqual(broken, [], `Found broken links in ${filePath}: ${JSON.stringify(broken)}`);
  }
});

test('INV-3: Every /download CTA in README, guides/, and docs/ carries a valid ?ch= channel parameter', () => {
  const targets = [
    path.join(DEFAULT_REPO_ROOT, 'README.md'),
    ...listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, 'guides')),
    ...listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, 'docs')),
  ];
  let downloadCount = 0;
  for (const filePath of targets) {
    const links = parseMarkdownLinks(fs.readFileSync(filePath, 'utf8'));
    for (const link of links) {
      if (!link.target.startsWith('http')) continue;
      const evalRes = evaluateDownloadUrl(link.target);
      if (evalRes.isDownload) {
        downloadCount += 1;
        assert.equal(
          evalRes.valid && evalRes.chValid,
          true,
          `Download link without valid ?ch= in ${filePath}: ${link.target}`
        );
      }
    }
  }
  assert.ok(downloadCount >= 10, `Expected >= 10 tracked download CTAs, found ${downloadCount}`);
});

test('INV-4: Zero PII query params or malformed ?ch= codes anywhere in curated documents', () => {
  const targets = [
    path.join(DEFAULT_REPO_ROOT, 'README.md'),
    ...listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, 'guides')),
    ...listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, 'docs')),
  ];
  for (const filePath of targets) {
    const links = parseMarkdownLinks(fs.readFileSync(filePath, 'utf8'));
    for (const link of links) {
      if (!link.target.startsWith('http')) continue;
      const evalRes = evaluateDownloadUrl(link.target);
      assert.equal(evalRes.hasPii, false, `PII query parameter leaked in ${filePath}: ${link.target}`);
      if (evalRes.hasCh) {
        assert.equal(evalRes.chValid, true, `Malformed ?ch= parameter in ${filePath}: ${link.target}`);
      }
    }
  }
});

test('INV-5: Zero orphan hub docs — every guides/*.md and docs/*.md is indexed in README.md', () => {
  const readme = fs.readFileSync(path.join(DEFAULT_REPO_ROOT, 'README.md'), 'utf8');
  const hubs = [
    ...listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, 'guides')),
    ...listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, 'docs')),
  ];
  assert.ok(hubs.length >= 5);
  for (const filePath of hubs) {
    const rel = `./${path.relative(DEFAULT_REPO_ROOT, filePath)}`;
    assert.ok(readme.includes(rel), `Orphan document not linked from README.md: ${rel}`);
  }
});

test('INV-6: Every guides/*.md satisfies Answer-First + FAQ + cross-link extractability', () => {
  const guides = listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, 'guides'));
  assert.ok(guides.length >= 3);
  for (const filePath of guides) {
    const text = fs.readFileSync(filePath, 'utf8');
    const lead = text.split('\n').slice(0, 15).join('\n');
    assert.match(lead, /^#\s+\S+/m, `Missing H1 in ${filePath}`);
    assert.match(lead, /^>\s+.*(核心直答|Answer-First)/m, `Missing Answer-First summary in ${filePath}`);
    assert.match(text, /FAQ|常见问题|Frequently Asked Questions/, `Missing FAQ section in ${filePath}`);
    assert.match(text, /\.\.\/topics\/(zh|en)\//, `Missing cross-links to topics/ in ${filePath}`);
  }
});

test('INV-7: All 50 qa-top50 files remain intact and non-empty', () => {
  const qa = listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, 'qa-top50')).filter(
    p => path.basename(p) !== 'README.md'
  );
  assert.equal(qa.length, 50);
  for (const filePath of qa) {
    assert.ok(fs.statSync(filePath).size > 500, `Unexpectedly small QA file: ${filePath}`);
  }
});

test('INV-8: Full knowledge base validator passes including video SEO/GEO local-draft boundary', () => {
  const res = validateKnowledgeBase(DEFAULT_REPO_ROOT);
  assert.equal(res.ok, true, `Validation errors: ${JSON.stringify(res.errors)}`);
  assert.ok(res.stats.videoRewriteExamples >= 20);
});
