#!/usr/bin/env node
/**
 * Implicit Invariant Verification Suite (--check invariant)
 * Verifies implicit structural, attribution, privacy, and non-destructive invariants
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
  publicPageErrors,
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
  assert.deepEqual(hubs.map(file => path.basename(file)), [
    'buddhist-practice-modes-deep-dive-zh.md',
    'complete-buddhist-content-and-practice-modes-en.md',
    'complete-buddhist-content-and-practice-modes-zh.md',
    ...listMarkdownFiles(path.join(DEFAULT_REPO_ROOT, 'docs')).map(file => path.basename(file)),
  ]);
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

test('INV-8: all published pages pass structure, links and content checks', () => {
  const res = validateKnowledgeBase();
  assert.equal(res.ok, true, JSON.stringify(res.errors));
});

test('INV-9: reject excluded videos, internal drafts, harmful claims and unsupported stores', () => {
  for (const example of ['UwWNDUfyxL9', '9Gqlxd_VVRp', 'vY1VDK8U-kM', '待核草稿', '治愈', 'https://appgallery.huawei.com/app/C1']) {
    assert.equal(publicPageErrors(example).length, 1);
  }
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
  // Check actual sources, not the number of times a subtitle was syndicated.
  const corpus = new Map(pages);
  for (const file of ['qa-top50/01-video-3ZgQg9ex6xN.md', 'qa-top50/26-article-yuanhui-129-q001.md']) {
    assert.ok(corpus.get(file).includes('“' + opening + '”'), file);
  }
  for (const passage of quotations) assert.equal(passage, opening);
  const wrong = /行深波若|观照五蕴皆空|无苦无慧|无明尽[，、]无老死/;
  assert.deepEqual(pages.filter(([, text]) => wrong.test(text)).map(([file]) => file), []);
});

test('INV-12: quoted passages use the cited editions and omit stale personal solicitations', () => {
  const corpus = new Map(pages);
  const readings = [
    ['README.md', '“空生大觉中”'],
    ['topics/zh/jingangjing.md', '《金刚经》说“应无所住而生其心”'],
    ['topics/zh/chizhou.md', '“诵持大悲章句”'],
    ['topics/zh/donghuachan.md', '广东韶关翁源东华山'],
    ['qa-top50/26-article-yuanhui-129-q001.md', '无无明亦无无明尽，乃至无老死亦无老死尽'],
    ['qa-top50/27-article-yuanhui-037-q007.md', '若以色见我，以音声求我，是人行邪道，不能见如来'],
    ['qa-top50/30-article-yuanhui-016-q013.md', '归元性无二，方便有多门'],
    ['qa-top50/31-article-yuanhui-013-q006.md', '无一众生而不具有如来智慧，但以妄想颠倒执著而不证得'],
    ['qa-top50/31-article-yuanhui-013-q006.md', '先立无念为宗，无相为体，无住为本'],
    ['topics/zh/dizangjing.md', '将此深心奉尘刹'],
    ['topics/zh/xinjing.md', '无苦集灭道，无智亦无得'],
  ];
  // A changed character must invalidate the reading even if another page quotes it correctly.
  for (const [file, excerpt] of readings) {
    const text = corpus.get(file);
    assert.ok(text.includes(excerpt), file);
    assert.equal(text.replaceAll(excerpt, '□' + excerpt.slice(1)).includes(excerpt), false);
  }
  for (const [file, text] of pages) {
    assert.doesNotMatch(text, /私信联系|《断文经》|六耳圆通|《无量庄严经》|six perfections of hearing|Infinite Ornament Sutra/i, file);
  }
});
