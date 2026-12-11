<div align="center">
  <h1>비움 · BIWOOM</h1>
  <p><strong>붓다의 지혜를 오늘의 삶으로</strong></p>
  <p>한 출가 수행자의 공부와 번역에서 시작한 열린 불교 서재입니다.<br>문헌과 이야기에서 만난 가르침을 읽고, 사유하고, 일상에서 실천합니다.</p>
  <p>
    <a href="https://biwoom.github.io/"><img src="https://img.shields.io/badge/OPEN_BIWOOM-805715?style=for-the-badge&amp;logo=githubpages&amp;logoColor=white" alt="비움 사이트 열기"></a>
    <a href="https://biwoom.github.io/pages/brand/"><img src="https://img.shields.io/badge/ABOUT_BIWOOM-384A43?style=for-the-badge" alt="비움 소개 읽기"></a>
  </p>
  <p>
    <a href="https://github.com/biwoom/biwoom.github.io/actions/workflows/deploy.yml"><img src="https://github.com/biwoom/biwoom.github.io/actions/workflows/deploy.yml/badge.svg?branch=main" alt="GitHub Pages 배포 상태"></a>
    <a href="astro.config.mjs"><img src="https://img.shields.io/badge/Astro-354B63?logo=astro&amp;logoColor=white" alt="Astro 설정"></a>
    <a href="package.json"><img src="https://img.shields.io/badge/Node.js-22.12%2B-38623E?logo=nodedotjs&amp;logoColor=white" alt="Node.js 22.12 이상"></a>
    <a href="content/pages/cc0.md"><img src="https://img.shields.io/badge/CC0_1.0-Reuse_Guide-635470" alt="CC0 1.0 공개 자료 이용 안내"></a>
  </p>
</div>

## 비움을 둘러보기

