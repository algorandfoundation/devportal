import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import icon from 'astro-icon';
import d2 from 'astro-d2';
import rehypeExternalLinks from 'rehype-external-links';
import { resolve } from 'path';
import starlightImageZoom from 'starlight-image-zoom';
import starlightLinksValidator from 'starlight-links-validator';
import rehypeAstroRelativeMarkdownLinks from 'astro-rehype-relative-markdown-links';
import tailwindcss from '@tailwindcss/vite';
import starlightLlmsTxt from 'starlight-llms-txt';
import starlightAutoSidebar from 'starlight-auto-sidebar';
import starlightOpenAPI, { createOpenAPISidebarGroup } from 'starlight-openapi';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import { buildAllLibrarySidebarEntries } from './imports/sidebar.js';
import { LIBRARY_CONFIGS } from './imports/configs/index.js';

const algodAPIDocsSidebarGroup = createOpenAPISidebarGroup();
const indexerAPIDocsSidebarGroup = createOpenAPISidebarGroup();
const kmdAPIDocsSidebarGroup = createOpenAPISidebarGroup();

export default defineConfig({
  site: 'https://dev.algorand.co',
  description:
    'The Algorand Developer Portal is the go-to resource for developers building on Algorand.',
  output: 'static',
  // The site has no landing page: the root URL sends visitors straight into the
  // docs, starting at the first sidebar entry.
  redirects: {
    '/': '/getting-started/portal-guide/',
    // Library guide pages that upstream moved or removed (November 2026
    // import). AlgoKit Utils TS reorganised `concepts/*` into `capabilities/*`.
    '/docs/algokit-utils/typescript/latest/concepts/core/account/': '/docs/algokit-utils/typescript/latest/capabilities/account/',
    '/docs/algokit-utils/typescript/latest/concepts/core/algorand-client/': '/docs/algokit-utils/typescript/latest/capabilities/algorand-client/',
    '/docs/algokit-utils/typescript/latest/concepts/core/amount/': '/docs/algokit-utils/typescript/latest/capabilities/amount/',
    '/docs/algokit-utils/typescript/latest/concepts/core/client/': '/docs/algokit-utils/typescript/latest/capabilities/client/',
    '/docs/algokit-utils/typescript/latest/concepts/core/transaction/': '/docs/algokit-utils/typescript/latest/capabilities/transaction/',
    '/docs/algokit-utils/typescript/latest/concepts/building/app-client/': '/docs/algokit-utils/typescript/latest/capabilities/app-client/',
    '/docs/algokit-utils/typescript/latest/concepts/building/app-deploy/': '/docs/algokit-utils/typescript/latest/capabilities/app-deploy/',
    '/docs/algokit-utils/typescript/latest/concepts/building/app/': '/docs/algokit-utils/typescript/latest/capabilities/app/',
    '/docs/algokit-utils/typescript/latest/concepts/building/asset/': '/docs/algokit-utils/typescript/latest/capabilities/asset/',
    '/docs/algokit-utils/typescript/latest/concepts/building/testing/': '/docs/algokit-utils/typescript/latest/capabilities/testing/',
    '/docs/algokit-utils/typescript/latest/concepts/building/transfer/': '/docs/algokit-utils/typescript/latest/capabilities/transfer/',
    '/docs/algokit-utils/typescript/latest/concepts/building/typed-app-clients/': '/docs/algokit-utils/typescript/latest/capabilities/typed-app-clients/',
    '/docs/algokit-utils/typescript/latest/concepts/advanced/debugging/': '/docs/algokit-utils/typescript/latest/capabilities/debugging/',
    '/docs/algokit-utils/typescript/latest/concepts/advanced/dispenser-client/': '/docs/algokit-utils/typescript/latest/capabilities/dispenser-client/',
    '/docs/algokit-utils/typescript/latest/concepts/advanced/event-emitter/': '/docs/algokit-utils/typescript/latest/capabilities/event-emitter/',
    '/docs/algokit-utils/typescript/latest/concepts/advanced/indexer/': '/docs/algokit-utils/typescript/latest/capabilities/indexer/',
    '/docs/algokit-utils/typescript/latest/concepts/advanced/transaction-composer/': '/docs/algokit-utils/typescript/latest/capabilities/transaction-composer/',
    '/docs/algokit-utils/typescript/latest/concepts/advanced/modular-imports/': '/docs/algokit-utils/typescript/latest/',
    '/docs/algokit-utils/typescript/latest/tutorials/': '/docs/algokit-utils/typescript/latest/',
    '/docs/algokit-utils/typescript/latest/tutorials/quick-start/': '/docs/algokit-utils/typescript/latest/',
    '/docs/algokit-utils/typescript/latest/migration/v9-to-v10-migration/': '/docs/algokit-utils/typescript/latest/',
    '/docs/algokit-utils/typescript/latest/examples/': '/docs/algokit-utils/typescript/latest/',
    '/docs/algokit-utils/python/latest/examples/': '/docs/algokit-utils/python/latest/',
    '/docs/algokit-subscriber/python/latest/examples/': '/docs/algokit-subscriber/python/latest/',
    '/docs/algokit-subscriber/typescript/latest/migration/v4-migration/': '/docs/algokit-subscriber/typescript/latest/',
    // Algorand Python guides moved when the docs switched to the puya release
    // bundle, and the old duplicate under /algokit/languages/python/ was removed.
    '/docs/algorand-python/python/latest/guides/overview/': '/docs/algorand-python/python/latest/',
    '/docs/algorand-python/python/latest/guides/language-guide/': '/docs/algorand-python/python/latest/language-guide/',
    '/docs/algorand-python/python/latest/guides/compiler/': '/docs/algorand-python/python/latest/compiler/',
    '/docs/algorand-python/python/latest/guides/principles/': '/docs/algorand-python/python/latest/reference/principles/',
    '/docs/algorand-python/python/latest/guides/lg-arc28/': '/docs/algorand-python/python/latest/language-guide/arc28/',
    '/docs/algorand-python/python/latest/guides/lg-arc4/': '/docs/algorand-python/python/latest/language-guide/arc4/',
    '/docs/algorand-python/python/latest/guides/lg-builtins/': '/docs/algorand-python/python/latest/language-guide/builtins/',
    '/docs/algorand-python/python/latest/guides/lg-calling-apps/': '/docs/algorand-python/python/latest/language-guide/calling-apps/',
    '/docs/algorand-python/python/latest/guides/lg-compile/': '/docs/algorand-python/python/latest/language-guide/compile/',
    '/docs/algorand-python/python/latest/guides/lg-control/': '/docs/algorand-python/python/latest/language-guide/control/',
    '/docs/algorand-python/python/latest/guides/lg-data-structures/': '/docs/algorand-python/python/latest/language-guide/data-structures/',
    '/docs/algorand-python/python/latest/guides/lg-errors/': '/docs/algorand-python/python/latest/language-guide/errors/',
    '/docs/algorand-python/python/latest/guides/lg-logs/': '/docs/algorand-python/python/latest/language-guide/logs/',
    '/docs/algorand-python/python/latest/guides/lg-migration-4-5/': '/docs/algorand-python/python/latest/language-guide/migration-4-5/',
    '/docs/algorand-python/python/latest/guides/lg-modules/': '/docs/algorand-python/python/latest/language-guide/modules/',
    '/docs/algorand-python/python/latest/guides/lg-opcode-budget/': '/docs/algorand-python/python/latest/language-guide/opcode-budget/',
    '/docs/algorand-python/python/latest/guides/lg-ops/': '/docs/algorand-python/python/latest/language-guide/ops/',
    '/docs/algorand-python/python/latest/guides/lg-storage/': '/docs/algorand-python/python/latest/language-guide/storage/',
    '/docs/algorand-python/python/latest/guides/lg-structure/': '/docs/algorand-python/python/latest/language-guide/structure/',
    '/docs/algorand-python/python/latest/guides/lg-transactions/': '/docs/algorand-python/python/latest/language-guide/transactions/',
    '/docs/algorand-python/python/latest/guides/lg-types/': '/docs/algorand-python/python/latest/language-guide/types/',
    '/docs/algorand-python/python/latest/guides/lg-unsupported-python-features/': '/docs/algorand-python/python/latest/language-guide/unsupported-python-features/',
    '/algokit/languages/python/overview/': '/docs/algorand-python/python/latest/',
    '/algokit/languages/python/language-guide/': '/docs/algorand-python/python/latest/language-guide/',
    '/algokit/languages/python/compiler/': '/docs/algorand-python/python/latest/compiler/',
    '/algokit/languages/python/principles/': '/docs/algorand-python/python/latest/reference/principles/',
    '/algokit/languages/python/lg-arc28/': '/docs/algorand-python/python/latest/language-guide/arc28/',
    '/algokit/languages/python/lg-arc4/': '/docs/algorand-python/python/latest/language-guide/arc4/',
    '/algokit/languages/python/lg-builtins/': '/docs/algorand-python/python/latest/language-guide/builtins/',
    '/algokit/languages/python/lg-calling-apps/': '/docs/algorand-python/python/latest/language-guide/calling-apps/',
    '/algokit/languages/python/lg-compile/': '/docs/algorand-python/python/latest/language-guide/compile/',
    '/algokit/languages/python/lg-control/': '/docs/algorand-python/python/latest/language-guide/control/',
    '/algokit/languages/python/lg-data-structures/': '/docs/algorand-python/python/latest/language-guide/data-structures/',
    '/algokit/languages/python/lg-errors/': '/docs/algorand-python/python/latest/language-guide/errors/',
    '/algokit/languages/python/lg-logs/': '/docs/algorand-python/python/latest/language-guide/logs/',
    '/algokit/languages/python/lg-migration-4-5/': '/docs/algorand-python/python/latest/language-guide/migration-4-5/',
    '/algokit/languages/python/lg-modules/': '/docs/algorand-python/python/latest/language-guide/modules/',
    '/algokit/languages/python/lg-opcode-budget/': '/docs/algorand-python/python/latest/language-guide/opcode-budget/',
    '/algokit/languages/python/lg-ops/': '/docs/algorand-python/python/latest/language-guide/ops/',
    '/algokit/languages/python/lg-storage/': '/docs/algorand-python/python/latest/language-guide/storage/',
    '/algokit/languages/python/lg-structure/': '/docs/algorand-python/python/latest/language-guide/structure/',
    '/algokit/languages/python/lg-transactions/': '/docs/algorand-python/python/latest/language-guide/transactions/',
    '/algokit/languages/python/lg-types/': '/docs/algorand-python/python/latest/language-guide/types/',
    '/algokit/languages/python/lg-unsupported-python-features/': '/docs/algorand-python/python/latest/language-guide/unsupported-python-features/',
  },
  integrations: [
    starlight({
      title: 'Algorand Developer Portal',
      plugins: [
        starlightImageZoom(),
        starlightLinksValidator({
          errorOnRelativeLinks: true,
          errorOnInvalidHashes: false,
          errorOnLocalLinks: false,
          exclude: ({ link, slug }) => {
            // --- Page-level excludes (all links on these pages) ---
            if (slug.startsWith('reference/rest-api/')) return true;
            if (slug.startsWith('reference/sdk/')) return true;

            // --- Link-level excludes (imported content artifacts) ---

            // Empty links from Sphinx/MkDocs conversion: [text]()
            if (!link || link.trim() === '') return true;

            // TypeDoc HTML cross-refs and source file refs
            if (/\.html(#|$)/.test(link)) return true;
            if (link.startsWith('src/')) return true;
            if (link.includes('-internal-')) return true;

            // Internal repo paths (not site pages)
            if (link.startsWith('docs/markdown/autoapi/')) return true;
            if (link.startsWith('docs/architecture-decisions/')) return true;
            if (link.startsWith('docs/abi-routing')) return true;
            if (link.startsWith('docs/_build/')) return true;
            if (/(?:^|\/)README(#|$)/.test(link)) return true;

            // Malformed markdown links: [https://...](https://...)
            if (link.startsWith('[http')) return true;

            // External spec reference in opcodes page
            if (link === 'jsonspec.md') return true;

            // Links TO OpenAPI-generated pages (hashes can't be validated)
            if (link.startsWith('/reference/rest-api/')) return true;

            // TypeDoc code module refs in imported guides
            if (link.includes('/code/modules/')) return true;

            // Subscriber docs — heavily cross-linked imported pages
            if (
              slug.startsWith('algokit/subscriber/') ||
              slug.startsWith('docs/algokit-subscriber/')
            )
              return true;

            // Unit-testing docs — references unimported sibling pages
            if (slug.startsWith('algokit/unit-testing/')) return true;

            // All imported library docs under src/content/docs/docs/
            if (slug.startsWith('docs/')) return true;

            // ARC standards — cross-references between ARC spec pages
            if (slug.startsWith('arc-standards/') && /^\.\/arc-\d+/.test(link)) return true;

            return false;
          },
        }),
        starlightLlmsTxt({
          minify: {
            customSelectors: [':any-link'],
          },
          customSets: [
            {
              label: 'Reference',
              description: 'Algorand Developer Portal - Reference Docs',
              paths: ['reference/**'],
            },
            {
              label: 'Typescript - Reference',
              description: 'Algorand Developer Portal - Typescript Reference Docs',
              paths: ['docs/algorand-typescript/typescript/latest/api/**'],
            },
            {
              label: 'Python - Reference',
              description: 'Algorand Developer Portal - Python Reference Docs',
              paths: ['docs/algorand-python/python/latest/api/**'],
            },
            {
              label: 'Typescript',
              description: 'Algorand Developer Portal - Typescript Docs',
              paths: ['docs/algorand-typescript/typescript/latest/**'],
            },
            {
              label: 'Python',
              description: 'Algorand Developer Portal - Python Docs',
              paths: ['docs/algorand-python/python/latest/**'],
            },
          ],
        }),
        starlightAutoSidebar(),
        starlightOpenAPI([
          {
            base: 'reference/rest-api/algod',
            schema:
              'https://raw.githubusercontent.com/algorand/go-algorand/refs/heads/master/daemon/algod/api/algod.oas3.yml',
            sidebar: {
              label: 'algod',
              group: algodAPIDocsSidebarGroup,
              operations: { badges: false, labels: 'operationId', sort: 'alphabetical' },
              tags: { sort: 'alphabetical' },
            },
          },
          {
            base: 'reference/rest-api/indexer',
            schema:
              'https://raw.githubusercontent.com/algorand/indexer/refs/heads/main/api/indexer.oas3.yml',
            sidebar: {
              label: 'indexer',
              group: indexerAPIDocsSidebarGroup,
              operations: { badges: false, labels: 'operationId', sort: 'alphabetical' },
              tags: { sort: 'alphabetical' },
            },
          },
          {
            base: 'reference/rest-api/kmd',
            schema:
              'https://raw.githubusercontent.com/algorand/go-algorand/ad578576ab5f5bfe58a590164903617ecef379e4/daemon/kmd/api/swagger.json',
            sidebar: {
              label: 'kmd',
              group: kmdAPIDocsSidebarGroup,
              operations: { badges: false, labels: 'operationId', sort: 'alphabetical' },
              tags: { sort: 'alphabetical' },
            },
          },
        ]),
      ],
      head: [
        {
          tag: 'script',
          attrs: {
            src: 'https://plausible.io/js/pa-LzVeE3NPLc74nQKRGDgxI.js',
            defer: true,
          },
        },
        {
          tag: 'script',
          content: `window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()`,
        },
        {
          tag: 'script',
          content: `(function(){let k=window.Kapa;if(!k){let i=function(){i.c(arguments);};i.q=[];i.c=function(args){i.q.push(args);};window.Kapa=i;}})();`,
        },
        {
          tag: 'script',
          attrs: {
            src: 'https://widget.kapa.ai/kapa-widget.bundle.js',
            defer: true,
            'data-website-id': '6e799942-b20a-4203-8103-93582a2611e1',
            'data-button-hide': 'true',
            'data-project-name': 'Algorand',
            'data-color-scheme-selector': "[data-theme='dark']",
            'data-project-color': '#99A1A7',
            'data-project-color-dark': '#aeb6bc',
            'data-font-family': 'Inter, sans-serif',
            'data-modal-title': 'Ask AI',
            'data-modal-header-background-color': '#17cac6',
            'data-modal-header-background-color-dark': '#0f9d9a',
            'data-modal-title-color': '#ffffff',
            'data-modal-body-background-color': '#f6f6f6',
            'data-modal-body-background-color-dark': '#001324',
            'data-text-color-dark': '#ffffff',
            'data-kapa-branding-color': '#99A1A7',
            'data-kapa-branding-color-dark': '#ffffff',
            'data-captcha-disclaimer-color': '#99A1A7',
            'data-captcha-disclaimer-color-dark': '#ffffff',
            'data-modal-close-button-color-dark': '#ffffff',
            'data-project-logo': '/algorand-logo.png',
            'data-mcp-enabled': 'true',
            'data-mcp-server-url': 'https://algorand-docs.mcp.kapa.ai/',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: 'https://dev.algorand.co/devportal-og.png?v=2',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:width',
            content: '1200',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:height',
            content: '630',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image',
            content: 'https://dev.algorand.co/devportal-og.png?v=2',
          },
        },
      ],
      components: {
        Head: './src/components/Head.astro',
        Header: './src/components/Header.astro',
        Banner: './src/components/Banner.astro',
        Search: './src/components/CustomSearch.astro',
        Sidebar: './src/components/Sidebar.astro',
        SiteTitle: './src/components/SiteTitle.astro',
        ThemeProvider: './src/components/CustomThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        PageTitle: './src/components/PageTitle.astro',
      },
      logo: {
        light: '/src/assets/images/portal-logo-light-mode.svg',
        dark: '/src/assets/images/portal-logo-dark-mode.svg',
        alt: 'Algorand Developer Portal',
        replacesTitle: true,
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/algorandfoundation/devportal',
        },
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/algorand' },
        { icon: 'x.com', label: 'X', href: 'https://x.com/algodevs' },
        { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@algodevs' },
      ],
      favicon: '/favicon.png',
      customCss: ['/src/styles/global.css'],
      sidebar: [
        {
          label: 'Getting Started',
          collapsed: false,
          items: [
            { slug: 'getting-started/portal-guide' },
            {
              label: 'Tutorials',
              collapsed: false,
              items: [
                { slug: 'getting-started/tutorials/get-ready-to-build' },
                { slug: 'getting-started/tutorials/using-lora' },
                { slug: 'getting-started/tutorials/your-first-asset' },
                { slug: 'getting-started/tutorials/your-first-transaction' },
                { slug: 'getting-started/tutorials/first-smart-contract' },
              ],
            },
            {
              label: 'AlgoKit Examples Gallery',
              link: 'https://examples.dev.algorand.co',
              attrs: { target: '_blank', rel: 'noopener' },
            },
            {
              label: 'Interactive AlgoKit Code Tutorials',
              link: 'https://tutorials.dev.algorand.co',
              attrs: { target: '_blank', rel: 'noopener' },
            },
            {
              label: 'AlgoKit 3.0 Video Course',
              link: 'https://youtube.com/playlist?list=PLwRyHoehE4356E8tPKxC2XJtFEyLOHHEB&si=kfoKgu0jVObIJGWO',
              attrs: { target: '_blank', rel: 'noopener' },
            },
            { slug: 'getting-started/why-algorand' },
            { slug: 'getting-started/ethereum-to-algorand' },
          ],
        },
        {
          label: 'Concepts',
          collapsed: false,
          items: [
            {
              label: 'Accounts',
              collapsed: true,
              items: [
                { slug: 'concepts/accounts/overview' },
                { slug: 'concepts/accounts/create' },
                { slug: 'concepts/accounts/funding' },
                { slug: 'concepts/accounts/keys-signing' },
                { slug: 'concepts/accounts/rekeying' },
                { slug: 'concepts/accounts/post-quantum' },
                { slug: 'concepts/accounts/multisig' },
              ],
            },
            {
              label: 'Transactions',
              collapsed: true,
              items: [
                { slug: 'concepts/transactions/overview' },
                { slug: 'concepts/transactions/types' },
                { slug: 'concepts/transactions/fees' },
                { slug: 'concepts/transactions/atomic-txn-groups' },
                { slug: 'concepts/transactions/signing' },
                { slug: 'concepts/transactions/blocks' },
                { slug: 'concepts/transactions/leases' },
                { slug: 'concepts/transactions/uri-scheme' },
                { slug: 'concepts/transactions/reference' },
              ],
            },
            {
              label: 'Assets',
              collapsed: true,
              items: [
                { slug: 'concepts/assets/overview' },
                { slug: 'concepts/assets/asset-operations' },
                { slug: 'concepts/assets/asset-metadata' },
              ],
            },
            {
              label: 'Smart Contracts',
              collapsed: true,
              items: [
                { slug: 'concepts/smart-contracts/overview' },
                { slug: 'concepts/smart-contracts/avm' },
                {
                  label: 'Languages',
                  collapsed: false,
                  items: [
                    { slug: 'concepts/smart-contracts/languages/python' },
                    { slug: 'concepts/smart-contracts/languages/typescript' },
                    { slug: 'concepts/smart-contracts/languages/teal' },
                  ],
                },
                { slug: 'concepts/smart-contracts/apps' },
                { slug: 'concepts/smart-contracts/abi' },
                { slug: 'concepts/smart-contracts/control-flow' },
                { slug: 'concepts/smart-contracts/code-structure' },
                { slug: 'concepts/smart-contracts/inner-txn' },
                { slug: 'concepts/smart-contracts/resource-usage' },
                { slug: 'concepts/smart-contracts/opcodes-overview' },
                { slug: 'concepts/smart-contracts/logic-sigs' },
                { slug: 'concepts/smart-contracts/costs-constraints' },
                {
                  label: 'Data Storage',
                  collapsed: true,
                  items: [
                    { slug: 'concepts/smart-contracts/storage/overview' },
                    { slug: 'concepts/smart-contracts/storage/local' },
                    { slug: 'concepts/smart-contracts/storage/global' },
                    { slug: 'concepts/smart-contracts/storage/box' },
                    { slug: 'concepts/smart-contracts/storage/scratch' },
                    { slug: 'concepts/smart-contracts/storage/encoding-decoding' },
                  ],
                },
                { slug: 'concepts/smart-contracts/cryptographic-tools' },
                { slug: 'concepts/smart-contracts/lifecycle' },
                // {
                //   label: 'Deployment',
                //   link: 'concepts/smart-contracts/deployment',
                // },
              ],
            },
            {
              label: 'Consensus Protocol',
              collapsed: true,
              items: [
                { slug: 'concepts/protocol/overview' },
                { slug: 'concepts/protocol/protocol-parameters' },
                { slug: 'concepts/protocol/partkey-management' },
                { slug: 'concepts/protocol/registration' },
                { slug: 'concepts/protocol/staking-rewards' },
                { slug: 'concepts/protocol/state-proofs' },
                { slug: 'concepts/protocol/networks' },
                { slug: 'concepts/protocol/randomness' },
              ],
            },
          ],
        },
        {
          label: 'Build With AlgoKit',
          collapsed: false,
          items: [
            { slug: 'algokit/algokit-intro' },
            {
              label: 'LORA the Explorer',
              collapsed: true,
              items: [{ slug: 'algokit/lora/overview' }],
            },
            {
              label: 'Project Templates',
              collapsed: true,
              items: [
                { slug: 'algokit/project-structure' },
                { slug: 'algokit/official-algokit-templates' },
                { slug: 'algokit/custom-algokit-templates' },
              ],
            },
            {
              label: 'AlgoKit Utils',
              collapsed: true,
              items: [
                { slug: 'algokit/utils/algokit-clients' },
                {
                  slug: 'docs/algorand-python/python/latest',
                  label: 'Algorand Python',
                },
                {
                  slug: 'docs/algorand-typescript/typescript/latest',
                  label: 'Algorand TypeScript',
                },
              ],
            },
            {
              label: 'Unit Testing',
              collapsed: true,
              items: [
                {
                  label: 'TypeScript Unit Testing ',
                  items: [
                    { slug: 'algokit/unit-testing/typescript/overview' },
                    { slug: 'algokit/unit-testing/typescript/concepts' },
                    { slug: 'algokit/unit-testing/typescript/avm-types' },
                    { slug: 'algokit/unit-testing/typescript/arc4-types' },
                    { slug: 'algokit/unit-testing/typescript/transactions' },
                    { slug: 'algokit/unit-testing/typescript/contract-testing' },
                    { slug: 'algokit/unit-testing/typescript/signature-testing' },
                    { slug: 'algokit/unit-testing/typescript/state-management' },
                    { slug: 'algokit/unit-testing/typescript/opcodes' },
                  ],
                },
                {
                  label: 'Python Unit Testing',
                  items: [
                    { slug: 'algokit/unit-testing/python/overview' },
                    { slug: 'algokit/unit-testing/python/concepts' },
                    { slug: 'algokit/unit-testing/python/avm-types' },
                    { slug: 'algokit/unit-testing/python/arc4-types' },
                    { slug: 'algokit/unit-testing/python/transactions' },
                    { slug: 'algokit/unit-testing/python/contract-testing' },
                    { slug: 'algokit/unit-testing/python/signature-testing' },
                    { slug: 'algokit/unit-testing/python/state-management' },
                    { slug: 'algokit/unit-testing/python/subroutines' },
                    { slug: 'algokit/unit-testing/python/opcodes' },
                  ],
                },
              ],
            },
            {
              label: 'Deployment',
              collapsed: true,
              items: [{ slug: 'algokit/deployment' }],
            },
            {
              label: 'AVM Debugger',
              collapsed: true,
              items: [{ slug: 'algokit/avm-debugger' }],
            },
            {
              label: 'Language Servers',
              collapsed: true,
              items: [
                { slug: 'algokit/language-servers/algorand-python' },
                { slug: 'algokit/language-servers/algorand-typescript' },
              ],
            },
            {
              label: 'Subscriber',
              collapsed: true,
              items: [
                {
                  label: 'Subscriber TypeScript',
                  items: [
                    { slug: 'algokit/subscriber/typescript/overview' },
                    { slug: 'algokit/subscriber/typescript/subscriber' },
                    { slug: 'algokit/subscriber/typescript/subscriptions' },
                    // { slug: 'algokit/subscriber/typescript/v3-migration' }, // content not in source repo
                  ],
                },
                {
                  label: 'Subscriber Python',
                  items: [
                    { slug: 'algokit/subscriber/python/overview' },
                    { slug: 'algokit/subscriber/python/subscriber' },
                    { slug: 'algokit/subscriber/python/subscriptions' },
                  ],
                },
              ],
            },
            {
              label: 'Client Generators',
              collapsed: true,
              items: [
                { slug: 'algokit/client-generator/typescript' },
                { slug: 'algokit/client-generator/python' },
              ],
            },
          ],
        },
        {
          label: 'Running A Node',
          collapsed: false,
          items: [
            { slug: 'nodes/overview' },
            { slug: 'nodes/nodekit-overview' },
            { slug: 'nodes/nodekit-quick-start' },
            { slug: 'nodes/types' },
            {
              label: 'Direct Installation',
              collapsed: true,
              items: [
                { slug: 'nodes/installation/manual-installation' },
                { slug: 'nodes/installation/catchup-status' },
                { slug: 'nodes/installation/indexer-installation' },
                { slug: 'nodes/installation/conduit-installation' },
                { slug: 'nodes/installation/troubleshooting' },
              ],
            },
            {
              label: 'Node Management',
              collapsed: true,
              items: [
                { slug: 'nodes/management/best-practices' },
                { slug: 'nodes/management/software-updates' },
                { slug: 'nodes/management/switch-networks' },
                { slug: 'nodes/management/p2p-config' },
              ],
            },
            {
              label: 'Node Reference',
              collapsed: true,
              items: [
                { slug: 'nodes/reference/artifacts' },
                { slug: 'nodes/reference/config-settings' },
                { slug: 'nodes/reference/repeater-config' },
                { slug: 'nodes/reference/telemetry-config' },
              ],
            },
            { slug: 'docs/nodekit/go/latest/commands' },
          ],
        },
        {
          label: 'Reference',
          collapsed: true,
          items: [
            {
              label: 'Algorand TEAL',
              collapsed: true,
              items: [{ slug: 'reference/algorand-teal/opcodes' }],
            },
            { slug: 'reference/algokey' },
            {
              label: 'REST API',
              collapsed: true,
              items: [
                { slug: 'reference/rest-api/overview' },
                algodAPIDocsSidebarGroup,
                indexerAPIDocsSidebarGroup,
                kmdAPIDocsSidebarGroup,
              ],
            },
            {
              label: 'ARC Standards',
              collapsed: true,
              autogenerate: {
                directory: 'arc-standards',
              },
            },
          ],
        },
        {
          label: 'Bulletins',
          collapsed: true,

          autogenerate: {
            directory: 'bulletins',
          },
        },
        {
          label: 'Additional Resources',
          collapsed: true,
          items: [
            { slug: 'resources/overview' },
            { slug: 'resources/security-best-practices' },
            { slug: 'resources/liquid-auth' },
            { slug: 'resources/bridging' },
            { slug: 'resources/x402-on-algorand' },
            {
              label: 'Intermezzo',
              collapsed: true,
              items: [
                { slug: 'resources/intermezzo-concepts' },
                { slug: 'resources/intermezzo-api-reference' },
              ],
            },
            { slug: 'resources/algo-x-evm' },
            { slug: 'resources/nodely' },
            {
              label: 'Algorand Specifications',
              link: 'https://specs.algorand.co',
              attrs: { target: '_blank', rel: 'noopener' },
            },
            { slug: 'resources/p2p-func' },
            { slug: 'resources/sdk/sdk-list' },
          ],
        },
        // Library sidebars — consumed by LibraryDocsSidebar, hidden from main sidebar
        ...buildAllLibrarySidebarEntries(LIBRARY_CONFIGS),
      ],
    }),
    icon(),
    d2({
      sketch: true,
      layout: 'dagre',
    }),
    sitemap(),
    react(),
  ],
  markdown: {
    rehypePlugins: [
      [rehypeAstroRelativeMarkdownLinks, { collectionBase: false }],
      [rehypeExternalLinks, { target: '_blank', rel: 'noopener noreferrer' }],
    ],
  },
  vite: {
    resolve: {
      alias: {
        '@assets': resolve('./src/assets'),
        '@images': resolve('./src/assets/images'),
        '@diagrams': resolve('./src/assets/diagrams/svg'),
        '@components': resolve('./src/components'),
      },
    },
    plugins: [
      tailwindcss({
        content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
      }),
    ],
    ssr: {
      noExternal: ['@astrojs/starlight-tailwind'],
    },
  },
});
