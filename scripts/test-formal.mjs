#!/usr/bin/env node
/**
 * Bounded Exhaustive Formal Verification Suite (--check formal)
 *
 * Explicit Bounded Verification Scope:
 * 1. URL Policy Decision Table: Exhaustive Cartesian enumeration over
 *    4 hosts × 3 paths × 4 ch-states × 2 PII-states × 2 fragment-states = 192 states,
 *    proving 100% equivalence between formal predicate specUrlValid(state) and evaluateDownloadUrl().
 * 2. Document Readiness Boolean Lattice: Exhaustive enumeration over all 2^6 = 64
 *    boolean gate vectors proving soundness & completeness of evaluateGuideGates() (zero bypass).
 * 3. Hub Lifecycle State Machine: Exhaustive BFS reachability check over all
 *    5 states × 6 actions = 30 transitions (depth ≤ 5), proving safety invariant:
 *    MERGED is unreachable without passing both VALIDATED and REVIEWED, and direct_push_main
 *    is forbidden in every state.
 * 4. Blocked D-Grade Video Safety Gate Lattice: Exhaustive enumeration over all
 *    2^4 = 16 boolean gate combinations proving zero bypass for D-grade video holds.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  LIFECYCLE_ACTIONS,
  LIFECYCLE_STATES,
  evaluateBlockedVideoGate,
  evaluateDownloadUrl,
  evaluateGuideGates,
  transitionHubState,
} from './validate-knowledge-base.mjs';

test('FORMAL-1 (Bounded Scope: 192 URL equivalence classes): evaluateDownloadUrl matches formal policy predicate', () => {
  const hosts = [
    { host: 'www.buddhachat.online', official: true },
    { host: 'buddhachat.online', official: true },
    { host: 'yuanhui.buddhachat.online', official: true },
    { host: 'example.org', official: false },
  ];
  const paths = [
    { path: '/download', download: true },
    { path: '/download/ios', download: true },
    { path: '/dharma/xinjing/', download: false },
  ];
  const chStates = [
    { kind: 'none', query: '', present: false, valid: false },
    { kind: 'valid', query: 'ch=gh-knowledge-hub', present: true, valid: true },
    { kind: 'invalid', query: 'ch=BAD+SPACE', present: true, valid: false },
    { kind: 'duplicate', query: 'ch=gh-one&ch=gh-two', present: true, valid: false },
  ];
  const piiStates = [
    { hasPii: false, query: '' },
    { hasPii: true, query: 'email=test@example.com' },
  ];
  const fragStates = ['', '#cta'];

  let checked = 0;
  for (const h of hosts) {
    for (const p of paths) {
      for (const c of chStates) {
        for (const pii of piiStates) {
          for (const frag of fragStates) {
            const parts = [c.query, pii.query].filter(Boolean);
            const url = `https://${h.host}${p.path}${parts.length ? `?${parts.join('&')}` : ''}${frag}`;

            // Formal specification predicate:
            const isOfficialDownload = h.official && p.download;
            const specValid =
              !pii.hasPii &&
              (!c.present || c.valid) &&
              (!isOfficialDownload || c.valid);

            const impl = evaluateDownloadUrl(url);
            assert.equal(
              impl.valid,
              specValid,
              `Mismatch on state ${url}: spec=${specValid}, impl=${JSON.stringify(impl)}`
            );
            assert.equal(impl.isDownload, isOfficialDownload);
            assert.equal(impl.hasPii, pii.hasPii);
            checked += 1;
          }
        }
      }
    }
  }
  assert.equal(checked, 192);
});

test('FORMAL-2 (Bounded Scope: 2^6 = 64 boolean gate lattice): evaluateGuideGates has zero bypass', () => {
  let checked = 0;
  for (let mask = 0; mask < 64; mask++) {
    const vec = {
      hasH1: Boolean(mask & 1),
      hasAnswerFirst: Boolean(mask & 2),
      hasCrossLinks: Boolean(mask & 4),
      hasValidDownloadCh: Boolean(mask & 8),
      hasZeroBrokenLinks: Boolean(mask & 16),
      isIndexedInReadme: Boolean(mask & 32),
    };
    const specPass = mask === 63;
    const impl = evaluateGuideGates(vec);
    assert.equal(impl.passed, specPass, `Gate lattice mismatch for mask=${mask}: ${JSON.stringify(impl)}`);
    if (!specPass) {
      assert.ok(impl.failed.length >= 1);
    } else {
      assert.equal(impl.failed.length, 0);
    }
    checked += 1;
  }
  assert.equal(checked, 64);
});

test('FORMAL-3 (Bounded Scope: 5 states × 6 actions = 30 transitions, BFS depth ≤ 5): Lifecycle safety invariant', () => {
  // 1. direct_push_main is forbidden in EVERY state
  let transitionsChecked = 0;
  for (const state of LIFECYCLE_STATES) {
    for (const action of LIFECYCLE_ACTIONS) {
      const res = transitionHubState(state, action);
      if (action === 'direct_push_main') {
        assert.equal(res.ok, false, `direct_push_main must be forbidden in state ${state}`);
      }
      transitionsChecked += 1;
    }
  }
  assert.equal(transitionsChecked, 30);

  // 2. Exhaustive BFS over all traces up to depth 5 starting from DRAFT:
  //    every trace reaching MERGED MUST have visited VALIDATED and REVIEWED in order since last edit.
  const queue = [{ state: 'DRAFT', seenValidated: false, seenReviewed: false, trace: ['DRAFT'] }];
  let reachedMerged = 0;

  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur.state === 'MERGED') {
      assert.equal(
        cur.seenValidated && cur.seenReviewed,
        true,
        `Safety violation! Reached MERGED without validation+review: ${cur.trace.join(' -> ')}`
      );
      reachedMerged += 1;
      continue;
    }
    if (cur.trace.length > 5) continue;

    for (const action of LIFECYCLE_ACTIONS) {
      const res = transitionHubState(cur.state, action);
      if (!res.ok) continue;
      const reset = action === 'edit';
      queue.push({
        state: res.next,
        seenValidated: reset ? false : cur.seenValidated || res.next === 'VALIDATED',
        seenReviewed: reset ? false : cur.seenReviewed || res.next === 'REVIEWED',
        trace: [...cur.trace, `${action}:${res.next}`],
      });
    }
  }
  assert.ok(reachedMerged >= 1, 'Expected at least one valid trace reaching MERGED');
});

test('FORMAL-4 (Bounded Scope: 2^4 = 16 D-grade safety gate lattice): evaluateBlockedVideoGate has zero bypass', () => {
  let checked = 0;
  for (let mask = 0; mask < 16; mask++) {
    const checks = {
      uniqueId: Boolean(mask & 1),
      isDGrade: Boolean(mask & 2),
      hasRemediation: Boolean(mask & 4),
      hasDraftBoundary: Boolean(mask & 8),
    };
    const specPass = mask === 15;
    const impl = evaluateBlockedVideoGate(checks);
    assert.equal(impl.passed, specPass, `D-grade gate mismatch for mask=${mask}: ${JSON.stringify(impl)}`);
    if (!specPass) {
      assert.ok(impl.failed.length >= 1);
    } else {
      assert.equal(impl.failed.length, 0);
    }
    checked += 1;
  }
  assert.equal(checked, 16);
});
