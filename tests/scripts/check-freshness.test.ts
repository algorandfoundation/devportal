import { describe, expect, it } from 'vitest';
import {
  GRACE_DAYS,
  evaluate,
  evaluateBranch,
  listVariants,
} from '../../scripts/check-freshness.js';
import type { ImportManifest } from '../../imports/manifest.js';

const now = new Date('2026-11-24T00:00:00Z');
const daysAgo = (n: number) =>
  new Date(now.getTime() - n * 86_400_000).toISOString();

describe('evaluate (release bundles)', () => {
  const variant = {
    key: 'docs/mylib/typescript/latest',
    repo: 'algorandfoundation/mylib',
  };

  const importedFrom = (releaseTag: string): ImportManifest => ({
    [variant.key]: {
      repo: variant.repo,
      releaseTag,
      ref: null,
      builtAt: null,
      assetUpdatedAt: '2026-03-28T02:00:00Z',
      importedAt: '2026-03-29T00:00:00.000Z',
    },
  });
  const release = (tag: string, publishedDaysAgo: number, hasDocsBundle = true) => ({
    tag,
    publishedAt: daysAgo(publishedDaysAgo),
    hasDocsBundle,
  });

  it('is ok when the portal shows the latest stable release', () => {
    const f = evaluate(variant, importedFrom('v2.0.0'), release('v2.0.0', 90), now);
    expect(f.level).toBe('ok');
  });

  it('tolerates a release newer than the grace period allows the import to lag', () => {
    const f = evaluate(variant, importedFrom('v1.9.0'), release('v2.0.0', GRACE_DAYS - 1), now);
    expect(f.level).toBe('ok');
  });

  it('is stale when a release with a docs bundle is older than the grace period', () => {
    const f = evaluate(variant, importedFrom('v1.9.0'), release('v2.0.0', GRACE_DAYS + 1), now);
    expect(f.level).toBe('stale');
    expect(f.message).toContain('v1.9.0');
    expect(f.message).toContain('v2.0.0');
  });

  it('is stale when an unreleased build can now be replaced by a release', () => {
    const f = evaluate(variant, importedFrom('docs-latest'), release('v2.0.0', 30), now);
    expect(f.level).toBe('stale');
    expect(f.message).toContain('unreleased build');
  });

  it('is stale when a variant has never been recorded', () => {
    expect(evaluate(variant, {}, release('v2.0.0', 30), now).level).toBe('stale');
  });

  it('is only a notice when the latest release has nothing to import', () => {
    // Not actionable from this repo, so it must not fail the scheduled check.
    const f = evaluate(variant, importedFrom('docs-latest'), release('v2.0.0', 300, false), now);
    expect(f.level).toBe('notice');
  });
});

describe('evaluateBranch (branch imports)', () => {
  const key = 'algorandfoundation/arcs@devportal';

  it('is ok when the imported commit is the branch head', () => {
    const f = evaluateBranch(key, { lastCommitSha: 'aaa1111', lastImported: daysAgo(200) }, 'aaa1111', now);
    expect(f.level).toBe('ok');
  });

  it('tolerates upstream moving within the grace period', () => {
    const f = evaluateBranch(key, { lastCommitSha: 'aaa1111', lastImported: daysAgo(GRACE_DAYS - 1) }, 'bbb2222', now);
    expect(f.level).toBe('ok');
  });

  it('is stale when upstream moved and the import is older than the grace period', () => {
    const f = evaluateBranch(key, { lastCommitSha: 'aaa1111', lastImported: daysAgo(GRACE_DAYS + 1) }, 'bbb2222', now);
    expect(f.level).toBe('stale');
  });

  it('is stale when the source was never imported', () => {
    expect(evaluateBranch(key, undefined, 'bbb2222', now).level).toBe('stale');
  });
});

describe('listVariants', () => {
  it('covers every release-bundle library the portal imports', () => {
    const variants = listVariants();
    const repos = variants.map(v => v.repo);
    expect(repos).toContain('algorandfoundation/algokit-utils-ts');
    expect(repos).toContain('algorandfoundation/puya');
    expect(new Set(variants.map(v => v.key)).size).toBe(variants.length);
  });
});
