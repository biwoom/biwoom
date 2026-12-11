# Decisions

## 2026-12-11 — 경론·문학 문헌별 서지 원본

- 홈 카드와 통합검색은 문헌 폴더의 `index.md`에서 원제와 서지를 읽는다. 상세 서지는 본문 문단·항목 목록에 기록하고, 문헌 목차는 공개 원고에서 생성한다. [문헌 작성 규격](../references/biwoom-content-management-manual.md#경론문학-문헌의-서지정보)

## 2026-12-11 — 공개 메뉴와 비발행 원본

- 경론·문학·블로그 포스트를 홈과 공통 메뉴에 소개한다. 다른 콘텐츠 메뉴와 블로그 시리즈는 기존 주소와 구현을 보존한다. 이전 포스트와 안내 문서 원본은 각 컬렉션의 `_drafts/`에 보관한다.

## 2026-11-29 — 세계불교뉴스 주간호 발행

- `content/news/json/<호-ID>.json`을 승인호의 입력으로 사용한다. 같은 이름으로 개정본을 교체하고 호 ID와 기사의 고유 주소를 유지한다. `/news/`에는 최신호 카드 지면을 제공한다. 출판본 1.4의 `featuredIds`로 상단 주요 뉴스와 하단 전체 뉴스를 나눈다. 모바일 목차는 기본으로 접는다. `/news/archive/`에서 호별 고정 열람 주소로 연결한다. 통합 본문 검색은 호별 페이지를 색인한다.

## 2026-11-28 — 변경 영향에 따른 로컬 검증

- 로컬 수정의 검증은 [AGENTS.md](../../AGENTS.md#local-verification)에 따라 영향 범위에 맞춰 선택한다. 같은 작업의 자잘한 수정은 모아서 확인하고, 변경을 이미 포함하는 검사 결과는 재사용한다. GitHub Pages 배포에는 워크플로의 CI 검사를 적용한다.

## 2026-11-28 — 블로그 포스트의 기본 문체

- 블로그 포스트는 자세하고 친절하게 설명하며, 친숙한 용어와 일상어를 사용한다. 필요한 배경을 짚고 낯선 말은 첫 등장에 풀이한다. 제작일지에서는 변경 이유, 독자가 찾는 곳, 이용 방법을 실제 예와 함께 설명한다. [블로그 포스트 문체](../references/biwoom-content-management-manual.md#블로그-포스트-문체)

## 2026-11-28 — 운영 배경과 편집·공개 기준

- 독립 프로젝트의 운영과 승가공동체 및 불자들의 도움, 보시의 뜻에 맞는 사용과 지혜의 나눔은 [운영 및 기여](../../content/pages/support.md)에 근거해 설명한다.
- 작업 우선순위는 출전을 확인할 수 있는 읽을거리, 찾기 쉽고 접근 가능한 환경, 공개 자료의 교정과 장기 보존에 둔다. 공개 이용은 [CC0 안내](../../content/pages/cc0.md)의 적용 범위와 예외를 따르고, 자발적 참여와 제안은 [문의 및 제안](../../content/pages/contact.md)의 안내를 따른다. [비움 소개](../../content/pages/brand.md)

## 2026-11-28 — 문의 페이지와 상설 문서 서체

- 푸터의 문의 및 제안과 운영 및 기여는 각각 `/pages/contact/`와 `/pages/support/`에 연결한다. 상설 문서는 공통 고딕체 Pretendard Variable을 사용한다.

## 2026-11-28 — 모바일 카드 메뉴의 상세 패널

- `/articles/`의 모바일 상세는 선택한 카드가 있는 줄 다음에 목록의 한 행으로 삽입한다. 처음 열릴 때는 페이지를 스크롤해 패널 윗변을 보이는 화면 높이의 20% 지점에 맞춘다.

## 2026-11-28 — CC0 안내의 독립 문서

- 비움의 공개 자료 이용 조건과 예외, 이용 범위 표를 `/pages/cc0/`에 둔다. 푸터와 홈 미리보기에서 이 문서로 연결한다. 비움 소개의 기존 절은 새 문서 링크를 제공한다.

## 2026-11-27 — 공통 메뉴와 이야기카드 읽기

- 모든 페이지의 PC·모바일 주 메뉴는 카드·경론·문학 순서로 제공한다. 모바일 카드 미리보기는 화면 높이의 75%를 사용하는 하단 대화상자로 통일한다.
- 이야기카드 아티클과 후원 안내의 읽기 영역은 문헌 리더와 같은 Noto Serif KR 글꼴을 사용한다.

## 2026-11-27 — 비움프리뷰탭과 홈 이야기카드

- 홈의 메뉴별 안내, 공개 자료 수와 브랜드 소개를 여섯 탭에 통합한다. 미디어와 전자책은 한 탭에서 별도 버튼으로 연결하며, 비움 소개에는 이용 조건과 브랜드 문서를 연결한다. 홈 헤더는 카드·경론·문학 순서로 표시한다. 보이는 프리뷰는 8초마다 탭과 패널을 함께 바꾼다. 마우스를 올리면 현재 탭을 유지하고, 벗어나면 8초를 다시 센다. 좌우 화살표로 이전·다음 탭과 패널을 즉시 표시한다.
- 홈과 카드 메뉴는 공개 원고에 연결된 최신 HTML 카드 최대 다섯 장을 함께 사용한다. 홈은 1024px 이상에서 두 장, 그 아래에서는 한 장을 표시하고, 여분이 있을 때 5초마다 한 장 넘긴다. 두 장이 모두 보이는 경우에도 좌우 화살표로 순서를 바꿀 수 있다. 최신 공개 원고 대체 표시는 카드 메뉴에 적용한다.

## 2026-11-27 — 첫 방문 글꼴과 본문 검색 로딩

- 공통 UI와 이야기카드는 Pretendard Variable v1.3.9의 가변 동적 서브셋을 사용한다. 통합 검색은 제목·이칭과 한문 원문을 바로 조회하고, 사용자가 ‘본문 검색’을 켜면 그 검색창에서 Pagefind를 사용한다.
- Pagefind 1.6.0은 현행 원고 질의 20개의 결과 URL 집합을 유지했으나, 이전 실제 원고 묶음에서 `부처님`의 결과가 294건에서 231건으로 줄었다. 1.5.2를 유지한다.

## 2026-11-27 — 오늘의 이야기 캐러셀

- 최신 공개 HTML 카드 최대 다섯 장을 5초 간격으로 전환한다. 카드 전체는 전문으로 연결하며 출전 표기를 글자로 남긴다. 이전·다음과 일시정지를 제공하고 카드가 한 장이면 정적 카드와 비활성 화살표를 표시한다.
- 카드 메뉴의 미리보기는 히어로와 탐색 메뉴 아래에 둔다. 데스크톱은 목록 오른쪽, 좁은 화면은 선택 카드 바로 아래에 배치한다.

## 2026-11-27 — 웹 이야기카드 삽화 형식

- 웹 카드의 텍스트·링크·반응형 배치는 HTML과 공용 CSS에서 관리한다. 삽화는 원본을 보존하고 웹용으로 WebP를 준비한다. 완성 카드 PNG는 공유·배포에 사용한다.

## 2026-11-27 — 불교경론 대형 문헌의 자료 목차

- 문헌 전체가 60편을 넘거나 한 자료 구분이 30편을 넘으면 자료 구분별로 최대 30편의 정적 목차를 제공한다. 문헌 홈과 자료 리더의 기존 주소와 본문 절 앵커를 이어 쓴다.
- 자료 구분이 30편을 넘으면 리더 좌측의 자료 링크를 현재 글과 앞뒤 글로 줄인다. 제목·설명 검색은 문헌별 공개 JSON을 검색 시에만 요청하고 결과를 최대 30편씩 표시한다.

## 2026-11-27 — 원고 증가에 대비한 목록 경량화

- 불전문학 태그 순회에는 30개씩 정적 페이지와 이전·다음 링크를 사용한다. 유형·초성·이칭 검색은 사이트 검색과 같은 공개 카탈로그로 전체 태그에 적용한다.
- BLOG 목록 썸네일은 이미 공개 대상으로 선택된 이미지에서 만든다. 원본은 본문과 확대 조회에 사용한다. 불교경론은 정적 리더를 유지하며 작품별 자료 목록과 리더 목차 크기를 기준으로 이후 분할 시점을 판단한다.

## 2026-11-27 — 이야기카드 HTML 연결

- 독립 HTML 한 파일의 표시용 article을 Markdown 원고의 ID와 연결한다. 카드 날짜는 오늘의 이야기에서 정렬에 사용하고, Markdown의 공개 상태가 카드와 삽화의 공개 범위를 정한다. 추천 ID와 전문·보관함 주소는 기존 시스템을 사용한다.
- 원본 HTML은 보관함에 두고 사이트에서 공용 CSS와 추출한 카드 영역을 렌더링한다. 내장 래스터 이미지는 빌드에서 내용 해시 기반 파일로 분리한다.
- 카드 제작과 운영 기준은 [비움 이야기카드 설계 문서](biwoom-story-card-specification.md)에 두고, 저장소의 에이전트·작성 가이드에서 연결한다.

## 2026-11-27 — 비움 통합 검색

- 검색 작업지시서 v1.1을 따른다. 제목·이칭에는 기존 공개 조회로 만든 정적 JSON을, 본문에는 Pagefind 1.5.2를 쓴다. 한문은 공개 TEXT의 렌더링된 원문에서 연속 문자열을 비교하고 기존 절 주소로 연결한다.
- Pagefind 1.6.0 전환은 현행 및 이전 조사 기준선의 첫 질의 회귀 검사로 판단한다. Garu + MiniSearch와 OpenSearch + Nori는 장기 형태소 검색 후보로 둔다.

## 2026-11-26 — Series names by section

- Use 이야기카드 시리즈 at `/series/` and 블로그 시리즈 at `/blog/series/` in navigation, list titles and detail-page context. 이야기 묶음 continues to name the story-card categories.

## 2026-11-26 — Shared page width

- Use the 1600px page-width token and responsive gutter for the top header and page content. Keep the inner reading columns for BLOG posts, permanent pages and story articles. TEXT/STORY individual readers retain their existing layout.

## 2026-11-26 — 이야기카드 navigation and name

- The desktop and mobile header order is 경론, 문학, 카드. The wordmark opens the landing page. 카드, the home card and the footer link below BLOG series all open `/articles/`. Use 이야기카드 in the rest of the public interface and brand document.

## 2026-11-26 — One BIWOOM site and repository

- Publish Biwoom from `biwoom/biwoom.github.io` at `https://biwoom.github.io/`. Remove the Astro deployment prefix. Preserve the library registry and generate noindex redirects from former `/hub/` page addresses, with query and fragment forwarding.
- Bring the root story project into the single site through a home card at `/articles/`. Preserve article data, route IDs and bookmark storage. Existing article reader, series, category, topic, tag and saved links stay valid.

## 2026-11-26 — Korean library labels

- Use 홈, 경론 and 문학 in the primary navigation. Use 불교경론 and 불전문학 as the public library names. Preserve the `text` and `story` collections, public routes, category names and authored work titles.

## 2026-11-26 — HUB identity and service scope

- Apply the BIWOOM brand definition v2.0, integrated plan v0.9 and HUB plan v0.1 to service scope. Record implemented behavior in AGENTS.md, the current state and the code. Use BIWOOM for the umbrella brand, BIWOOM HUB for this site and OL for the internal core. Keep the public section names and framework identifiers.
- Record HOME's audience-facing stories separately from HUB STORY's source texts, traditions and translations. Keep LAB as a planned internal HUB area and use the existing registry and validated links for future service integrations.
- Set the Astro site origin independently of the HOME destination. Use the local development and built artifact checks to verify their respective inputs, and distinguish these results from checking a deployed site.
- Publish ebooks eligible for the HUB CC0 policy and keep separate rights notices for redistributable components. Use access-controlled storage outside the publishable repository for restricted research, review and approval records.

## 2026-11-25 — STORY structured tags

- Keep plain tags alongside STORY-only canonical person/place/topic lists. Merge variants from public tagged chapters, reject ambiguous bindings within a type, and render one tag page per type and canonical name. Share the existing STORY publication filter and series order.
- Adapt the former NET explorer layout for STORY tag browsing, using the existing tag catalog and detail pages. Combine type, canonical-name initial and alias search with the shared 30-card pagination. Show up to four related documents in the preview and link to the complete tag page.
- Fetch preview fragments from the selected tag page on demand so the directory keeps only its card list as the catalog grows.

## 2026-11-25 — BIWOOM HUB project site

- Publish this project from `biwoom/hub` under `https://biwoom.github.io/hub/`. Keep the existing root at `https://biwoom.github.io/` for future BIWOOM HOME and connect the existing site with HUB.
- Keep the registry's HUB-relative routes and render public links with the `/hub` deployment prefix. The HUB wordmark opens HUB; HOME opens the existing root.

## 2026-11-15 — List only categories with public works

- Filter TEXT/STORY category cards and menu filters/counts by public library membership, not category introductions or raw folder presence. A work introduction counts as a registered work even with no body documents. Preserve category metadata, canonical routes and empty direct pages. BLOG/EBOOK category rules remain unchanged.

## 2026-11-13 — Incremental development document refresh

- Keep fresh registry preparation for source edits, but ignore hash-only registry feedback before preparation. Reuse Astro glob digests for ordinary Markdown changes in the affected collection; skip unrelated collections and material updates. Preserve full invalidation for introductions, adds/removals/moves, assets, unknown events and non-hash registry changes. A failed refresh resets the reuse policy so recovery is conservative.
- Do not cache mutable privacy/path metadata globally. Keep asset synchronization for every source edit because Markdown privacy and references can change public attachments. Restrict gallery preparation to MEDIA and vault-root events. Keep serialized callbacks and disposal, and retain all structural events within each debounce batch.

## 2026-11-13 — TEXT/STORY work and category views

- Make work rows the TEXT root and work cards the STORY root. Link each 카테고리 tab to its own static page. Recent links use public Markdown document dates in Asia/Seoul, visiting each work once per round within a day before moving to older days.

## 2026-11-13 — Empty reader TOC and notes-first aids

- TEXT/STORY body TOCs collect H2–H5 and exclude the renderer-generated footnote-label heading. Authored headings named 각주 remain ordinary body headings. Always render an accessible TOC dialog with 목차없음 when empty. On desktop, prefer real body TOC, then existing notes, then the empty TOC; initial compact layouts keep dialogs closed. Preserve user panel selection through existing focus/layout behavior.

## 2026-11-13 — Bounded reuse in content processing

- Keep the normalized schema in content.config.ts and isolate filesystem loading in content-loaders.ts. Share a prepared registry only within each collection refresh; prepare afresh on subsequent edits. Reuse frozen Markdown parser configuration, never mutable ASTs. Derive title/description together without changing author-input precedence.
- Route development collection/asset invalidation through watchContent with serialized async work and explicit disposal. Asset sync ignores registry feedback. Avoid global metadata caches that can retain stale privacy or paths.
- Built-link checking follows reader navigation for fragment targets: literal ID first, decoded fallback second. Malformed fragments remain reportable errors when no literal target exists; do not bypass actual missing-reference checks.

## 2026-11-13 — Non-scrolling reader modal shell

- Keep the full-viewport TOC/footnote dialog shell non-scrollable with overflow: clip. overflow: hidden still permits focus-driven scrolling of the translated panel and can shift its apparent starting position. Clear retained/native-focus shell offsets after showModal, before entrance animation; keep native autofocus at the resting transform and scroll only the inner TOC/footnotes. Preserve shared TEXT/STORY animation timing, reduced motion and dock/modal lifecycle.

## 2026-11-12 — Gentium for romanized Pali emphasis

- Use self-hosted, unmodified SIL Gentium 7.000 italic 400/700 faces for Latin characters/combining marks in shared TEXT/STORY prose and footnote em/i. Retain Noto Serif KR and existing other-script fallback, upright/original/code typography, font sizes and slider behavior. Do not add language detection, alter authored text or depend on locally installed fonts. Disable inherited UI-specific stylistic features within emphasis; use the font's default mark positioning. Keep the OFL license and pinned source/checksums with the font assets.

## 2026-11-12 — TEXT category introductions

- Apply the user's ten-category plan in order: 중관부, 반야부, 정토부, 선어록, 아비달마부, 유가부, 화엄부, 인명부, 대승부, 니까야. Keep existing 중관부/대승현론 sources and document/library identities unchanged; create category introductions only for future content. Use the shared lowercase index.md title/description/publication interpretation and exclude category metadata from reader/document counts. Translation and research remain independent material sections within each work.

## 2026-11-12 — Explicit request before browser testing

- 사용자의 별도 명시 요청이 있어야 로컬 브라우저 실행, 기존 탭 조작, 스크린샷, 인앱·헤드리스 브라우저 기반 UI 테스트를 수행한다. 일반적인 구현·검증 요청은 이에 대한 허가가 아니다. 기본 검증은 필요한 CLI 검사와 생성 파일 확인으로 진행하고, 화면 점검은 사용자에게 맡긴다. 상세 규칙은 AGENTS.md의 Browser Testing에 둔다.

## 2026-11-12 — STORY 이야기불교 categories

- Organize STORY by narrative purpose using seven categories: 붓다전기, 전생이야기, 고승전기, 가르침과 일화, 설화와 전승, 구법과 순례, 시와 게송. Retain the category → work/series → part → document hierarchy; countries/periods/sects belong in introductions and optional document tags rather than additional top-level axes.
- Create only category introductions for future content. 담마빠다이야기 belongs in 가르침과 일화 and 정토왕생집 in 설화와 전승 when the user supplies them. Preserve the two existing Maha editions under 붓다전기 and their document/library identities; remove only the empty former 선시 folder.
- Treat TEXT/STORY category index.md as metadata with category canonical URLs and the same title/H1/excerpt/private-parent interpretation as other folder metadata. Filter it out before constructing reader libraries/counts; do not generate standalone documents or duplicate series from introductions.

## 2026-11-12 — Shared reader aid sizing

- Resize the existing right 本문 목차/각주 dock only at >=1360px through one ReaderPanelResize component/controller and grid width variable. Keep the left list and modal sizing unchanged. Use a 300px default, 240–520px limits, a 480px minimum article allocation and the existing 780px prose cap.
- Store one preferred pixel width for TEXT/STORY; initialize it before body paint and constrain only its effective CSS width when space is limited. Switching aids/focus or crossing the modal breakpoint must preserve the preference and existing panel ownership. Pointer capture, cancellation and accessible separator keyboard controls belong to the shared sizing controller; do not copy/recreate TOC/footnote nodes.

## 2026-11-11 — Shared STORY original passages

- Extend the existing explicit original fence renderer, ReaderToolbar flag, visibility controller and original typography from TEXT to STORY. Use one parser/controller/style source; leave BLOG/pages, ordinary code, authored source bytes and document identities unchanged. Only marked documents have the tool, with visible default and mobile icon/accessibility labels. Original text remains CSS-scaled by the existing single font slider; STORY uses its secondary theme surface.

## 2026-11-11 — Canonical Unicode vault paths

- Use NFC POSIX vault keys at filesystem-to-source, registry, Astro loader, category/library, relative-reference and generated asset boundaries. Keep physical paths separate and resolve native decomposed files without renaming the vault or normalizing authored text.
- Read legacy registries into canonical tables before move detection. Normalize file/folder keys, seriesKey/categoryKey and alias endpoints; remove canonical self-aliases, preserve IDs/URLs/dates/hashes/redirects and reject conflicting canonical entries. Treat Unicode spelling as the same source rather than a move.
- Retain strict committed-registry checks. Test both NFC checkout listings and NFD physical paths, identical preparation bytes, a temporary committed checkpoint, canonical loader/link/privacy refresh, asset sync and collisions.

## 2026-11-11 — BLOG series and reading flow

- Use physical blog/series/category/post folders, with each category owned by one series. Add 상상공장 for 디자인·인포그래픽; name the fixed production series 비움제작일지 for 비움·일지. Retain the empty essay series until user authoring.
- Combine A compact post rows, B cover discovery and C ordered series TOCs. Use separate /blog/ and /blog/series/ pages, stable registry-based series/category routes and unchanged post canonical URLs. Randomize four non-journal links and desktop size patterns before paint; keep visual/keyboard order identical and journal fixed below. Mobile uses one column.
- Read index.md metadata through the shared parser without new authoring fields; optional thumbnailAsset supplies covers. Do not count metadata as posts or include it in RSS/recent-post statistics. Private parents hide descendants/assets. Use oldest-first series reading order with optional explicit Markdown links under 읽는 순서, then append unspecified public posts. TOC/start/previous-next share that one order.

## 2026-11-09 — Restore reading size before paint

- Restore the bounded reading-size preference in the head of academic layouts, using a CSS variable scoped to document readers. Supply equivalent initial sizes for the targets later managed by the shared slider; preserve unscaled base declarations and original passage sizing. Measure at a temporary 100% scale and restore synchronously so persisted scaling is applied once, including responsive resizes. Keep workspace columns and focus/panel behavior unchanged.

## 2026-11-09 — Content / OL core separation

- Use repository-root content/ for the existing Obsidian vault and ol-core/src, ol-core/scripts, ol-core/public for implementation. Keep Astro/npm execution at the repository root, along with config/package/site settings/registry; output stays dist with no Astro base.
- Centralize filesystem roots in ol-core/scripts/lib/paths.mjs, anchored via import.meta.url. Preserve explicit isolated roots for fixture/CLI migration checks; glob loads from the absolute content directory. Keep every source-relative registry key, ID, URL, date, hash and history entry unchanged. Move .obsidian without editing its contents and update its ignore path.
- Retain existing custom publication, MEDIA/EBOOK, Markdown/footnote and watch behavior. Verify content/attachment bytes, registry stability, built routes/feeds and live add/edit/rename/delete/privacy changes before completion. Previous source paths in older decisions/logs/inventories remain historical.

## 2026-11-09 — Remove MEDIA thumbnail sources

- Remove the three explicit *-thumb.jpg source assets (buddhist-worldview, lamrim, six-steps) and their index.md entries. Keep the 12 remaining originals and automatically generated gallery previews. Current category counts are 5/5/2; the earlier 15-image migration mapping remains historical and deleted thumbnails must not be restored.

## 2026-11-09 — MEDIA category information indexes

- Per user instruction, MEDIA images default to CC0 unless separately stated. Display the policy below the gallery introduction and put other licenses in the relevant image information; preserve existing rights exceptions.

- Allow one optional category index.md to describe multiple images using H2 image-link headings. The link resolves to an existing public image in the same category; heading text overrides the displayed title and the body before the next H1/H2 renders in its modal. Reuse common Markdown plugins/relative-link resolution. Validate missing/excluded/cross-category/duplicate image targets.
- Keep metadata outside registry/search/individual routes and raw asset copies; metadata privacy hides only information, not shared public assets. Reread index files independently of cached preview data so edits/removal reset titles/descriptions without rebuilding previews. Keep three sample indexes for all current images, with authoring guidance before entries.

## 2026-11-09 — MEDIA image classification

- Classify existing shared images into top-level 001.인포그래픽 (8), 002.문양 (5), and 003.일러스트 (2), using the existing first-folder gallery categories/buttons. This supersedes the historical flat-folder/preserve-root-path choice for these 15 assets. Keep names and bytes; rebase five BLOG sources and prepare registry hashes while preserving IDs, URLs and dates. Record moves/checksums in media-category-migration.json without rewriting earlier migration history.

## 2026-11-09 — EBOOK categories

- Use ebook/category/book folders. Derive category labels/order from top-level folder names like TEXT, with category/count buttons above the book list instead of category routes. Intersect category, search and format selections. Keep empty public categories; a private category index hides its packages and assets.
- Retain the requested 샘플 category and existing CC0 test book at ebook/001.샘플/001.보리도 전자책 샘플. Package path changes also change download/share URLs; no registry entries or individual routes are introduced.

## 2026-11-09 — Biwoom brand and default domain

- Supersede the 2026-11-08 custom-domain choice: use `https://biwoom.github.io` as SITE_URL and `Biwoom - 비움` as the public brand. English name: Biwoom; Korean name: 비움. Keep OL internals, repository, root paths and existing registry identities/dates.
- Retain existing symbol artwork under biwoom-mark filenames and regenerate branded sharing art. Rename BLOG category to `005.비움` by identity-preserving preparation. Preserve historical work prose and completed ebook files with current-brand notices; preserve Buddhist terminology such as 보리도차제론.
- Default-domain hosting requires an empty GitHub Pages Custom domain setting; code updates, push and hosting changes are separate actions. No push/hosting mutation was requested with this source change.

## 2026-11-08 — TEXT original passages

- Original font sizing belongs entirely to CSS: 18px base on the pre element and a CSS multiplier for the shared reader scale. Exclude original descendants from JavaScript's per-element font measurement/inline base-size assignment.
- Use the explicit `original` fenced-code language marker to distinguish source passages from ordinary code. Transform it into an escaped-text wrapper in the existing shared remark-content pipeline; do not infer language from Han characters. TEXT reader buttons toggle marked body passages only and use icons alone on mobile. Default visible, without a persisted hidden preference; style source text at 18px serif with wrapping and shared font scaling.

## 2026-11-08 — Reader CSS cleanup

- Keep the author's disabled declarations removed; do not revive the old article padding or decorative borders. Give shared reader layout, drawer controls and typography separate CSS files, with TEXT/STORY variants after the shared rules. Retired mobile dropdown/Entity selectors have no public markup and are removed.
- Render TEXT's wide default workspace open in HTML/CSS and use CSS for compact initial defaults until `data-text-ready` is set. The controller then owns user toggles, avoiding a first-paint closed layout followed by desktop expansion.

## 2026-11-08 — STORY chapter toolbar

- STORY part navigation scrolls away with the document; pin only the reader toolbar and desktop side panels at viewport top. Do not reserve offsets for the scrolled-away navigation.
- Use the shared ReaderToolbar's TEXT-style chapter icon and labels on STORY, with left navigation and right document tools in one full-width toolbar matching the article background. At <=980px move the original chapter-list nodes into a native modal; desktop toggles the sidebar, preserving its selection through focus mode. Remove the separate mobile chapter dropdown.

## 2026-11-08 — STORY desktop reading aids

- At >=1360px use TEXT-style docked original TOC/footnote nodes and an always-visible right rail; default to TOC, allow tab switching and keep rail/panel background equal to the article surface. Below the breakpoint restore the same native-modal nodes, closed on transition. STORY focus hides both sides and restores the selected aid on exit. Share drawer/docked styling and note navigation rather than duplicating Markdown or IDs.

## 2026-11-08 — EBOOK Library

- Provide completed EPUB/PDF packages in src/content/ebook, with optional ordinary Markdown bibliography. Use CC0 for every ebook per user instruction. Do not generate ebooks from TEXT/STORY in this phase.
- Reuse MEDIA visual conventions but use an aligned book-cover grid and native bibliography/download modal. Link EBOOK directly below MEDIA in the footer; do not add it to the main/mobile menus. No individual document routes or registry records; publish only actual selected covers/downloads of public complete packages.


## 2026-11-08 — Custom Domain

- Use `https://borido.org` as the common production SITE_URL. Preserve repository `biwoom/biwoom.github.io`, root-relative routes, registry identities/dates and historical deployment records. Keep Astro without base.
- Existing custom Actions deployment does not require a CNAME file. DNS and GitHub Pages HTTPS provisioning are separate from local metadata/build validation.

## 2026-11-08 — Shared reading typography

- TEXT/STORY document bodies share Noto Serif KR, 17px/1.95 typography, heading/paragraph spacing and a centered 780px prose cap. Keep collection-specific menus, toolbar/theme and focus behavior. STORY document routes load the same serif faces; BLOG and STORY libraries keep their existing typography.

## 2026-11-07 — Academic TEXT Workspaces

- User explicitly supersedes shared STORY presentation for TEXT work/document pages. Use separate academic templates while sharing toolbar/body/parser/footnote/size/copy/dialog behavior. Keep ordinary material links, stable URLs, one font slider and click-note-text return; no extra backreference arrows.
- Adopt sample slate blue on work/document pages and keep gold only for TEXT menu/category views and document footnote emphasis. Selectively load Noto Serif KR 400/600 there, retain sans UI. Use sample tool symbols and focus mode restoring prior panels; document list and document TOC default open at >=1360px and closed below that width; opening them gives a desktop three-column dock, converting to compact modals using the same actual nodes. On document scroll, site header/work/part navigation scroll away and tools/opened aids stick at viewport top. Document bibliography comes only from explicit labelled prose. The library rail renders only work index.md body as authored Markdown under 서지정보, including original-reading links; omit the per-material bibliography list; do not extract its fields, duplicate it in the center, add metadata fields or guess authors/dates.

## 2026-11-06 — BLOG Source Categories

- Organize BLOG by one primary purpose: 교학, 수행, 인포그래픽, 디자인, 보리도, 일지, ordered with 001–006 folder prefixes. Distinguish explanatory doctrine/practice articles from visual-production records; use tags for overlapping subjects.
- Retain loose Markdown or existing per-post index/attachment folders inside each category, without category introductions/frontmatter. Preserve registry identities and dates; explicitly link moved records before preparing edited relative links. BLOG normalized category/categoryOrder derive from the first folder without changing standalone registry grouping or URLs. Display published-post category counts above tags; category/tag/year filters intersect and reset pagination. Persist category/tag selection in query parameters and retain loose posts under 미분류.

## 2026-11-05 — CJK-Friendly Emphasis

- Use the pinned remark-cjk-friendly parser extension for emphasis beside punctuation and Korean particles, retaining source Markdown and normal code/escape rules. Share the GFM + emphasis plugin list through scripts/lib/markdown.mjs between Astro rendering and metadata/link analysis. Do not rewrite authored text or rendered HTML to repair emphasis.

## 2026-11-05 — Default Rights Display

- Hide the automatically supplied default author/license line on document pages; retain source metadata and separately specified rights exceptions/notices. Apply through the shared ContentRights component.

## 2026-11-05 — Reader Footnotes and Reading Size

- Render Markdown footnotes into a single drawer during the build, keeping generated IDs and backreferences intact. Use the existing TOC modal pattern; reference clicks select a note; note-text click/Enter returns to the last clicked source reference (first by default). Strip generated arrow controls in a TEXT/STORY-only rehype plugin and highlight the active body reference. Disable the toolbar button when there are no rendered notes.
- Use one 80–150% slider for reading-area title, headings and body together, preserving their existing relative sizes. Keep browser-local settings across TEXT/STORY, provide reset, and exclude the page introduction/navigation.

## 2026-10-31 — Auxiliary Media Gallery

- Add /media/ as an auxiliary gallery linked by home media statistics and footer, excluding desktop/mobile main navigation. Keep shared assets outside Astro document collections and create no individual image pages.
- Derive categories from the first source subfolder, stripping numeric prefixes for labels/order. Root files use 미분류; preserve current asset paths rather than inventing category assignments.
- Use responsive CSS columns for masonry and lazy WebP previews generated by Sharp. Count only source gallery images, keep original bytes untouched, cache generated metadata under .astro and previews under public/generated. Clean stale derivatives and deduplicate concurrent preparation.
- Open original images in a native modal dialog on the same page, with fit/original zoom, scroll containment, loading/error states and Escape/close/backdrop dismissal returning focus.

## 2026-10-31 — Flat Shared Media Assets

- Keep shared images flat in src/content/media with unique descriptive names, qualifying generic preview/thumbnail/profile names when necessary. Do not add a media menu, Astro collection, series, document metadata or search pages.
- Use ordinary document-relative Markdown links; reuse the existing resolver and asset sync under /generated/content/media/. Shared media is public independently of referencing draft documents, with hidden/draft/Markdown exclusion retained.
- Preserve image bytes and archive displaced Markdown/HTML/PDF originals outside the published tree. Record checksums and path/link mappings. Keep document-specific private attachment rules unchanged.

## 2026-10-31 — Plain Optional Tags and BLOG Classification

- Author plain optional arrays with tags, not singular tag or prefix/name labels. Flatten existing prefixes and deduplicate without rewriting bodies, rights, dates or URLs. Never inherit series tags into documents.
- Share DocumentTags under individual TEXT/STORY/BLOG titles; omit the whole area without tags. Retire series tag menus, result modals and prefix-filter helpers. Series hero keeps its background/alignment but uses 24px/20px padding (20px/16px mobile), 12px title/description spacing and 32px bottom gap.
- BLOG uses exact-match single-tag buttons with per-post counts and existing year archives/pagination. All includes untagged posts; changing a filter resets pagination. Tag links use ?tag=; encode values safely and support keyboard pressed state.

## 2026-10-31 — Shared Library List Tint

- Reuse the category hero’s theme-aware 4% menu-accent tint on TEXT/STORY category cards and series rows; increase to 8% for hover and keyboard focus. Keep text colors, card/row geometry, separators and existing focus outlines.
- Centralize the 4%/8% values as library-scoped custom properties; respect reduced motion for both item types.

## 2026-10-31 — Compact Category and Document Heroes

- Category-detail heroes use a solid 4% menu-accent tint blended with the theme background, retaining their bottom divider. Top/bottom padding: 40px/28px desktop, 28px/20px at <=900px.
- Document heroes remain transparent with 20px/16px padding (16px/12px mobile), 8–12px title/description spacing and 20px bottom margin. Remove the old negative part-nav top margin on documents. Preserve 40px/30px title sizes and menu-root/series layouts.

## 2026-10-31 — Distinct Category and Series Lists

- Keep menu-root categories as three-column cards; category details show series as single-column linked rows with thin separators, numbers, titles, optional descriptions, material/part metadata and arrows.
- Label root lists 카테고리 목록 and category-detail lists 시리즈 목록 at the upper left. Add a hero bottom divider on category details only.
- Make each row one link; use subtle menu-accent hover/keyboard focus states, compact mobile spacing and existing pagination/empty states. Preserve category, series and document URLs.

## 2026-10-31 — Menu-root Hero Background Restoration

- Restore the earlier accent gradient/grid background only on the TEXT/STORY menu roots. Keep category-detail, series and document heroes transparent; keep 40px/30px titles and category container sizing/alignment.

## 2026-10-31 — Neutral Reading Heroes

- Remove background colors/gradients from TEXT/STORY category, series and document heroes; retain menu accent controls and the HOME gradient. Hero H1 sizes are 40px desktop and 30px at the existing <=900px mobile breakpoint.
- Category roots and category-specific series lists share a max-width 1200px container, 32px horizontal padding at all widths and left-aligned titles/descriptions.

## 2026-10-31 — Content Engine Reload Verification

- Restart the entire development process after changing native content parser/preparation modules. A config touch or successful build does not prove a running server has dropped cached native modules.
- Verify actual category series card titles and membership in live HTTP checks; status 200 and data-library-view alone cannot catch stale grouping.

## 2026-10-31 — STORY Categories and Category-first Navigation

- TEXT and STORY share category/series/part/item interpretation; STORY category is the first folder, with numeric prefixes used only for order. Keep series/document IDs, URLs and dates during folder migration.
- Both menu roots render category cards using ol-grid-3; each links to a category-specific series list. Remove root category filters and series cards. Include empty top-level categories, tracking `.gitkeep` if needed; exclude reserved folders.
- Use the same normalized category fields and shared library/index UI. Category route identifiers are ASCII hashes derived from folder keys; no author frontmatter is required.

## 2026-10-31 — Full-width Readers and TOC Drawer

- TEXT/STORY individual documents share the full viewport-width reader shell, retaining the left document list on desktop and removing the right utility column. The article uses the available width, with prose capped at the current 1200px setting.
- Put a TOC icon beside Copy in the article toolbar. Align desktop tools beside the document header rather than in a separate lower row; cap document header titles at 1200px. On desktop, label it 목차 and keep the toolbar sticky below site/part navigation while scrolling through the article. Use one right-to-left drawer on desktop/mobile, with native modal dialog focus containment, Escape/close/backdrop dismissal, heading navigation and scroll-spy. Honor reduced motion. This supersedes the historical June sticky TOC/mobile dropdown rules.

## 2026-10-31 — Menu Accent Colors and Monochrome Identity

- Use supplied 004 monochrome in black rounded header/footer logo boxes and for favicon/apple icons. Keep both logo originals.
- HOME cyan #00d3f3, TEXT gold #f0b100, STORY green #7ccf00. BLOG stays monochrome.
- Scope themes by route in BaseLayout; keep readable black text on bright accent fills and subtle hero gradients in both color modes.


## 2026-10-31 — Brand Assets and Historical Names

- BORIDO/보리도 is the public brand; OL remains the code core. Use supplied 004 monochrome and 006 gold logo originals, preserved in public/brand.
- Derive header/footer identity, favicon/ICO/apple icon and social image from these assets with scripts/build-brand-assets.mjs.
- Label past ATLAS development and retired planning documents explicitly as historical. Do not rename engine identifiers, CSS hooks, storage keys, source URLs or archived originals.
- Keep biwoom.github.io as the production URL. borido.org remains a future migration.


## 현행 규칙 우선순위 (2026-10-30)

- AGENTS.md와 2026-10-30 이후 결정이 과거 지침보다 우선한다.
- 아래 6월 Entity/패널/DESIGN 전용 규칙, slash 태그 강제, 이전 content-structure helper 지침은 역사 기록이며 폐지·대체되었다.
- 현재 태그는 접두어 없는 문자열도 허용한다. 계층·정렬은 scripts/lib/content.mjs, 목록은 src/lib/library.ts에서 해석한다.
- 한글 작성 파일명을 허용하며 코드·내부 가이드 파일명만 ASCII로 유지한다.
- 전환 기준 커밋 f70b680은 origin/main에 전송되었다. 실서비스 배포 완료 확인과 구별한다.

## 2026-10-30 — Transition Hardening

- 비공개 index.md 디렉터리의 첨부는 배포하지 않는다. 일반 _ 경로는 제외하고 _assets만 첨부 예외로 허용한다.
- 느슨한 문서의 첨부는 참조 문서 공개 상태를 따른다. 공개/비공개가 함께 사용하는 첨부는 공개 공유 자료다. 전용 비공개 첨부는 비공개 index.md 폴더나 _drafts 안에 둔다.
- 문헌 소개 주소는 문헌 주소와 같다. 삭제한 콘텐츠와 무관한 대체 자료로 연결하지 않는다. 원본 registry 기록은 이동 추적용으로 보존하되 유효한 공개 목적지가 있는 redirect만 생성한다.
- 최초 공개 준비일은 Asia/Seoul 날짜다. registry 누락은 오류이며 신규 보관함의 --init만 예외다.
- 원본 YAML 타입 검사와 Markdown AST 제목 해석을 공통 계층에서 수행한다. 목차는 확인된 내부 링크 목록만 제거하며 본문은 보존한다.
- 수동 이동은 같은 컬렉션 내에서 기존 파일이 실제로 이동한 경우만 허용하고 모든 과거 별칭을 최종 경로로 연결한다. 컬렉션 간 이동은 별도 URL 이관이다.


This file records durable project decisions that future Codex sessions should preserve unless the user explicitly changes them.

## 2026-06-12

### GitHub Pages Repository And URL

- The GitHub Pages repository is `biwoom/biwoom.github.io`.
- The official production URL is `https://biwoom.github.io/`.
- OL HOME is a GitHub user page, not a project page.
- Astro `base` must not be set for this repository.

### Deployment

- GitHub Pages Source should be `GitHub Actions`.
- Deployment is handled by `.github/workflows/deploy.yml`.
- Pushing to `main` should trigger build and deploy.
- Deployment-related changes must verify:
  - `astro.config.mjs`
  - `public/robots.txt`
  - `src/pages/rss.xml.ts`
  - generated sitemap/RSS paths

### Content Source Of Truth

- Human-authored content belongs under `src/content/`.
- `src/content.config.ts` is the schema source of truth.
- `public/generated/` is derived output and should not be committed.
- Root-level temporary Korean source documents should be moved into the correct content collection and then removed from the root.

### Public Manuals

- Durable public project documents belong in `src/content/pages/`.
- Route-bearing filenames should be ASCII slugs.
- Korean document titles belong in frontmatter and body text.
- Public manuals should include:
  - document version
  - latest update date
  - target project
  - deployment URL when relevant
  - bottom `수정 변경사항` section

### Current Public Manual Routes

- Brand definition: `/pages/brand/`
- Internal content management manual is no longer a public route.

### Codex Project Memory

- `AGENTS.md` is the repository-wide durable instruction file.
- `.agents/skills/` contains repo-local reusable Codex workflows.
- `.agents/context/` contains continuity records for future sessions.
- `.codex/config.toml` and `.codex/rules/default.rules` provide project-local Codex settings and command policy.

### GitHub Upload Workflow

- When the user asks to upload, publish, push, or deploy to GitHub, perform only the requested upload.
- Do not update `.agents/context/work-log.md`, create a follow-up log commit, check GitHub Pages, or inspect GitHub Actions unless the user explicitly asks for those extra actions.
- Work-log maintenance remains useful after meaningful implementation, documentation, deployment, or repository-management work, but it is no longer part of the default GitHub upload workflow.
- This upload-only workflow is captured in `$ol-github-upload-log`.

### GitHub Push Command Policy

- `git push origin main` is the default OL HOME upload target and may run directly when the user explicitly asks to upload, publish, push, or deploy current changes.
- Other `git push` targets should still require confirmation.

### Internal Content Management Manual

- `src/content/pages/content-management-manual.md` should not be maintained as a public homepage page.
- The OL HOME content management manual belongs at `.agents/references/ol-home-content-management-manual.md`.
- Public `pages` content should be limited to visitor-facing permanent documents such as the brand definition.

## 2026-10-30 — Unify TEXT Documents With STORY Styling

- User explicitly requested STORY styling for TEXT individual documents as well as series screens. Both collections now use the same `StoryReader.astro`, parameterized by collection.
- Keep TEXT breadcrumb/category/search metadata and canonical URLs. TEXT uses material-section/item labels while STORY keeps PART/CHAPTER labels.
- Remove the now-unused TEXT-only reader/layout. Preserve the dedicated BLOG list/detail presentation; this decision does not reintroduce a generic reader for BLOG.
- This supersedes the TEXT-specific layout restoration portion of the preceding UI-preservation decision. Keep static CSS/markup regression checks aligned with the shared STORY document structure.

## 2026-10-30 — Preserve Collection UI During Data Refactors

- Folder/metadata simplification must preserve existing TEXT/STORY document and BLOG list/detail markup/CSS contracts. Use collection-specific templates over forcing every page through one generic reader.
- Share normalized data, assets, series behavior and helpers; do not restore retired Entity/ontology fields merely to support old views.
- Search and mobile menu CSS are global component/layout assets, independent of any optional menu page stylesheet. Closed overlays must have initial HTML `hidden`/`inert` plus synchronized `aria-hidden` and explicit CSS handling.
- Extend `check:built` with static UI markup/CSS regression checks. Passing these does not imply browser interaction or visual QA has been performed.

## 2026-10-31 — Brand

- Public brand is BORIDO (보리도); OL remains the source-code core name.
- `borido.org` is a future domain; keep the current production URL and deployment configuration until the domain migration is requested.

## 2026-10-30 — Refactor Implementation Policies

- The approved simplification below is implemented and pushed in f70b680; production deployment completion has not been verified.
- Public menu folders default to public; `_drafts`/templates/dotfolders and explicit `published: false` are excluded. Hidden introductions hide their series descendants.
- Keep a committed `content-registry.json` outside the authoring vault. It records stable URLs, first-publication preparation dates, source hashes, previous paths and work routes. Existing public addresses and date/rights exceptions are preserved.
- Match unchanged moved files by content hash. For simultaneous move+edit without an active watcher or duplicate-content ambiguity, use `npm run content:move -- old new` before preparation rather than pretending identity is inferable.
- Allow Korean author-facing names and optional `001.` prefixes; code filenames remain ASCII. Support numeric-only filenames with a body H1 title.
- Use category/work/section depth for TEXT; preserve STORY series/part shape. `index.md` is an optional introduction. First H1 is displayed once, and a manual body TOC is suppressed only in site rendering in favor of the automatic TOC.
- Use relative Markdown links and general assets under `public/generated/content/`. No retired DESIGN provider/env settings remain. Wikilinks and special Obsidian embeds are out of scope.
- DESIGN prose/assets and useful Entity explanations are migrated to ordinary TEXT documents; only meaningful legacy detail redirects remain. ATLAS source HTML is archived outside public output.
- Migration inventory: `.agents/references/content-migration-inventory.json`.

## 2026-10-30 — Approved Refactor Direction (Implemented; Upload Recorded Above)

- Use the existing `src/content/` as an Obsidian vault without Vault CMS, Front Matter, or Decap CMS for this refactor.
- Simplify public content to TEXT/STORY/BLOG; remove DESIGN/NET and Entity/Ontology systems after preserving needed assets and references.
- Derive TEXT category → work/series → material section/part → item from folders; translation and research have no required correspondence.
- Parse `001.Name` numeric prefixes for ordering and hide prefixes in display labels. Do not duplicate ordering in per-document metadata.
- Adapt the currently implemented STORY series layout and link/expand behavior to TEXT. Actual tab-panel switching was discussed historically but was not adopted and is excluded.
- Accept title/body-focused writing and remove unnecessary frontmatter with matching schema/consumer cleanup. Preserve existing rights, dates, unpublished states, and links during migration.
- Full guide and unresolved operating-policy choices: `.agents/references/obsidian-content-refactor-guide.md`. The direction is implemented; remaining limits are recorded in current-state.md.

## Historical Notes

- The project previously used or referenced `ol-home` and project-page style URLs.
- Those references may remain in historical blog content but should not drive current deployment configuration.

## 2026-06-20

### TEXT/STORY Entity Links

- TEXT and STORY document frontmatter should use `entities: string[]` for document-level Entity links.
- The `entities` array may contain person, place, concept, or other Entity ids together; type is resolved from the Entity document.
- STORY document fields `primaryEntities` and `primaryPlaces` are no longer used.
- TEXT document field `primary_entity` is no longer used.
- The order of ids in `entities` is the display order for document-side name-card panels.

### Typography Scope

- The site-wide default typography should use the sans body stack for general content and UI.
- The preferred body stack order is `Pretendard` → `Noto Sans KR` → `Inter` for non-mono surfaces.
- Shared typography should stay on the sans stack by default, including badge-like metadata surfaces that previously used mono styling.
- Labels, section kickers, filter controls, navigation metadata, and ordinary descriptive text should not depend on a separate code or mono stack.
- Shared semantic label classes should prefer names that describe role rather than rendering, such as `ol-meta-label` and `ol-section-label`.

### TEXT/STORY Entity Side Panel Variants

- The shared Entity side-panel component should remain a single implementation, but TEXT and STORY must render with explicit variants.
- `TEXT` and `STORY` pages should pass `variant="text"` and `variant="story"` respectively instead of relying on a single shared visual treatment.
- Page-specific differences should be expressed through modifier classes or CSS variables, not by reintroducing mono-centered shared styling.

### DESIGN Download Filenames

- DESIGN detail-page download links for PDF and image assets should use the content title and version as the browser download filename.
- The filename format is `{title}-v{version}{original_extension}`.
- The HTML asset action remains a view/open link, not a forced download.

## 2026-06-21

### DESIGN Tag Storage

- DESIGN content should use the existing `tags` field for prefix-form tags such as `topic/정화` or `entity/수밋타`.
- The DESIGN collection no longer uses a separate `prefixTags` field.
- DESIGN sidebar filtering should group `tags` by prefix when presenting the left-hand panel.
- DESIGN prefix labels should use Korean field names such as `종류`, `주제`, `형식`, `수준`, `용도`, `프로젝트`, `인물`, and `전통`.

### Blog Thumbnail Metadata

- BLOG entries may define an optional `thumbnailAsset` frontmatter field for list-card thumbnails.
- The blog list should prefer `thumbnailAsset` and continue to fall back to the first relative Markdown image for older entries.

## 2026-06-25

### Unified Tag Storage

- Active content collections should store all tags in `tags: string[]`.
- `blog`, `text`, and `story` no longer use a separate `prefixTags` field.
- Slash-form `prefix/value` strings are the repository-wide tag syntax.
- Internal management tags such as `kind/...`, `project/...`, `feature/...`, `tool/...`, and `framework/...` may live in `tags`, but TEXT/STORY user filter UIs should not expose those prefixes.

### Content Validation Gate

- `scripts/check-content.mjs` is the required pre-build validator.
- The validator must fail on deprecated frontmatter fields, non-slash tags, missing referenced assets, missing minimum published metadata, and forbidden junk files such as `.DS_Store`.
- `npm run build` must run the validator before the Astro build.
- GitHub Actions deployment must run the same validator before site build output is produced.

### Shared Content Helper Layers

- Shared TEXT/STORY slug, grouping, and ordering helpers should live in `src/lib/content-structure.ts`.
- Shared generated-asset URL and download-filename helpers should live in `src/lib/assets.ts`.
- Shared client filtering behavior should live in `src/lib/client/content-filters.ts`.
- New TEXT/STORY/DESIGN filtering work should extend these shared modules before adding new page-local inline scripts.

### Font Loading Policy

- The default external font load should be limited to Pretendard in `BaseLayout.astro`.
- `Noto Sans KR`, `Inter`, and `JetBrains Mono` may remain in CSS fallback stacks, but the site should not depend on separate Google Fonts requests unless a later change proves they are necessary.
- Code-like surfaces should use the mono font stack token `--ol-font-mono`; general UI and content should stay on `--ol-font-ui`.

## 2026-06-26

### DESIGN Asset Provider Policy

- DESIGN frontmatter should keep provider-neutral asset values instead of storing absolute generated URLs.
- Fixed site settings and env-backed asset settings should be centralized in `site-config.mjs`, with `src/lib/site-config.ts` as the app-side adapter.
- DESIGN page assets should resolve through `getDesignAssetUrl(entryId, asset)`.
- Cross-collection references to DESIGN assets should use `design.imageAsset` keys in the form `{designEntryId}/{assetPath}` and resolve through `getDesignAssetKeyUrl()`.
- Local builds default to `/generated/design/{entryId}/{assetPath}`.
- External DESIGN storage should be enabled by setting `PUBLIC_DESIGN_ASSET_BASE_URL`; the same content metadata should work without rewriting frontmatter.
- `DESIGN_ASSET_PROVIDER=external` may skip local DESIGN asset copying during `sync:assets`.
- `DESIGN_ASSET_MANIFEST` may point to a JSON manifest of `{entryId}/{assetPath}` keys so the content validator can check external asset references without issuing network requests.
- `.env` should be reserved for environment-dependent values; the fixed production site URL remains code-managed rather than env-managed.

### Markdown DESIGN Asset Links

- Existing Markdown links that start with `/generated/design/` are tolerated as legacy content links.
- New Markdown DESIGN image and link references should use the `design-asset:{entryId}/{assetPath}` form.
- When `PUBLIC_DESIGN_ASSET_BASE_URL` is set, the Astro Markdown pipeline rewrites those links to the external DESIGN asset base URL.
- New durable content should prefer DESIGN entries, structured references, or provider-neutral asset keys over hand-written `/generated/design/...` URLs.

### Style Cleanup Scope

- Active Astro pages and shared site components should avoid inline `style` attributes.
- Standalone DESIGN HTML assets may retain internal inline styles when those styles are part of the authored visual artifact.
- DESIGN HTML assets should not load Google Fonts directly; use local/fallback font stacks unless a future asset has an explicit exception.

### TEXT And STORY Desktop TOC Pattern

- TEXT and STORY document pages should use the same desktop information architecture for document TOC behavior.
- The desktop `On this page` TOC belongs in the right-side sticky utility stack above the Entity side-panel, not in the top content toolbar.
- The desktop TOC should default to collapsed state and expand from a visible trigger that shows the heading count.
- Mobile TOC interactions should remain separate from the desktop sticky TOC pattern unless a later redesign intentionally unifies them.
- Desktop TOC links should use scroll-spy highlighting so the active `h2` or `h3` section stays visible during reading.
- On STORY document pages, the right-side sticky utility stack should offset below the sticky part navigation so it is not visually covered while scrolling.

### Shared Menu Pagination Pattern

- Menu and library list surfaces should use one shared client-side paginator instead of page-local visible-count scripts.
- The shared paginator belongs in `src/lib/client/paginated-list.ts`.
- Filtered card lists should reset to page 1 when filter state changes, then reuse the same load-more control pattern.
- Deep-link or focused-card flows such as `NET` explore should be able to reveal the page that contains the focused result without forking the pagination model.
