#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const DEFAULT_REPO_ROOT = path.resolve(__dirname, '..');

export const CH_CODE_REGEX = /^[a-z0-9][a-z0-9_-]{2,47}$/;
export const FORBIDDEN_QUERY_KEYS = new Set([
  'email',
  'phone',
  'mobile',
  'token',
  'access_token',
  'api_key',
  'apikey',
  'password',
  'secret',
]);

export const BUDDHACHAT_HOSTS = new Set([
  'www.buddhachat.online',
  'buddhachat.online',
  'yuanhui.buddhachat.online',
  'wanxing.buddhachat.online',
]);

/**
 * Strip fenced code blocks and inline code spans before extracting Markdown links.
 */
export function stripMarkdownCode(markdown) {
  if (typeof markdown !== 'string') return '';
  // Remove fenced code blocks (``` or ~~~)
  const withoutFences = markdown.replace(/(^|\n)(```|~~~)[^\n]*\n[\s\S]*?\n\2[ \t]*(?=\n|$)/g, '$1');
  // Remove inline code spans (`...`)
  return withoutFences.replace(/`[^`\n]+`/g, '');
}

/**
 * Extract Markdown links [text](target) and bare https:// URLs outside code blocks.
 */
export function parseMarkdownLinks(markdown) {
  const cleaned = stripMarkdownCode(markdown);
  const links = [];
  const mdLinkRe = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  const withoutMdLinks = cleaned.replace(mdLinkRe, (_full, target) => {
    links.push({ kind: 'markdown', target });
    return ' ';
  });
  const bareUrlRe = /(^|[\s(>：:])((?:https?:\/\/)[^\s)<>"'\]，。；、]+)/g;
  let match;
  while ((match = bareUrlRe.exec(withoutMdLinks)) !== null) {
    const raw = match[2].replace(/[.,;:!?)]+$/, '');
    links.push({ kind: 'bare', target: raw });
  }
  return links;
}

/**
 * Validate ?ch= attribution channel code format.
 */
export function validateChCode(code) {
  if (typeof code !== 'string') return false;
  return CH_CODE_REGEX.test(code);
}

/**
 * Evaluate a URL for download attribution (?ch=) and PII safety rules.
 */
export function evaluateDownloadUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl.startsWith('http')) {
    return { valid: true, isDownload: false, hasCh: false, chValid: false, hasPii: false, reason: 'non-http' };
  }
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return { valid: false, isDownload: false, hasCh: false, chValid: false, hasPii: false, reason: 'invalid-url' };
  }

  let hasPii = false;
  for (const key of parsed.searchParams.keys()) {
    if (FORBIDDEN_QUERY_KEYS.has(key.toLowerCase())) {
      hasPii = true;
      break;
    }
  }

  const host = parsed.hostname.toLowerCase();
  const isOfficialHost = BUDDHACHAT_HOSTS.has(host);
  const isDownload = isOfficialHost && /^\/download(?:\/|$)/.test(parsed.pathname);
  const chValues = parsed.searchParams.getAll('ch');
  const hasCh = chValues.length > 0;
  const chValid = chValues.length === 1 && validateChCode(chValues[0]);

  if (hasPii) {
    return { valid: false, isDownload, hasCh, chValid, hasPii: true, reason: 'pii-query-param' };
  }
  if (hasCh && !chValid) {
    return { valid: false, isDownload, hasCh: true, chValid: false, hasPii: false, reason: 'invalid-ch-format' };
  }
  if (isDownload && !chValid) {
    return { valid: false, isDownload: true, hasCh, chValid: false, hasPii: false, reason: 'missing-download-ch' };
  }
  return { valid: true, isDownload, hasCh, chValid, hasPii: false, reason: 'ok' };
}

/**
 * Evaluate whether a curated guide/doc satisfies all 6 GEO/SEO readiness gates.
 */
export function evaluateGuideGates(features) {
  const f = features || {};
  const failed = [];
  if (!f.hasH1) failed.push('missing-h1');
  if (!f.hasAnswerFirst) failed.push('missing-answer-first');
  if (!f.hasCrossLinks) failed.push('missing-cross-links');
  if (!f.hasValidDownloadCh) failed.push('missing-valid-download-ch');
  if (!f.hasZeroBrokenLinks) failed.push('broken-relative-links');
  if (!f.isIndexedInReadme) failed.push('not-indexed-in-readme');
  return {
    passed: failed.length === 0,
    failed,
  };
}

