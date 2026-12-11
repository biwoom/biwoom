# AGENTS.md

## Project

비움(BIWOOM)은 불교의 가르침을 읽고 사유하며, 그 지혜를 오늘의 삶에서 실천하도록 돕는다. 불교문헌의 연구와 번역을 나누는 독립 프로젝트로, 승가공동체의 가르침과 돌봄, 불자들의 보시에 힘입어 이어 온 성과를 누구나 읽고 활용할 수 있도록 공개한다. 운영자가 자료와 사이트 관리를 맡으며, 보시의 뜻과 사용 목적에 맞는 재원의 일부를 연구·번역·콘텐츠 제작과 웹 운영에 사용한다. [운영 및 기여](content/pages/support.md)

- **개방성.** 공개 자료는 가입이나 기여 여부와 관계없이 누구나 읽을 수 있게 한다. 별도 조건이 없는 비움 자체 제작 자료에 CC0 1.0을 적용하고, 제3자의 권리와 자료별 표시를 존중한다. [CC0 안내](content/pages/cc0.md)
- **자발성.** 읽고 실천하고 나누는 일도 참여다. 오류 제보, 자료 제공, 번역·검수, 창작·교육, 기술 협력을 각자의 여건에 따라 환영한다. 제안은 정확성, 프로젝트 방향, 이용 조건과 운영 여건을 살펴 검토한다. [문의 및 제안](content/pages/contact.md)
- **책임성.** 원전과 실제 판본·출전을 확인하고 번역, 해석, 각색과 불확실한 내용을 구분한다. 읽기 쉬운 한국어를 쓰고 학술적 맥락을 보존한다. 새 자료와 함께 기존 자료의 교정과 보존, 검색·모바일 열람·접근성의 개선을 돌본다. 콘텐츠 수와 체류 시간보다 독자가 필요한 자료를 찾아 자기 삶과 연결할 수 있는지를 우선한다. [비움 소개](content/pages/brand.md)

The Astro site serves Buddhist texts, translations, research, story articles, posts, media and ebooks. Publish to `https://biwoom.github.io/` through GitHub Actions in `biwoom/biwoom.github.io`. OL names the internal core.

- Use 불전문학 for source texts, traditions and translations, and 이야기카드 for stories written for a general audience. Link an article to the actual edition, chapter, verse or translation when available. The wordmark opens `/`.
- For editorial direction, see the sibling `biwoom-docs/BIWOOM_기획문서/` collection. Follow the 2026-11-26 integration decision and the code for the deployed architecture and implemented behavior.

## Browser Testing

- 사용자가 별도로 명시적으로 요청하기 전에는 로컬 웹브라우저를 열거나, 이미 열린 브라우저·탭을 조작하여 사이트 열람·스크린샷·UI/시각 테스트를 수행하지 않는다. 인앱 브라우저, 컴퓨터 사용 도구와 헤드리스 브라우저 자동화를 이용한 로컬 사이트 테스트도 같은 제한을 적용한다.
- 일반적인 구현·수정·검증·빌드·커밋 요청은 브라우저 테스트를 허용한 것으로 해석하지 않는다. 기본 검증은 필요한 CLI 검사·타입 검사·빌드·생성 파일 및 링크 확인으로 수행하며, 브라우저 화면 점검은 사용자가 담당한다.

## Current Architecture

- Repository root remains the Astro/npm execution root. Authoring lives in `content/`; implementation lives in `ol-core/src/`, `ol-core/scripts/`, and `ol-core/public/`. Root `astro.config.mjs`, package files, `site-config.mjs`, and `content-registry.json` remain in place; output stays `dist/`.
- Define filesystem paths in `ol-core/scripts/lib/paths.mjs`, anchored to the module location rather than process.cwd(). Vault-relative keys use NFC Unicode and POSIX separators: use normalizeContentPath/relativeContentPath for keys and contentFile for physical source lookup. Normalize legacy registry keys/series/category paths and aliases without changing IDs, URLs, dates, hashes or redirects; reject conflicting normalized paths. Do not rename vault files or rewrite prose to fix normalization. Load Markdown using glob() with an absolute content base. Keep registry keys relative to the vault (text/..., story/..., blog/...); a physical vault move must not change IDs, URLs, dates or hashes.

