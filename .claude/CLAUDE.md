# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Node version is pinned in `.nvmrc` (24, run `nvm install`; Gatsby 5 supports Node >=18 <26 and lint-staged needs >=22.22). The project uses Gatsby 5, React 19 and pnpm (version pinned by `packageManager` in `package.json`, lockfile `pnpm-lock.yaml`).

- `pnpm install`: install dependencies
- `pnpm start` / `pnpm develop`: dev server (http://localhost:8000, GraphiQL at `/___graphql`)
- `pnpm build`: static production build into `public/`
- `pnpm serve`: preview the production build
- `pnpm clean`: clear the Gatsby cache (`.cache/`, `public/`); try this first when GraphQL/schema or image errors look stale
- `pnpm format`: Prettier over all js/jsx/json/md
- Lint: `pnpm exec eslint .` (ESLint 9 flat config in `eslint.config.js`, ported from `@upstatement/eslint-config/react`; formatting is left to Prettier via `@upstatement/prettier-config`). ESLint stays on 9 and Babel on 7 until eslint-plugin-react / jsx-a11y / @babel/eslint-parser support ESLint 10 and Gatsby supports Babel 8.

**Dependency pins live in `pnpm-workspace.yaml`, not `package.json`.** Its `overrides` force patched versions of transitive dependencies (the Dependabot fixes). pnpm ignores a Yarn-style `resolutions` field, so never add one. Its `allowBuilds` lists which dependencies may run install scripts: `lmdb` and `msgpackr-extract` (native modules Gatsby needs) are allowed; the rest are banners, a network fetch with a built-in fallback (`gatsby`) or optional source builds, and are denied. pnpm refuses to install when a dependency with an install script is in neither list: read the script, then run `pnpm approve-builds <pkg>` or `pnpm approve-builds '!<pkg>'`. The `node_modules` layout is strict, so import only packages declared in `package.json`.

There is no test suite. A Husky pre-commit hook runs `lint-staged`, which applies `prettier --write` (which also sorts Tailwind classes) and `eslint --fix` to staged files.

## Architecture

A Gatsby static site: a single-page portfolio (`/`), a project archive (`/archive`) and a blog called "Pensieve" (`/pensieve`). Deployed on Netlify.

**Content lives in Markdown under `content/`, not in components.** `gatsby-source-filesystem` loads `content/`, and `gatsby-transformer-remark` turns it into `MarkdownRemark` nodes. Each consumer selects its content type by filtering on `fileAbsolutePath` with a regex:

- `content/jobs/<Company>/index.md`: Experience tabs (`sections/jobs.js`). Frontmatter: `date`, `title`, `company`, `location`, `range`, `url`; the body is a bullet list.
- `content/featured/<Name>/index.md`: Featured projects with a `cover` image next to the file (`sections/featured.js`). Ordered by `date`, which here is just a sort key such as `'1'`.
- `content/projects/*.md`: Project grid on the home page (`sections/projects.js`, hides those with `showInProjects: false`) and the full table in `pages/archive.js`. Frontmatter: `tech`, `github`, `external`, `company`.
- `content/posts/<slug>/index.md`: Pensieve posts. The `slug` frontmatter is the full URL path (e.g. `/pensieve/clickable-cards`).

To change what the site shows, edit or add Markdown; components rarely need to change.

**Programmatic pages (`gatsby-node.js`)**: it creates a page per post (`src/templates/post.js`) and per tag at `/pensieve/tags/<kebab-tag>/` (`src/templates/tag.js`). `draft: true` posts are hidden from the Pensieve listing and the tag pages; `gatsby-node` creates their pages only in `gatsby develop` (for previewing), never in a production build. `gatsby-node.js` also:

- defines the webpack import aliases `@components`, `@config`, `@fonts`, `@hooks`, `@images`, `@pages`, `@styles`, `@utils`. Use these instead of relative paths.
- null-loads `scrollreveal`, `animejs` and `miniraf` during SSR builds, because they touch `window`.
- in `develop`, replaces Gatsby's bundled react-app ESLint pass with its minimal required-rules one: Gatsby only detects legacy `.eslintrc` files, and without one its ESLint 7 config fails the dev bundle.

**Site config**: `src/config.js` holds the email, social links, nav links, brand colors and `srConfig()` (ScrollReveal options). `gatsby-config.js` holds the site metadata (title, description, siteUrl, twitter), the manifest, the remark plugin chain (`gatsby-remark-code-titles` must come before `gatsby-remark-prismjs`) and the Google Analytics ID. Personal identity is spread across `src/config.js`, `gatsby-config.js`, `src/components/sections/{hero,about}.js`, `src/images/me.jpg`, `static/resume.pdf` and `static/og.png`.

**Layout and animation**: every page wraps itself in `<Layout location={location}>` (`src/components/layout.js`). Layout renders the skip link, Nav, the fixed side Social/Email rails and the Footer. On `/` it first shows the animated `Loader` (animejs) and mounts the content when the animation finishes, then scrolls to `location.hash`. Sections reveal on scroll through the shared `sr` instance (`src/utils/sr.js`, null during SSR) and `sr.reveal(ref.current, srConfig())`, skipped when `usePrefersReducedMotion()` is true. Keep this guard pattern in new animated components.

**Head / SEO**: pages and templates export a Gatsby Head API `Head` that renders `<Seo title=... pathname={location.pathname} />` (`src/components/seo.js`); `<html lang>` is set in `gatsby-ssr.js`. Don't attach `Head.propTypes`: Gatsby strips the `Head` export from the page bundle, so that statement throws in `gatsby develop`.

**React 19 rules**:

- every `<CSSTransition>` needs a `nodeRef` attached to the animated DOM element (`findDOMNode` is gone); function components take `ref` as a normal prop (see `Menu`).
- anything rendered at build time must render identically in the browser: format dates with an explicit locale and `timeZone: 'UTC'` to avoid hydration errors.

**Styling**: Tailwind CSS v4 utility classes, compiled by `@tailwindcss/postcss` through `gatsby-plugin-postcss` (`postcss.config.js`). `src/styles/global.css` is the single entry, imported in `gatsby-browser.js`; it pulls in the partials next to it:

- `global.css`: the `@theme` design tokens (colors such as `navy`, `slate`, `accent`; text sizes `xxs`…`heading`; breakpoints `xs` 480, `sm` 600, `md` 768, `lg` 1080), the custom variants (`hover:` also on touch devices, `short-screen:`) and layout variables such as `--nav-height`.
- `base.css`: element styles (the old GlobalStyle); `fonts.css`: `@font-face`; `transitions.css`: the react-transition-group classes; `prism.css`: code highlighting.
- `utilities.css`: custom `@utility` classes for the shared styles: `btn`, `btn-sm`, `btn-lg`, `inline-link`, `card-shadow`, `fancy-list`, `big-heading`, `medium-heading`, `numbered-heading`, `overline-text`, `subtitle`, `breadcrumb`, `skip-to-content`.

Conventions and pitfalls:

- `--spacing` is `1px`, so spacing utilities count pixels (`p-25` is 25px, `mb-100` is 100px). Line heights given as numbers count pixels too: write ratios as `leading-[1.5]`.
- The design is desktop-first: use `max-md:`, `max-xs:`… (`max-md:` means below 768px).
- Preflight is not imported, so browser defaults that `base.css` doesn't reset still apply.
- Combine conditional classes with `clsx`. `prettier-plugin-tailwindcss` sorts class lists (also inside `clsx()`).
- Markdown HTML (`dangerouslySetInnerHTML`) is styled from its container with arbitrary variants such as `[&_a]:inline-link` or `[&_p]:my-[1em]`.
- `before:`/`after:` also set `content`; to change a pseudo-element whose content comes from a custom utility or `base.css` (e.g. `numbered-heading`), use `[&::before]:` instead.
- `mx-`/`my-`/`px-`/`py-` are logical properties: under `writing-mode: vertical-*` use physical values such as `m-[20px_auto]`.
- `translate-*` sets the CSS `translate` property, which composes with `transform`.
- Class names that match Tailwind utilities (`hidden`, `blur`, `overline`…) get that utility's styles: don't use them as plain hooks.

Components are re-exported through barrel files (`src/components/index.js`, `src/components/icons/index.js`, `src/hooks/index.js`, `src/utils/index.js`). Add new modules to the matching barrel.

## Attribution

The upstream README asks forks to credit the original author (brittanychiang.com, linking back) and not to present the design as their own. Keep that credit when rebranding the site.

## Security and Vulnerabilities

Complete details and instructions inside ![Fixing Vulnerabilities](./fix-vulnerability.md).