/**
 * Knowledge Base Hub Lifecycle transition checker (for formal state-machine verification).
 */
export const LIFECYCLE_STATES = ['DRAFT', 'VALIDATED', 'PR_OPENED', 'REVIEWED', 'MERGED'];
export const LIFECYCLE_ACTIONS = ['validate', 'edit', 'open_pr', 'codex_approve', 'merge', 'direct_push_main'];

export function transitionHubState(state, action) {
  switch (state) {
    case 'DRAFT':
      if (action === 'validate') return { ok: true, next: 'VALIDATED' };
      if (action === 'edit') return { ok: true, next: 'DRAFT' };
      return { ok: false, next: state, reason: `action ${action} forbidden in DRAFT` };
    case 'VALIDATED':
      if (action === 'open_pr') return { ok: true, next: 'PR_OPENED' };
      if (action === 'edit') return { ok: true, next: 'DRAFT' };
      if (action === 'validate') return { ok: true, next: 'VALIDATED' };
      return { ok: false, next: state, reason: `action ${action} forbidden in VALIDATED` };
    case 'PR_OPENED':
      if (action === 'codex_approve') return { ok: true, next: 'REVIEWED' };
      if (action === 'edit') return { ok: true, next: 'DRAFT' };
      return { ok: false, next: state, reason: `action ${action} forbidden in PR_OPENED` };
    case 'REVIEWED':
      if (action === 'merge') return { ok: true, next: 'MERGED' };
      if (action === 'edit') return { ok: true, next: 'DRAFT' };
      return { ok: false, next: state, reason: `action ${action} forbidden in REVIEWED` };
    case 'MERGED':
      if (action === 'edit') return { ok: true, next: 'DRAFT' };
      return { ok: false, next: state, reason: `action ${action} forbidden in MERGED` };
    default:
      return { ok: false, next: state, reason: 'unknown-state' };
  }
}

export const BLOCKED_D_GRADE_VIDEOS = [
  {
    id: 'UwWNDUfyxL9',
    requiredMarkers: ['先校对字幕再改', '严禁直接推流', '楞'],
  },
  {
    id: '9Gqlxd_VVRp',
    requiredMarkers: ['剥离或标注过期私信'],
  },
];

/**
 * Evaluate whether a blocked D-grade video entry satisfies all 4 safety gates.
 */
export function evaluateBlockedVideoGate(checks) {
  const c = checks || {};
  const failed = [];
  if (!c.uniqueId) failed.push('id-not-unique');
  if (!c.isDGrade) failed.push('rating-not-d-grade');
  if (!c.hasRemediation) failed.push('missing-remediation-boundary');
  if (!c.hasDraftBoundary) failed.push('missing-draft-boundary');
  return {
    passed: failed.length === 0,
    failed,
  };
}

/**
 * Validate video SEO/GEO rewrite pack content, including D-grade video locks
 * and pause-point boundaries. Pure function so negative mutation tests can invoke it directly.
 */