- `content/` is both the content source and the user's Obsidian vault.
- Home and the TEXT/STORY/BLOG sections share the landing header and footer. Their desktop and mobile navigation lists 경론, 문학 and 블로그. The shared visibility settings in `ol-core/src/data/nav.ts` keep cards, news, media, ebook and blog series out of public navigation. BLOG opens the post list at `/blog/`. The public library names are 불교경론 and 불전문학, with `/text/` and `/story/` as their routes and `text` and `story` as their collection keys. The other sections retain the separate BLOG action. `pages` holds visitor-facing permanent documents.
- The 이야기카드 catalog remains available at `/articles/`. Label the `/series/` navigation and index 이야기카드 시리즈. Keep `/stories/<id>/`, `/series/`, `/topics/`, `/tags/`, `/categories/` and `/saved/` working for existing links and bookmarks. Article sources use `content/article/` and their illustrations use `content/illustration/`. Publish articles with explicit `published: true`. Keep stable article IDs and the browser bookmark storage key. Share reading controls with the libraries. Use Noto Serif KR for article titles and prose. Preserve article metadata and publish only illustrations referenced by public articles.
- Visitor documents under `content/pages/` and the 기여 및 협력 page at `/partners/` share the landing header and footer. Visitor document prose uses Pretendard Variable. The footer links 문의 및 제안 and 운영 및 기여 open `/pages/contact/` and `/pages/support/` respectively.
- 홈 디자인 기준은 인접 저장소의 `biwoom-docs/home-sample-design/biwoom-home-a-revised.html`이다. 경론·문학 입구와 번역 과정, 최근 공개 문헌, 프로젝트 운영일지, 운영 원칙을 표시한다. 문헌 목차 주소, 문서 수, 등록일, 운영일지 목록은 공개 원고에서 가져온다.
- Optional story-card HTML lives directly in `content/article/html/`. Match one `<article class="story-card">` per file to an existing Markdown `id` with `data-article-id` and set `data-card-date` as YYYY-MM-DD. Use the shared card CSS and publish only the extracted card and assets linked to public articles. On /articles/, 오늘의 이야기 shows up to five eligible cards by card date, to the right of the hero introduction above 760px and below it at narrower widths. Rotate every five seconds only when multiple cards are available. Keep direct reader links, pause controls for multiple cards, and visible arrows that are disabled for a single card. Without eligible HTML, show the latest public article in the card menu. When enabled, the home page shows 오늘의 이야기카드 below the preview tabs using the same five-card selection and shared controls. Show two cards from 1024px up and one below it. Rotate by one card every five seconds when more cards exist than fit on screen. Keep previous and next arrows usable when two cards are visible and disable them for one card. Omit the home section without eligible HTML. Recommended stories use the configured public IDs in `content/article/index.md`. On `/articles/`, desktop list previews open below the navigation on the right. Below 1024px on `/articles/`, insert the preview across the grid after the selected card’s row and scroll the page so the panel starts 20% down the visible viewport. Other card catalogs use the bottom dialog. See [비움 이야기카드 설계 문서](.agents/context/biwoom-story-card-specification.md).
- 세계불교뉴스는 `content/news/json/<호-ID>.json`의 주간 승인본을 빌드에서 읽는다. 초안과 검수 표지는 공개 저장소 밖에 둔다. `/news/`는 발행일 기준 최신호, `/news/archive/`는 최신호를 제외한 발행호 목록, `/news/<호-ID>/#<기사-ID>`는 영구 열람 주소다. 기사 순서는 승인된 `items` 배열을 따른다. 홈 뉴스가 활성화되면 최근 업데이트 아래에 최신호의 주요 기사 최대 세 건을 데스크톱 3열과 모바일 1열로 표시하고, 각 카드를 `/news/#<기사-ID>`로 연결한다. [주간호 추가·정정 절차](.agents/references/biwoom-content-management-manual.md#세계불교뉴스)
- Keep the website story-card layout and text in HTML. Use WebP for new or replacement card illustrations, preserving the original assets and any transparency. Use complete card PNGs for sharing and distribution.
- Vault CMS, Front Matter, and Decap CMS are not used.
- TEXT uses category → work/series → material section/part → item. STORY uses category → series → part → chapter. Translation and research are independent.
- TEXT categories are 중관부, 반야부, 정토부, 선어록, 아비달마부, 유가부, 화엄부, 인명부, 대승부, 니까야, ordered 001–010. Each has a lowercase index.md introduction; preserve the existing 중관부/대승현론 content and identities. The other nine categories currently have introductions only, with future works added by the user.
- TEXT/STORY menu roots show work rows and story cards, respectively. Use real page links for 문헌/카테고리 and 불전문학/카테고리/태그. The `/text/categories/` and `/story/categories/` pages show `ol-grid-3` category cards, and each category page lists its series. Category lists and work filters show only categories with a public work/series; a category index.md alone does not qualify. Preserve empty category sources and their direct category pages (track `.gitkeep` when needed). Menu roots end with up to three public Markdown documents linking to their existing readers, newest Seoul publication day first and one per work per round within each day.
- TEXT/STORY category `index.md` files are category metadata, with authored title/description and canonical category URLs; exclude them from readers, series lists and document counts. Private category intros hide descendants/assets. The 불전문학 categories are 붓다전기, 전생이야기, 고승전기, 가르침과 일화, 설화와 전승, 구법과 순례, 시와 게송. 마하붓다왐사 is under 붓다전기 and 담마빠다이야기 is under 가르침과 일화. Future works are added by the user.
- 불교경론은 일반 문헌에 펼침 목록과 자료 첫 편으로 가는 링크를 제공한다. 문헌 전체가 60편을 넘거나 한 자료 구분이 30편을 넘으면 자료 구분별 30편 정적 목차를 생성한다. 긴 자료 구분의 리더는 현재 자료, 이전·다음 및 현재 자료가 있는 목차로 연결한다. 문헌의 제목·설명 검색은 첫 검색 때 공개 목록을 불러온다.
- TEXT uses `TextLibrary.astro` / `TextReader.astro` for its academic work/document views; STORY retains `LibrarySeries.astro` / `StoryReader.astro`. Share `ReaderToolbar`, `ReaderBody`, document-reader, reader-tools and reader-drawer behavior; do not duplicate Markdown/footnote interpretation or restore retired graph/Entity layouts. TEXT work/document accents are slate blue; gold stays on TEXT menu/category pages and document footnote emphasis. TEXT document list and document TOC default open at >=1360px and closed below that width; opening both gives desktop list/body/aid columns; one set of aid nodes becomes modal below 1360px. On TEXT document scroll, site header/work/part navigation scroll away; the reader toolbar and opened side panels stick at viewport top. Preserve focus-mode restoration and the single font slider. BLOG retains its dedicated list/detail layout.
- TEXT/STORY document readers recognize explicitly fenced `original` blocks via one shared Markdown transform, toolbar and visibility controller. Start visible; show the toggle only with marked blocks, use an icon with accessible labels at <=980px, and leave ordinary code/inline code unchanged. Share original typography and font scaling; TEXT uses its soft panel background and STORY its themed secondary surface.
- TEXT/STORY body/footnote emphasis (em/i) uses self-hosted SIL Gentium 7.000 real italic faces for Latin/combining marks, including romanized Pali. Keep Korean/upright/original/code typography and the shared font slider unchanged; never rewrite authored Pali to fix rendering. Preserve the unmodified WOFF2 assets and OFL license under ol-core/public/fonts/gentium; no browser test without the user's explicit request.
- STORY document aids use the shared TEXT-style dock at >=1360px: one persistent right panel with 본문 목차/각주 switching and the same background as the article. Below that width, move the original nodes back to native modals; do not duplicate IDs or auto-open a modal on resize. STORY focus hides both the left chapter list and right aid rail, then restores the selected aid.
- TEXT/STORY right aid docks share ReaderPanelResize and reader-panel-resize: drag the article/panel boundary or use the keyboard separator at >=1360px. Default 300px, range 240–520px with at least 480px for the article; retain the 780px prose cap. Share the saved preferred width across readers, restore it before paint, and retain it through temporary viewport constraints, panel switching, focus and modal transitions. Cancel interrupted drags and hide the handle in modals/print.
- BLOG uses `content/blog/series/category/post`: each category belongs to exactly one series. 불교의 세계 → 교학; 수행-몸과 마음 돌보기 → 수행; 상상공장 → 디자인·인포그래픽; 비움제작일지 → 비움·일지. 에세이-삶의 쉼표 intentionally has only its introduction until the user adds categories/posts. Keep per-post folders/attachments together; preserve IDs/URLs/dates/rights and rebase relative links when moving.
- 블로그 포스트의 기본 문체는 **자세하고, 친절하고, 친숙한 용어와 일상어 사용**이다. 처음 읽는 사람도 이해할 수 있도록 배경과 예를 들고, 필요한 전문 용어는 처음 나올 때 쉬운 말로 풀어 쓴다. [블로그 포스트 집필 기준](.agents/references/biwoom-content-management-manual.md#블로그-포스트-문체)
- BLOG `/blog/` uses compact post rows; `/blog/series/` randomizes the four non-journal covers and asymmetric sizes once before paint, with a fixed journal section below. Mobile uses one column. Series detail uses an ordered TOC; category detail uses its authored introduction and posts. Keep series and category pages available by their existing URLs. While blogSeries is off, omit series discovery from the post index, readers and site search. Preserve previous posts and their attachments in `content/blog/_drafts/`.
- BLOG series/category `index.md` supplies title/H1, description/first paragraph, optional thumbnailAsset and published state; classify these as metadata, never posts/RSS/recent-post/statistics. Private intros hide descendants/assets. Optional series `## 읽는 순서` ordered Markdown links override oldest-first reading order; unlisted public posts follow by date. Use that order for the default TOC and previous/next. Reject duplicate category labels across series, duplicate reading-order links and cross-series membership. No tag inheritance.
- 이야기카드와 블로그의 시리즈 상세는 공통 목차를 사용한다. 모든 상세 목차에 ‘순서대로’와 ‘최신순으로’를 바로 표시한다. 글이 두 편 이상이면 기본 읽는 순서와 그 역순을 전환할 수 있다. 목차 번호, 처음부터 읽기 링크와 개별 글의 이전·다음 링크는 기존 읽는 순서를 따른다.
- DESIGN/NET and Entity/Ontology systems are retired. Their useful assets/prose have been migrated to ordinary TEXT material. Do not recreate their schemas or linking layers.

## Content Rules

- Authors may write Markdown without YAML. Title priority: optional `title` override → first H1 → descriptive filename.
- Derive hierarchy and order from folders/files. Parse numeric prefixes such as `001.Name`, hide the prefix in labels, and accept numeric-only filenames when an H1 supplies the title.
- In STORY document display titles, hide compound chapter numbers such as `01-01-2` when the H1 or filename-derived title repeats the filename prefix. Keep explicit `title` overrides and source Markdown.
- Korean author-facing folder and document names are allowed. Keep code filenames and route implementation files ASCII.
- 경론·문학 문헌 폴더의 `index.md`에 원제(`originalTitle`), 원제 언어(`originalTitleLang`), 한 줄 서지(`bibliography`)와 소개(`description`)를 기록한다. 상세 서지는 문단·목록으로 작성한다. 서지 표와 수동 문헌 목차를 작성하지 않는다. [문헌 작성 예시](.agents/references/biwoom-content-management-manual.md#경론문학-문헌의-서지정보)
- `index.md` is an optional work/series introduction. Do not require one to generate a library.
- `_drafts`, `_templates`, dotfolders, and `.obsidian` must not appear in public content or search. `assets`/`_assets` are auxiliary files, not item cards.
- Public menu documents are public by default; preserve explicit `published: false`. A nonpublic series intro hides its descendants.
- Tags are optional plain string arrays, e.g. `tags: [수메다, 수밋따]`; do not use classification prefixes or singular `tag`. Do not reintroduce `prefixTags`, `entities`, `relations`, or `tagAliases`.
- STORY documents also accept optional `personTags`, `placeTags`, `topicTags` and `aliasTags`. Write canonical names in the typed lists and record variant spellings under `aliasTags.person`, `aliasTags.place` or `aliasTags.topic` for canonical names used in that document. Index only public STORY documents, group results in existing series order, and report conflicts between canonical names and aliases within the same type.
- Keep provenance and notes in body text. Record the source, edition and location as available, and distinguish translation, interpretation and retelling. Preserve document-specific rights exceptions and confirm redistribution terms for any third-party text, translation, image, font or file before publication.
- `_drafts` and `published: false` control site output. Keep restricted research, review and approval records in access-controlled storage outside the publishable repository.
- Private index.md directories exclude their attachments from deployment. `_assets` is the only underscore-prefixed attachment exception. Publicly shared attachments remain public; keep private per-document attachments in private index folders or `_drafts`.
- Introduction canonical URLs equal library URLs. Deleted sources must not be restored or redirected to unrelated material; retain registry history and render redirects only to current public targets.
- Source schema/normalized data: `ol-core/src/content.config.ts`. Shared interpretation: `ol-core/scripts/lib/content.mjs`. Share these rules with validation instead of maintaining divergent defaults.
- Restore a missing registry from Git; `prepare:content -- --init` is only for new vaults. Commit prepared registry changes with content; CI runs `check:registry`. First-publication preparation dates use Asia/Seoul.
- `content-registry.json` is durable source metadata, not disposable build output. Commit it with content changes. It preserves URLs, first-publication preparation dates, previous paths and hashes.
- EBOOK is an auxiliary `/ebook/` download library currently hidden from homepage and footer navigation. Use `content/ebook/category/book/`: top-level folders are ordered categories and each child folder is one book with optional index.md bibliography, cover and EPUB/PDF files. Show category/count filter buttons above the ebook list, intersecting search and format filters; retain empty public categories and hide descendants of private categories. Publish only books eligible for the library's CC0 policy. Verify redistribution rights for all components and retain any separately licensed material's notices in the book and its bibliography. EBOOK has no individual routes/registry records; exclude private/draft packages and publish only selected cover/download assets.
- `content/media/` is the shared public asset namespace. The auxiliary `/media/` gallery remains accessible by direct URL, with its home and footer entries hidden. Derive image categories from the first subfolder (numeric prefixes only order); root images are 미분류. Keep original assets under `/generated/content/media/`, generated previews under `/generated/media-gallery/`, and no per-image documents/frontmatter/registry records. Optional category index.md files hold multiple `## [Image title](relative-image-path)` sections; use each section body as modal Markdown information and its title as the card/modal title. Missing information falls back to filenames; validate existing category-local image targets and duplicates. Keep metadata refresh independent of preview caching.
- Keep source attachments inside the vault. Use relative Markdown links; the shared remark plugin resolves them. Unsupported Obsidian wikilinks/blocks must not be described as working.
- Use `site-config.mjs` for shared fixed settings and `ol-core/src/lib/site-config.ts` in app code. `SITE_URL` sets the production origin. Do not restore retired DESIGN environment variables.
- Use shared `DocumentTags.astro` to display only the current document’s optional tags below its title. Series tag controls/modals are retired. BLOG tag buttons filter exact tags together with year archives and shared pagination.

## Preservation and Verification

- Preserve existing unpublished states, dates, rights, body text and assets when migrating content. Review `.agents/references/content-migration-inventory.json` for the original migration mapping.
- Keep Astro at the root using `SITE_URL` from `site-config.mjs`. Use root routes such as `/text/` in public links and metadata. `sitePath` maps older internal links to the root, and the build emits compatibility redirects under `/hub/`. Preserve registry IDs, URLs, dates and existing path keys.
- Keep `dist/`, `.astro/`, `node_modules/`, and `ol-core/public/generated/` out of commits. Do not edit generated assets as source.
- Do not alter the user's `.obsidian` state. Personal workspace and plugin files are ignored.
- Historical ATLAS/media archives may have been deleted by the user. Preserve those deletions; do not restore them.

### Local verification

변경분과 영향 범위를 보고 필요한 검사만 고른다. 같은 작업의 자잘한 수정은 모아서 확인한다. 완료할 때 실제로 확인한 범위를 기록한다.

- **저장소 문서·스킬·README 전용 이미지**는 변경분, Markdown 링크, 파일 경로, 스킬 형식을 점검한다.
- **작은 CSS 변경**은 대상 선택자, 우선순위, 반응형 조건을 확인한다. 결과 확인이 필요하면 해당 페이지에 반영된 CSS나 로컬 HTTP 응답을 검사한다. 공통 스타일이나 빌드 결과에 미치는 영향이 불분명하면 정적 빌드로 확인한다.
- **콘텐츠**의 문구만 고치면 원고 변경분을 확인하고 레지스트리에 영향을 주는 경우 `npm run prepare:content`로 ID·주소·날짜 보존을 확인한다. 경로, 메타정보, 링크, 자산, 공개 범위를 바꾸면 `npm run check:content`를 사용한다. 변경한 로더·필터·리더 로직은 해당 회귀 검사로 확인하며, 영향이 넓으면 전체 회귀 검사를 실행한다. `npm run check`는 콘텐츠 검사와 전체 회귀 검사가 모두 필요할 때 사용한다.
- **타입과 템플릿**에서 TypeScript, Astro 표현식·props, 스키마 등 타입 검사가 확인할 수 있는 부분을 바꾸면 `npm run typecheck`를 실행한다.
- **라우트·리디렉션, 배포 설정, 공개·검색·자산 생성 규칙**은 `npm run build`로 확인한 뒤 변경이 반영된 `dist/`를 검사한다. HTML·CSS·스크립트의 합성 결과를 확인해야 하는 경우에도 빌드한다. 변경 범위에 따라 생성된 페이지·링크·RSS·사이트맵·robots를 확인하고, 사이트 전체 출력이나 공통 렌더링에 영향이 있으면 `npm run check:built`를 사용한다. 빌드에서 `check:content`를 실행하므로 같은 변경분의 콘텐츠 검사는 한 번이면 충분하다. 빌드와 전체 회귀 검사가 함께 필요하면 `npm run check:content:fixtures`를 추가한다.
- 레지스트리를 변경했다면 콘텐츠와 함께 커밋하고, 커밋된 HEAD와의 일치가 필요한 검증에는 `npm run check:registry`를 사용한다. 배포 CI 검사는 `.github/workflows/deploy.yml`을 따른다. 브라우저 점검은 위 Browser Testing 규칙을 따른다.

## Continuity and Skills

- Before major work read `.agents/context/current-state.md`, `.agents/context/decisions.md`, and recent `.agents/context/work-log.md` entries.
- Authoring manual: `.agents/references/biwoom-content-management-manual.md`.
- Refactor guide: `.agents/references/obsidian-content-refactor-guide.md`.
- Update current state when architecture/status/risks change, decisions for durable choices, and work-log after meaningful implementation/documentation work. Keep records concise.
- Use `$ol-content-authoring` for content, `$ol-doc-maintenance` for guidance, `$ol-deploy-check` for deployment-related changes, and `$ol-github-upload-log` for requested GitHub uploads.
- Upload requests perform only the requested push. Do not automatically add work-log commits, wait for Pages, or inspect Actions unless explicitly requested.

## 수정 변경사항

### 2026-12-11 — 비움의 운영 배경 표기

- 공개 안내와 블로그에서 운영자의 개인 신분과 이력 공개를 피하고, 운영 배경은 승가공동체의 가르침과 돌봄, 불자들의 도움으로 설명한다.

### 2026-12-11 — 홈 랜딩 디자인

- 홈의 디자인 기준과 공개 문헌·운영일지의 데이터 연결을 기록했다.

### 2026-11-29 — 세계불교뉴스

- 공통 뉴스 메뉴와 승인 JSON 기반 주간호의 입력·출력 규칙을 추가했다.

### 2026-11-28 — 변경 영향에 따른 로컬 검증

- 변경으로 생길 수 있는 문제에 맞춰 콘텐츠·타입·빌드 검사 범위를 고르는 기준을 정했다.

### 2026-11-28 — 시리즈 목차 정렬

- 이야기카드와 블로그의 상세 목차에서 읽는 순서와 역순을 선택할 수 있게 했다.

### 2026-11-28 — 블로그 포스트 문체

- 처음 읽는 독자에게 자세하고 친절하게 설명하고, 친숙한 용어와 일상어를 사용하는 문체를 기본으로 정했다.

### 2026-11-28 — 비움의 운영 배경과 원칙

- 운영 및 기여 안내와 상설 문서를 바탕으로 운영의 책임 주체, 보시의 취지, 개방성·자발성·책임성 및 작업 판단 기준을 반영했다.

### 2026-11-27 — 비움프리뷰탭 배치와 홈 좌우 화살표

- 사이드바 탭을 균등 배치하고 우측 패널의 썸네일 아래에 메뉴별 특징을 정리했다. 홈 이야기카드는 두 장이 모두 보일 때도 좌우 탐색을 제공한다.

### 2026-11-27 — 비움프리뷰탭과 홈 이야기카드

- 홈의 메뉴 소개와 공개 자료 집계, 비움 소개를 여섯 탭으로 통합했다. 홈 헤더는 카드·경론·문학 순서이며, 프리뷰 아래에 반응형 이야기카드 캐러셀을 둔다.

### 2026-11-27 — 오늘의 이야기 캐러셀

- 히어로의 최신 HTML 카드 최대 다섯 장을 5초 간격으로 전환한다. 목록 미리보기는 카드 탐색 메뉴 아래에 배치한다.

### 2026-11-27 — 이야기카드 WebP 삽화

- 웹용 이야기카드는 HTML을 유지하고, 새로 추가하거나 교체하는 삽화에는 WebP를 기본으로 쓴다.

### 2026-11-27 — 불교경론 대형 문헌

- 자료 규모에 따라 정적 목차를 생성한다. 생성본 검사에서 자료 목록, 좌측 목차, 본문 목차와 한문 검색 파일 크기를 기록한다.

### 2026-11-27 — 이야기카드 HTML 제작과 운영

- 기록한 설계 문서를 `.agents/context/`에 두고, 공개 Markdown 연결과 카드 날짜·추천 설정, 히어로 배치 기준을 문서화했다.

### 2026-11-26 — Unified BIWOOM site

- Consolidate the root site and document libraries. Preserve existing routes and expose the public stories through a home card.

### 2026-11-26 — Korean navigation and library names

- Name the primary links 홈, 경론, 문학. Use 불교경론 and 불전문학 for the libraries and retain the established routes and collection IDs.

### 2026-11-26 — BIWOOM HUB identity and operating guidance

- Align service roles, editorial and rights guidance, public branding, and local deployment checks with the BIWOOM plans and the current HUB.

### 2026-11-25 — STORY translation releases

- Replaced the earlier Maha Buddhavamsa editions and Dhammapada Stories chapters with the two translation-project releases in their respective categories.

### 2026-11-25 — STORY structured tags

- Added optional person, place, topic and alias fields, tag search, and series-grouped STORY tag pages.

### 2026-11-25 — BIWOOM HUB

- Adopt the HUB name and repository, deploy under `/hub/`, and connect the HUB header to the existing root site reserved for HOME.

### 2026-11-15 — Empty TEXT/STORY category lists

- Hide categories without a public work/series from list cards, filters and displayed counts; preserve category sources and direct pages.

### 2026-11-13 — TEXT/STORY menu views

- Added work-first menu roots, category page tabs and three recent reader links.

### 2026-11-12 — Pali italic typography

- Added shared Latin-only Gentium italic typography for romanized Pali in reader prose and footnotes, preserving Korean text and authored sources.

### 2026-11-12 — TEXT category introductions

- Added the ten planned TEXT categories and their introductions while preserving the existing Madhyamaka work and reusing shared category metadata handling.

### 2026-11-12 — Browser testing requires an explicit request

- 사용자의 별도 명시 요청 전에는 브라우저 실행·탭 조작·스크린샷·브라우저 기반 테스트를 수행하지 않도록 규정했다.

### 2026-11-12 — STORY 이야기불교 categories

- Added seven category introductions, moved existing editions to 붓다전기 with preserved identities, and shared TEXT/STORY category metadata handling.

### 2026-11-12 — Reader aid panel sizing

- Add shared desktop boundary dragging, accessible keyboard sizing and persistent TEXT/STORY aid width without changing modal content or prose.

### 2026-11-11 — STORY original blocks

- Extend the shared TEXT original-passage renderer/toggle/typography to STORY documents, without changing authored content.

### 2026-11-11 — Unicode path stability

- Canonicalize source/registry/loader/link/asset keys to NFC across macOS and Linux; preserve identities and native filenames, and keep strict registry checks.

### 2026-11-11 — BLOG series

- Added series/category/post hierarchy, index metadata, separate post/series pages, randomized asymmetric covers, category introductions and sequential post navigation. Keep the essay series empty.

### 2026-11-09 — Content / OL core separation

- Moved the unchanged Obsidian vault to content/ and source/scripts/public to ol-core/. Kept root npm commands, configuration, registry and dist/ output; centralized paths and updated asset cache/ignore rules.

### 2026-11-09 — MEDIA image information

- Added category-level index.md image-link sections and Markdown information in gallery modals; retain the three sample indexes as authoring references.

### 2026-11-09 — EBOOK categories

- Added top-level EBOOK categories, category/count buttons and combined filters. Keep the user-requested sample category and book.

### 2026-11-09 — Biwoom - 비움

- Brand: `Biwoom - 비움` (English: Biwoom, Korean: 비움). Production target: `https://biwoom.github.io/`; preserve the repository, root routes and no Astro base.
- BLOG brand category is `005.비움`; preserve document identities/dates and historical BORIDO records. Existing symbols remain, with `biwoom-mark-*` filenames.
- GitHub Pages Custom domain must be empty for the default domain; local code changes do not update hosting settings.


### 2026-11-08 — EBOOK

- Added the auxiliary ebook library, folder-based package authoring, CC0 policy and footer-only navigation.

### 2026-11-08

- Production is `https://borido.org/`; retain the existing repository, root routes and Actions deployment. DNS/HTTPS remain external configuration.

### 2026-11-07

- Added academic TEXT work/document layouts and shared reader behavior, slate-blue accents, desktop docking/mobile modals and focus mode.

### 2026-11-06

- Added the six BLOG source category folders and URL-preserving move guidance.

### 2026-10-31

- Added top-level STORY categories and shared TEXT/STORY category-card navigation.

### 2026-10-30

- Updated for Obsidian authoring, folder-derived TEXT hierarchy, minimal optional YAML, ordinary assets, stable registry and retired graph/menu systems.