| 읽을거리 | 이곳에서 읽을 수 있는 글 |
| --- | --- |
| [**불교경론 열기 →**](https://biwoom.github.io/text/) | 경전과 논서의 원문·번역을 대조하고, 문헌별 연구에서 개념과 사상적 맥락을 살펴봅니다. |
| [**불전문학 열기 →**](https://biwoom.github.io/story/) | 붓다와 고승의 전기, 본생담과 설화, 순례기와 게송을 원전과 번역으로 읽습니다. |
| [**블로그 열기 →**](https://biwoom.github.io/blog/) | 비움의 공부와 번역, 운영 이야기를 한 편씩 읽습니다. 새 글은 [RSS](https://biwoom.github.io/rss.xml)로도 받아볼 수 있습니다. |

## 비움의 운영과 참여

비움은 한 출가 수행자가 불교문헌을 공부하고 연구·번역한 성과를 나누기 위해 시작한 독립 프로젝트입니다. 운영자 개인이 책임을 맡아 개발하고 유지하며, 그 바탕에는 승가 공동체의 가르침과 돌봄, 불자들의 보시가 있습니다. 운영자는 수행과 생활을 뒷받침하는 보시 가운데 그 사용 목적에 맞는 여유 재원의 일부를 연구와 번역, 콘텐츠 제작, 웹 서비스 운영에 씁니다. 받은 도움을 다시 누구에게나 열려 있는 배움으로 돌려주는 것이 비움의 운영 취지입니다. [운영 및 기여](content/pages/support.md)

> **받은 보시를 지혜의 나눔으로, 지혜의 나눔을 다시 세상의 이익으로.**

| 운영 원칙 | 비움에서 이어 가는 일 |
| --- | --- |
| **개방성** | 공개 자료는 가입이나 후원 없이 누구나 읽을 수 있습니다. 별도 조건이 없는 비움 자체 제작 자료에는 CC0 1.0을 적용합니다. 제3자의 권리와 자료에 명시된 조건을 존중합니다. [CC0 안내](content/pages/cc0.md) |
| **자발성** | 읽고 사유하고 나누는 일도 기여입니다. 오류 제보, 자료 소개, 번역·검수, 창작·교육과 웹 접근성 개선에 관한 제안을 환영합니다. [문의 및 제안](content/pages/contact.md) |
| **책임성** | 출처와 맥락을 확인할 수 있는 자료를 이해하기 쉬운 말로 전합니다. 기존 자료의 오류를 바로잡고 보존하며, 누구나 편안하게 찾고 읽을 수 있도록 검색과 모바일 열람을 개선합니다. [비움 소개](content/pages/brand.md) |

## 개발과 집필

Node.js 22.12 이상에서 저장소 루트를 열고 실행합니다. 원고는 Obsidian의 `content/` 보관함에서 작성하고, 사이트 구현은 `ol-core/`에서 관리합니다.

```sh
npm ci
npm run dev
```

[콘텐츠 관리 매뉴얼](.agents/references/biwoom-content-management-manual.md) · [에이전트 작업 지침](AGENTS.md)

<details>
<summary><strong>저장소 구조와 배포 방식</strong></summary>

### 사이트와 저장소

- 사이트: https://biwoom.github.io/
- 저장소: `biwoom/biwoom.github.io`
- Node.js: 22.12 이상
- 배포: GitHub Actions → GitHub Pages 루트 `/`

공개 주소는 `site-config.mjs`의 `SITE_URL`에서 관리합니다. 공개·개발·미리보기는 루트에서 시작합니다. 레지스트리의 문서 경로는 유지하며 예전 `/hub/` 주소에는 이관 안내를 생성합니다. 배포는 `biwoom/biwoom.github.io`의 Settings → Pages에서 GitHub Actions를 소스로 사용합니다.

### 폴더 구조

```text
content/                 # Obsidian 보관함·문서·원본 첨부
ol-core/
├── src/                 # Astro 페이지·컴포넌트·스타일·content.config.ts
├── scripts/             # 콘텐츠 처리·자산 동기화·검사
└── public/              # 고정 자산과 generated/ 파생 자산
astro.config.mjs         # 루트 Astro 설정
package.json             # 루트 개발·빌드 명령
site-config.mjs          # 브랜드·운영 URL·기본값
content-registry.json    # 문서 식별자·주소·날짜·이력
```

저장소 루트에서 기존 `npm run dev`, `npm run build` 명령을 그대로 사용합니다. 빌드 결과는 `dist/`에 생성됩니다. 경로 기준은 `ol-core/scripts/lib/paths.mjs`에서 관리합니다. 보관함 상대 경로와 레지스트리 키는 NFC로 통일하여 macOS의 자모 분해형 파일명과 Linux의 Git 체크아웃이 같은 메타정보를 사용합니다. 실제 파일명·본문·기존 문서 주소는 바꾸지 않습니다. 기존 Obsidian 보관함은 위치만 `content/`로 옮겼으므로 해당 폴더를 보관함으로 다시 열어 사용합니다. `.obsidian` 내용은 유지하며 Git에서는 제외합니다.

</details>

<details>
<summary><strong>Obsidian 집필, 공개 범위와 문서 주소</strong></summary>

### 집필

상단과 모바일 메뉴에서 경론·문학·블로그로 이동할 수 있습니다. 비움 이름을 누르면 홈으로 돌아갑니다.

Obsidian에서 `content/`를 보관함으로 엽니다. Vault CMS나 다른 CMS는 필요하지 않습니다.

```text
content/
├── text/001.중관부/001.대승현론/
│   ├── 01.번역/001.1권.md
│   └── 02.연구/001.대승현론 제1권 연구.md
├── story/001.붓다전기/001.마하붓다왐사/01.서문/01-01-예경과 저술의 서원.md
├── blog/005.비움제작일지/006.일지/작업 기록.md
└── pages/brand.md
```

제목과 본문만 작성해도 됩니다.

```markdown
# 대승현론 제1권

본문을 작성합니다.

## 소제목
```

첫 H1을 제목으로 사용하며, H1이 없으면 파일명에서 번호·확장자를 뺀 이름을 사용합니다. 기존 `title` 예외가 있으면 우선합니다. `001.md`처럼 번호만 있는 파일은 본문에 H1 제목을 작성하세요.

폴더·파일의 `001.` 같은 숫자는 정렬에 사용하고 화면에서는 숨깁니다. `/text/`는 문헌 목록, `/story/`는 작품 카드가 기본입니다. 각 메뉴의 카테고리 탭은 별도 페이지로 이동하며, 카테고리 카드에서 해당 문헌·작품 목록을 엽니다. 기본 화면 하단에는 기존 읽기 화면으로 연결되는 최근 공개 글을 최대 세 편 표시합니다. 두 메뉴 모두 최상위 폴더는 카테고리입니다. 빈 카테고리를 Git에 보관하려면 해당 폴더에 `.gitkeep`을 둡니다. 문헌 화면의 자료 구분 버튼은 첫 자료로 이동하며, 전체 자료는 펼침 목록으로 표시됩니다. 번역과 연구는 독립적인 목록입니다. TEXT 문헌·문서 화면은 청회색 학술형 구성과 명조 본문, 데스크톱 3단 보조 패널 및 집중 모드를 제공하며, STORY와 각주·글자 크기·복사 동작을 공유합니다.

소개가 필요하면 문헌 또는 시리즈 폴더에 `index.md`를 추가합니다. 필수는 아닙니다. 대표 이미지·태그·설명도 필수가 아닙니다. 태그를 쓰려면 `tags: [수메다, 수밋따]`처럼 접두어 없이 작성합니다. TEXT·STORY·BLOG 개별 문서의 제목 아래에 해당 문서의 태그만 표시하며, 시리즈 태그는 상속하지 않습니다. BLOG 메뉴에서는 태그 버튼과 연도 필터를 함께 사용할 수 있습니다.

블로그 원고는 기존 시리즈·카테고리 폴더 안에 작성하고, 공개 글은 포스트 목록에 표시합니다. 이전 포스트와 첨부는 `content/blog/_drafts/` 아래에 원래 폴더 구조로 보관합니다. 안내 문서의 개편 전 원본은 `content/pages/_drafts/2026-12-11/`에서 찾을 수 있습니다.

### 초안·첨부파일

- `_drafts/`와 `_templates/`, `.obsidian/`은 사이트에서 제외합니다.
- 공개용 메뉴 폴더의 문서는 기본 공개 대상입니다. 로컬 편집 내용은 업로드·배포 후 실제 사이트에 반영됩니다.
- 기존 `published: false`는 유지됩니다. 시리즈의 `index.md`가 비공개이면 하위 문서도 숨깁니다.
- `_drafts`와 `published: false`는 사이트 출력 범위를 정합니다. 접근 제한이 필요한 조사·검수·승인 기록은 배포 저장소 밖의 제한된 공간에 보관합니다.
- 개별 자료로 보여줄 PDF·이미지·HTML은 자료 구분 폴더에 직접 둡니다.
- 여러 문서에서 함께 쓰는 첨부는 원고에서 상대 경로로 연결합니다.
- 문서 전용 보조 파일은 문서 옆 `assets/`에 두고 일반 Markdown 상대 링크로 연결합니다.
- YAML은 선택 사항입니다. 날짜·권리·설명 등의 예외에만 사용합니다. 위키링크·Obsidian 블록 임베드는 현재 지원하지 않으므로 일반 Markdown 링크를 사용하세요.

### 주소와 날짜

`content-registry.json`은 자동 관리되는 원본 색인입니다. 문서 URL·최초 공개 준비일·해시·문헌 주소·과거 경로 매핑을 보존하므로 콘텐츠와 함께 Git에 보관합니다. 빌드 산출물이 아닙니다. 기본 작성자·언어·권리는 `site-config.mjs`에서 관리하며 개별 권리 예외를 우선합니다.

일반적인 이동·개명은 내용 해시로 감지해 문서 주소를 유지합니다. **개발 서버를 끈 상태에서 이동과 본문 편집을 함께 수행하면** 자동 식별이 안 될 수 있습니다. 이 경우 준비·빌드 전에 다음 명령으로 기존 문서를 연결하세요.

```sh
npm run content:move -- "text/이전경로.md" "text/새경로.md"
```

같은 내용의 문서가 여러 개이면 자동 이동 감지는 모호할 수 있습니다. 파일명 접두어를 변경해도 내용이 유지되면 주소를 보존합니다. 문헌 폴더 전체 이동도 기존 색인이 있는 상태에서 처리하세요. BLOG의 기존 날짜는 보존되며, 새 공개 문서는 처음 준비할 때 날짜를 기록합니다. 정확한 과거 발행일이 필요하면 선택적으로 `date`를 지정합니다.

비공개 첨부는 비공개 `index.md`가 있는 전용 폴더 또는 `_drafts`에 둡니다. 공개 글도 참조하는 공유 첨부는 공개입니다. `_assets`를 제외한 `_` 경로는 배포하지 않습니다. 상세 공개 범위는 관리 매뉴얼을 따릅니다.

소개 문서의 주소는 문헌 주소와 같습니다. 최초 공개 준비일은 한국 날짜를 사용합니다. 레지스트리가 사라졌다면 Git에서 복원하세요. 신규 보관함만 `npm run prepare:content -- --init`으로 생성합니다. 레지스트리가 갱신되면 콘텐츠와 함께 커밋합니다. 커밋된 레지스트리와 `HEAD`의 일치를 확인할 때는 `npm run check:registry`를 사용합니다.

</details>

<details>
<summary><strong>검사 명령과 OL 코어</strong></summary>

### 개발·검증

로컬 검사는 [변경 영향별 검증 기준](AGENTS.md#local-verification)에 따라 고릅니다. 저장소 문서나 작은 CSS 수정은 변경분과 관련 링크·선택자를 확인합니다. 콘텐츠 규칙을 검증할 때는 `npm run check:content`, 타입에 영향을 주는 코드를 바꿀 때는 `npm run typecheck`를 사용합니다. 공개 주소나 사이트 생성 결과를 확인해야 할 때는 `npm run build`로 새 산출물을 만들고 대상 페이지를 검사합니다. 전체 회귀 검사가 필요한 변경에는 `npm run check`를 사용합니다.

`npm run check:dev`는 임시 프로젝트와 로컬 개발 서버로 콘텐츠 갱신을 확인합니다. `check:live`는 기존 명령의 호환 별칭입니다. `check:built`는 로컬 `dist/`를 대상으로 합니다.

- `ol-core/scripts/lib/content.mjs`: 이름·본문·경로의 공통 해석
- `ol-core/src/content.config.ts`: 정규화된 데이터 스키마와 로더
- `ol-core/scripts/prepare-content.mjs`: 고정 주소·날짜 색인 관리
- `ol-core/src/lib/library.ts`: 공통 계층과 자료 목록
- `ol-core/scripts/remark-content.mjs`: 제목 중복 방지·내부 링크 변환
- `ol-core/scripts/sync-content-assets.mjs`: 일반 첨부파일 동기화
- `ol-core/public/generated/content/`: 파생 자산. 직접 수정하거나 커밋하지 않음

DESIGN·NET·엔터티·온톨로지 전용 기능은 제거했습니다. 기존 시각자료와 설명은 일반 자료로 이관한 뒤 사용자 요청으로 일부 삭제되었습니다. 현재 공개 목적지가 존재하는 과거 주소만 안내합니다. ATLAS 이관의 근거는 `.agents/references/content-migration-inventory.json`과 작업 기록에 남아 있습니다.

자세한 집필 규칙은 [비움 콘텐츠 관리 매뉴얼](.agents/references/biwoom-content-management-manual.md), 개편 기록은 [Obsidian 구조 개편 가이드](.agents/references/obsidian-content-refactor-guide.md)를 확인하세요.

</details>

## 수정 변경사항

v1.24 · 2026-12-11 · 비움

경론·문학·블로그를 중심으로 사이트와 집필 방법을 소개하고, 첫 화면의 미리보기를 텍스트와 바로가기로 바꾸었습니다.