export function validateVideoPackContent(packText) {
  const errors = [];
  const hasDraftBoundary =
    typeof packText === 'string' &&
    packText.includes('本地待核草稿') &&
    packText.includes('严禁未经审批直接回写线上数据库或对外平台发布');

  if (!hasDraftBoundary) {
    errors.push('Video SEO/GEO pack missing local-draft-only boundary disclaimer');
  }
  if (!packText.includes('停顿点') || !packText.includes('负责人批准前不')) {
    errors.push('Video SEO/GEO pack missing drama pause-point safety boundary');
  }

  const requiredTemplates = [
    '法师开示问答',
    '佛经逐讲/解读',
    '修行方法与实操引导',
    '佛教文化短剧',
    '《每日一问》双语科普',
  ];
  for (const tpl of requiredTemplates) {
    if (!packText.includes(tpl)) {
      errors.push(`Video SEO/GEO pack missing content-type template: ${tpl}`);
    }
  }

  const numberedRows = (packText.match(/^\|\s*\*\*(?:0[1-9]|1[0-9]|20)\*\*\s*\|/gm) || []).length;
  if (numberedRows < 20) {
    errors.push(`Expected at least 20 video rewrite examples in pack, found ${numberedRows}`);
  }

  const videoChMatches = [...packText.matchAll(/\/download\?ch=([A-Za-z0-9_-]+)/g)].map(m => m[1]);
  if (videoChMatches.length < 20) {
    errors.push(`Expected at least 20 concrete ?ch= codes in video pack, found ${videoChMatches.length}`);
  }
  for (const code of videoChMatches) {
    if (!validateChCode(code)) {
      errors.push(`Invalid ?ch= code in video pack: ${code}`);
    }
  }

  // Enforce unique ID, D-grade lock, and remediation boundaries for blocked D-grade videos
  const lines = packText.split('\n');
  for (const spec of BLOCKED_D_GRADE_VIDEOS) {
    const matchingRows = lines.filter(
      line => line.trim().startsWith('|') && line.includes(`\`${spec.id}\``)
    );
    const uniqueId = matchingRows.length === 1;
    let isDGrade = false;
    let hasRemediation = false;
    if (uniqueId) {
      const cells = matchingRows[0].split('|').map(cell => cell.trim());
      // Table format: | # | 视频 ID / 链接 | 原标题 | 评级 | 核心诊断 | 改写后中文 | 英文 | 简介与备注 |
      const ratingCell = cells[4] || '';
      isDGrade = /^\*\*D\s*级\*\*$/.test(ratingCell);
      hasRemediation = spec.requiredMarkers.every(marker => matchingRows[0].includes(marker));
    }
    const gate = evaluateBlockedVideoGate({
      uniqueId,
      isDGrade,
      hasRemediation,
      hasDraftBoundary,
    });
    if (!gate.passed) {
      errors.push(`Blocked D-grade video ${spec.id} failed safety gate: ${gate.failed.join(', ')}`);
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    videoRewriteExamples: numberedRows,
    videoPackChCodes: videoChMatches.length,
  };
}

export function listMarkdownFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter(name => name.endsWith('.md'))
    .sort()
    .map(name => path.join(dirPath, name));
}

export function checkRelativeLinksInFile(filePath, repoRoot = DEFAULT_REPO_ROOT) {
  const content = fs.readFileSync(filePath, 'utf8');
  const links = parseMarkdownLinks(content);
  const broken = [];
  for (const link of links) {
    if (link.kind !== 'markdown') continue;
    const rawTarget = link.target;
    if (
      rawTarget.startsWith('http://') ||
      rawTarget.startsWith('https://') ||
      rawTarget.startsWith('mailto:') ||
      rawTarget.startsWith('#')
    ) {
      continue;
    }
    const cleanPath = rawTarget.split('#')[0].split('?')[0];
    if (!cleanPath) continue;
    const resolved = path.resolve(path.dirname(filePath), cleanPath);
    if (!resolved.startsWith(repoRoot) || !fs.existsSync(resolved)) {
      broken.push({ file: path.relative(repoRoot, filePath), target: rawTarget });
    }
  }
  return broken;
}

