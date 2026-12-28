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
  validateVideoPackContent,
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

test('INV-9: Blocked D-grade videos (UwWNDUfyxL9, 9Gqlxd_VVRp) stay locked and negative mutations fail', () => {
  const packPath = path.join(DEFAULT_REPO_ROOT, 'docs/video-title-description-seo-geo-pack.md');
  const raw = fs.readFileSync(packPath, 'utf8');

  // 1. Live file passes
  assert.equal(validateVideoPackContent(raw).ok, true);

  // 2. Negative mutation: UwWNDUfyxL9 D 级 -> A 级 MUST fail
  const mutatedUw = raw.replace(/(\[`UwWNDUfyxL9`\][^\n]*?)\*\*D 级\*\*/, '$1**A 级**');
  assert.notEqual(mutatedUw, raw, 'Mutation setup failed for UwWNDUfyxL9');
  const resUw = validateVideoPackContent(mutatedUw);
  assert.equal(resUw.ok, false, 'Mutating UwWNDUfyxL9 from D 级 to A 级 must fail validation');
  assert.ok(resUw.errors.some(e => e.includes('UwWNDUfyxL9') && e.includes('rating-not-d-grade')));

  // 3. Negative mutation: 9Gqlxd_VVRp D 级 -> B 级 MUST fail
  const mutated9G = raw.replace(/(\[`9Gqlxd_VVRp`\][^\n]*?)\*\*D 级\*\*/, '$1**B 级**');
  assert.notEqual(mutated9G, raw, 'Mutation setup failed for 9Gqlxd_VVRp');
  const res9G = validateVideoPackContent(mutated9G);
  assert.equal(res9G.ok, false, 'Mutating 9Gqlxd_VVRp from D 级 to B 级 must fail validation');
  assert.ok(res9G.errors.some(e => e.includes('9Gqlxd_VVRp') && e.includes('rating-not-d-grade')));

  // 4. Negative mutation: removing local-draft-only boundary MUST fail
  const mutatedDraft = raw.replaceAll('本地待核草稿', '草稿');
  assert.equal(validateVideoPackContent(mutatedDraft).ok, false);

  // 5. Negative mutation: removing drama pause-point boundary MUST fail
  const mutatedPause = raw.replaceAll('负责人批准前不', '稍后');
  assert.equal(validateVideoPackContent(mutatedPause).ok, false);
});

const pages = ['.', 'topics/zh', 'topics/en', 'qa-top50', 'guides', 'docs']
  .flatMap(dir => listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, dir)))
  .map(file => [path.relative(DEFAULT_REPO_ROOT, file), fs.readFileSync(file, 'utf8')]);

test('INV-10: public pages omit staff instructions, local paths and private endpoints', () => {
  const internal = /按(?:照)?(?![照你我他她])\p{Script=Han}{1,4}要求|(?:~|\/Users|\/home|\/private\/tmp)\/|[a-z]:\\Users\\|localhost|\b(?:(?:127|10)\.\d+|192\.168|172\.(?:1[6-9]|2\d|3[01])|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7]))\.\d+\.\d+|\.(?:internal|local)\b/iu;
  assert.ok(internal.test('按某要求暂停'));
  assert.ok(internal.test('按照某某要求暂停'));
  assert.ok(!internal.test('不要指望家人按照你要求的样子生活'));
  assert.deepEqual(pages.filter(([, text]) => internal.test(text)).map(([file]) => file), []);
});

test('INV-11: direct Heart Sutra quotations preserve the translation of Xuanzang', () => {
  const opening = '观自在菩萨，行深般若波罗蜜多时，照见五蕴皆空，度一切苦厄';
  const quotations = pages.flatMap(([, text]) =>
    [...text.matchAll(/“(观自在菩萨[^”\n]*)”/gu)].map(match => match[1]));
  assert.ok(quotations.length >= 6);
  for (const passage of quotations) assert.equal(passage, opening);
  const wrong = /行深波若|观照五蕴皆空|无苦无慧|无明尽[，、]无老死/;
  assert.deepEqual(pages.filter(([, text]) => wrong.test(text)).map(([file]) => file), []);
});

test('INV-12: quoted passages use the cited editions and omit stale personal solicitations', () => {
  const corpus = new Map(pages);
  const readings = [
    ['qa-top50/26-article-yuanhui-129-q001.md', '无无明亦无无明尽，乃至无老死亦无老死尽'],
    ['qa-top50/27-article-yuanhui-037-q007.md', '若以色见我，以音声求我，是人行邪道，不能见如来'],
    ['qa-top50/30-article-yuanhui-016-q013.md', '归元性无二，方便有多门'],
    ['qa-top50/31-article-yuanhui-013-q006.md', '无一众生而不具有如来智慧，但以妄想颠倒执著而不证得'],
    ['qa-top50/31-article-yuanhui-013-q006.md', '先立无念为宗，无相为体，无住为本'],
    ['topics/zh/dizangjing.md', '将此深心奉尘刹'],
    ['topics/zh/xinjing.md', '无苦集灭道，无智亦无得'],
  ];
  for (const [file, excerpt] of readings) assert.ok(corpus.get(file).includes(excerpt), file);
  for (const [file, text] of pages) {
    assert.doesNotMatch(text, /私信联系|《断文经》|六耳圆通|《无量庄严经》|six perfections of hearing|Infinite Ornament Sutra/i, file);
  }
});
