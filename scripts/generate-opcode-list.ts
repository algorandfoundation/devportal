import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import Handlebars from 'handlebars';

// Shape of opcodes.json. Only the fields this script reads are typed; the rest
// pass through to the Handlebars template untouched.
interface OpcodeEntry {
  Name: string;
  [key: string]: unknown;
}

interface OpcodeData {
  Version: number;
  LatestReleasedVersion?: number;
  Ops: OpcodeEntry[];
}

/* ───────── helpers ───────── */

function htmlEscape(s = '') {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Escape for MDX text: angle brackets would start a JSX tag, braces an
// expression. The template is compiled with `noEscape: true`, so any field
// carrying free text from the langspec must go through this.
function mdxEscape(s = '') {
  return htmlEscape(s).replace(/{/g, '&#123;').replace(/}/g, '&#125;');
}

// Inline MDX-safe text (single line, no paragraph splitting)
Handlebars.registerHelper('mdxText', (s = '') => {
  return new Handlebars.SafeString(mdxEscape(s));
});

// Render arrays as comma-separated (used for Args/Returns simple cell rendering)
Handlebars.registerHelper('valueList', arr => {
  if (!Array.isArray(arr) || arr.length === 0) return '-';
  const html = arr.map(v => `${htmlEscape(v)}`).join(',');
  return new Handlebars.SafeString(html);
});

// 0x?? bytecode. Some opcodes (v13+) are multi-byte and arrive as an array,
// e.g. [212, 1] -> `0xd4 0x01`.
Handlebars.registerHelper('bytecode', n => {
  const toHex = (b: number) => `0x${Number(b).toString(16).padStart(2, '0')}`;
  if (Array.isArray(n)) return n.map(toHex).join(' ');
  return toHex(n ?? 0);
});

// Groups as backticked, comma-separated list
Handlebars.registerHelper('groupList', arr => {
  if (!Array.isArray(arr) || arr.length === 0) return '-';
  const escaped = arr.map(
    v => '`' + String(v).replace(/\\/g, '\\\\').replace(/`/g, '\\`') + '`',
  );
  return escaped.join(', ');
});

// Immediate parameters table (Name, Encoding, Comment)
Handlebars.registerHelper('immediateTable', arr => {
  if (!Array.isArray(arr) || arr.length === 0) return '';
  const rows = arr
    .map(it => {
      const name = htmlEscape(it?.Name ?? '-');
      const enc = htmlEscape(it?.Encoding ?? '-');
      const cmt = htmlEscape(it?.Comment ?? '-');
      return `<tr><td>${name}</td><td>${enc}</td><td>${cmt}</td></tr>`;
    })
    .join('');
  const html = `<table>
  <thead><tr><th>Name</th><th>Encoding</th><th>Description</th></tr></thead>
  <tbody>${rows}</tbody>
</table>`;
  return new Handlebars.SafeString(html);
});

// Field Reference table (Index, Name, Type columns), built from ArgDetails.
// Index is the field's ByteEncoding: the number that goes in the bytecode.
// It is NOT the row position. Upstream leaves fields out of some tables (for
// example txna lists only array fields), so the numbers can have gaps.
// Throws when it cannot number the fields (no ArgDetails, a field without an
// integer ByteEncoding, or ArgDetails and ArgEnum disagreeing), so such a
// langspec fails the build instead of printing wrong numbers. An opcode
// without ArgEnum gets no table at all; the page tests in
// tests/scripts/generate-opcode-list.test.ts catch a table that goes missing.
Handlebars.registerHelper('fieldDetailTable', (details, enumNames, opName) => {
  const names = Array.isArray(enumNames) ? enumNames : [];
  if (names.length === 0) return '';
  // No ArgDetails means no field numbers. Stop rather than print row
  // positions (the original bug). Langspecs older than go-algorand v5.0.0
  // have this shape.
  if (!Array.isArray(details) || details.length === 0) {
    throw new Error(
      `${opName}: has ArgEnum but no ArgDetails, so no field numbers ` +
        '(langspecs from go-algorand before v5.0.0 lack ArgDetails; ' +
        'refresh opcodes.json from a newer ref)',
    );
  }
  if (names.length !== details.length) {
    throw new Error(
      `${opName}: ArgDetails has ${details.length} fields but ArgEnum has ${names.length}`,
    );
  }
  const rows = details
    .map((d, i) => {
      if (d?.Name !== names[i]) {
        throw new Error(
          `${opName}: field ${i} is "${d?.Name}" in ArgDetails but "${names[i]}" in ArgEnum`,
        );
      }
      if (!Number.isInteger(d.ByteEncoding)) {
        throw new Error(
          `${opName}: field ${d.Name} has no integer ByteEncoding ` +
            `(got ${JSON.stringify(d.ByteEncoding)})`,
        );
      }
      const type = d.Type || '-';
      return `<tr><td>${d.ByteEncoding}</td><td>${mdxEscape(d.Name)}</td><td>${mdxEscape(type)}</td></tr>`;
    })
    .join('');
  const html = `<table>
  <thead><tr><th>Index</th><th>Name</th><th>Type</th></tr></thead>
  <tbody>${rows}</tbody>
</table>`;
  return new Handlebars.SafeString(html);
});

// For data attributes
Handlebars.registerHelper('csv', arr => {
  if (!Array.isArray(arr) || arr.length === 0) return '';
  return arr.map(v => String(v).replace(/"/g, '&quot;')).join(',');
});

// Heading text safe for MDX (escapes &, <, >, {, })
Handlebars.registerHelper('headingText', (s = '') => {
  const t = String(s);
  const escaped = t
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/{/g, '&#123;')
    .replace(/}/g, '&#125;');
  return new Handlebars.SafeString(escaped);
});

// Hidden metadata span (straight quotes, escaped attrs)
Handlebars.registerHelper('metaTag', (name, introducedVersion, groups) => {
  const esc = (x = '') =>
    String(x)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  const v = introducedVersion != null ? `v${introducedVersion}` : '';
  const g = Array.isArray(groups) ? groups.join(',') : '';
  return new Handlebars.SafeString(
    `<span class="opcode-meta" data-name="${esc(name)}" data-version="${esc(v)}" data-groups="${esc(g)}" hidden aria-hidden="true"></span>`,
  );
});

// Escape for MDX text (&, <, >, {, }) and return **Markdown** paragraphs (no <p> tags)
Handlebars.registerHelper('mdxParagraphs', (s = '') => {
  const mdxEscape = (str: string) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/{/g, '&#123;')
      .replace(/}/g, '&#125;');

  const parts = String(s).split(/\r?\n\r?\n/); // split paragraphs by blank line
  const out = parts
    .map(p => mdxEscape(p).replace(/\r?\n/g, '<br />'))
    .join('\n\n'); // inline breaks
  return new Handlebars.SafeString(out);
});

/* ───────── TEAL syntax highlighting ───────── */

const TEAL_SYNTAX_PATH = 'src/utils/teal-syntax.json';

/** Marks the one grammar pattern this script owns. Everything else is hand-written. */
export const GENERATED_OPCODES_COMMENT =
  'GENERATED by scripts/generate-opcode-list.ts from opcodes.json: opcodes not covered by the hand-written groups above. Do not edit.';

interface TealPattern {
  name?: string;
  match?: string;
  comment?: string;
  [key: string]: unknown;
}

interface TealGrammar {
  repository: { keywords: { patterns: TealPattern[] } };
  [key: string]: unknown;
}

/**
 * Add a pattern covering every opcode in the dataset that the hand-written
 * grammar does not already highlight, so new AVM opcodes are highlighted as
 * soon as the opcode dataset is refreshed instead of when someone remembers
 * to edit the grammar.
 *
 * Only word-like names are considered: operator opcodes such as `b+` and `>=`
 * are already handled by the hand-written operator group.
 * Returns true when the grammar was changed.
 */
export function syncTealGrammar(
  grammar: TealGrammar,
  opcodeNames: string[],
): boolean {
  const patterns = grammar.repository.keywords.patterns;
  const handWritten = patterns.filter(
    p => p.comment !== GENERATED_OPCODES_COMMENT,
  );

  const isCovered = (name: string) =>
    handWritten.some(
      p => p.match && new RegExp(`(?<![A-Za-z0-9_])${name}(?![A-Za-z0-9_])`).test(p.match),
    );

  const missing = opcodeNames
    .filter(name => /^[a-z][a-z0-9_]*$/.test(name))
    .filter(name => !isCovered(name))
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

  const next: TealPattern[] = [...handWritten];
  if (missing.length > 0) {
    next.push({
      comment: GENERATED_OPCODES_COMMENT,
      name: 'keyword.other.unit.teal',
      match: `\\b(${missing.join('|')})\\b`,
    });
  }

  const changed = JSON.stringify(next) !== JSON.stringify(patterns);
  grammar.repository.keywords.patterns = next;
  return changed;
}

async function syncTealSyntaxFile(opcodeNames: string[]) {
  const path = resolve(TEAL_SYNTAX_PATH);
  const grammar = JSON.parse(await readFile(path, 'utf8')) as TealGrammar;
  if (syncTealGrammar(grammar, opcodeNames)) {
    await writeFile(path, JSON.stringify(grammar, null, 2) + '\n', 'utf8');
    console.log('Wrote', TEAL_SYNTAX_PATH);
  }
}

/* ───────── render ───────── */

/**
 * Render `opcodes.mdx` from the committed `opcodes.json` dataset.
 * Exported so `update-opcodes.ts` can regenerate the page in-process after a
 * fetch, and also run standalone (predev/prebuild).
 */
export async function render() {
  const templatePath = resolve('templates/opcodes.md.hbs');
  const dataPath = resolve(
    'src/content/docs/reference/algorand-teal/opcodes.json',
  );
  const outPath = 'src/content/docs/reference/algorand-teal/opcodes.mdx';

  const [tplSrc, dataSrc] = await Promise.all([
    readFile(templatePath, 'utf8'),
    readFile(dataPath, 'utf8'),
  ]);

  const template = Handlebars.compile(tplSrc, { noEscape: true });
  const data = JSON.parse(dataSrc) as OpcodeData;

  // Dataset version comes from go-algorand master; LatestReleasedVersion is the
  // highest AVM version in the latest stable release (written by update-opcodes.ts).
  const datasetVersion = data.Version;
  const latestReleasedVersion = data.LatestReleasedVersion ?? datasetVersion;

  const opcodes = data.Ops;
  // Sort by UTF-16 code unit, not localeCompare: locale collation is ICU-version
  // dependent, so a CI Node upgrade could silently reorder the entire generated
  // file. A code-unit comparator is stable across environments.
  opcodes.sort((a, b) => (a.Name < b.Name ? -1 : a.Name > b.Name ? 1 : 0));

  const page = template({ opcodes, datasetVersion, latestReleasedVersion });

  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, page.endsWith('\n') ? page : page + '\n', 'utf8');
  console.log('Wrote', outPath);

  await syncTealSyntaxFile(opcodes.map(op => op.Name));
}

// Run only when invoked directly (not when imported by update-opcodes.ts).
if (
  process.argv[1] &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1])
) {
  render().catch(err => {
    console.error('[generate-opcode-list] Failed:', err);
    process.exit(1);
  });
}