export function validateKnowledgeBase(repoRoot = DEFAULT_REPO_ROOT) {
  const errors = [];
  const stats = {};

  const zhFiles = listMarkdownFiles(path.join(repoRoot, 'topics/zh'));
  const enFiles = listMarkdownFiles(path.join(repoRoot, 'topics/en'));
  const qaFiles = listMarkdownFiles(path.join(repoRoot, 'qa-top50')).filter(
    p => path.basename(p) !== 'README.md'
  );
  const guideFiles = listMarkdownFiles(path.join(repoRoot, 'guides'));
  const docFiles = listMarkdownFiles(path.join(repoRoot, 'docs'));

  stats.zhTopics = zhFiles.length;
  stats.enTopics = enFiles.length;
  stats.qaTop50 = qaFiles.length;
  stats.guides = guideFiles.length;
  stats.docs = docFiles.length;

  // 1. Bilingual topic parity (64 zh == 64 en)
  const zhSlugs = new Set(zhFiles.map(p => path.basename(p)));
  const enSlugs = new Set(enFiles.map(p => path.basename(p)));
  if (zhSlugs.size !== 64 || enSlugs.size !== 64) {
    errors.push(`Expected 64 zh & 64 en topics, found zh=${zhSlugs.size}, en=${enSlugs.size}`);
  }
  for (const slug of zhSlugs) {
    if (!enSlugs.has(slug)) errors.push(`Missing English counterpart for topics/zh/${slug}`);
  }
  for (const slug of enSlugs) {
    if (!zhSlugs.has(slug)) errors.push(`Missing Chinese counterpart for topics/en/${slug}`);
  }

  // 2. Top 50 Q&A integrity
  if (qaFiles.length !== 50) {
    errors.push(`Expected 50 qa-top50 guides, found ${qaFiles.length}`);
  }

  // 3. Curated hub files & README indexing
  const readmePath = path.join(repoRoot, 'README.md');
  const readmeText = fs.readFileSync(readmePath, 'utf8');
  const curatedFiles = [readmePath, path.join(repoRoot, 'qa-top50/README.md'), ...guideFiles, ...docFiles];

  if (guideFiles.length < 3) {
    errors.push(`Expected at least 3 hub guides in guides/, found ${guideFiles.length}`);
  }
  if (docFiles.length < 2) {
    errors.push(`Expected at least 2 strategy/pack docs in docs/, found ${docFiles.length}`);
  }

  let totalChDownloadLinks = 0;
  for (const filePath of curatedFiles) {
    const rel = path.relative(repoRoot, filePath);
    const content = fs.readFileSync(filePath, 'utf8');
    const broken = checkRelativeLinksInFile(filePath, repoRoot);
    for (const b of broken) {
      errors.push(`Broken relative link in ${b.file}: ${b.target}`);
    }

    const links = parseMarkdownLinks(content);
    let fileValidDownloadCh = 0;
    let fileCrossLinks = 0;
    for (const link of links) {
      if (link.target.startsWith('http://') || link.target.startsWith('https://')) {
        const res = evaluateDownloadUrl(link.target);
        if (!res.valid) {
          errors.push(`Invalid URL policy in ${rel}: ${link.target} (${res.reason})`);
        }
        if (res.isDownload && res.chValid) {
          fileValidDownloadCh += 1;
          totalChDownloadLinks += 1;
        }
        if (link.target.includes('buddhachat.online/dharma') || link.target.includes('buddhachat.online/videos') || link.target.includes('buddhachat.online/sutra')) {
          fileCrossLinks += 1;
        }
      } else if (link.target.includes('topics/') || link.target.includes('qa-top50/') || link.target.includes('guides/') || link.target.includes('docs/')) {
        fileCrossLinks += 1;
      }
    }

    if (rel.startsWith('guides/') || rel.startsWith('docs/')) {
      const topLines = content.split('\n').slice(0, 20).join('\n');
      const hasH1 = /^#\s+\S+/m.test(topLines);
      const hasAnswerFirst = /^>\s+.*(核心直答|Answer-First)/m.test(topLines);
      const isIndexedInReadme = readmeText.includes(`./${rel}`);
      const gateResult = evaluateGuideGates({
        hasH1,
        hasAnswerFirst,
        hasCrossLinks: fileCrossLinks >= 2,
        hasValidDownloadCh: fileValidDownloadCh >= 1,
        hasZeroBrokenLinks: broken.length === 0,
        isIndexedInReadme,
      });
      if (!gateResult.passed) {
        errors.push(`Curated doc ${rel} failed readiness gates: ${gateResult.failed.join(', ')}`);
      }
    }
  }

  // 4. Video SEO/GEO pack domain checks (including D-grade video locks & pause-point boundary)
  const videoPackPath = path.join(repoRoot, 'docs/video-title-description-seo-geo-pack.md');
  if (!fs.existsSync(videoPackPath)) {
    errors.push('Missing docs/video-title-description-seo-geo-pack.md');
  } else {
    const packText = fs.readFileSync(videoPackPath, 'utf8');
    const packRes = validateVideoPackContent(packText);
    stats.videoRewriteExamples = packRes.videoRewriteExamples;
    stats.videoPackChCodes = packRes.videoPackChCodes;
    errors.push(...packRes.errors);
  }

  stats.totalChDownloadLinks = totalChDownloadLinks;
  return { ok: errors.length === 0, errors, stats };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const result = validateKnowledgeBase(DEFAULT_REPO_ROOT);
  console.log(JSON.stringify(result, null, 2));
  if (!result.ok) {
    process.exit(1);
  }
}
