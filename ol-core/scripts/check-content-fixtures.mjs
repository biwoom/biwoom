import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  nameInfo,
  categoryFolders,
  categoryUrl,
  isPublicSource,
  hash,
  compareNames,
  normalize,
  folderParts,
  mediaEntries,
  publicationDay,
} from "./lib/content.mjs";
import { prepare } from "./prepare-content.mjs";
import { validate } from "./check-content.mjs";
import { readHomeHtmlCards, selectTodayArticles } from "./lib/home-html-cards.mjs";
function fixture(fn) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "ol-content-"));
  try {
    fs.writeFileSync(path.join(root, "content-registry.json"), JSON.stringify({version:1, files:{},folders:{},redirects:{},aliases:{}}));
    fs.mkdirSync(
      path.join(root, "content/text/001.중관부/001.대승현론/01.번역"),
      { recursive: true },
    );
    return fn(root);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}
const rel = "text/001.중관부/001.대승현론/01.번역/001.1권.md";
function write(root, relative, body) {
  const p = path.join(root, "content", relative);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, body);
  return p;
}
test("content metadata keeps registration and optional update dates separate", () => fixture(root => {
  const original = "---\ndate: 2026-11-13\n---\n\n# 대승현론 제1권\n";
  write(root, rel, original);
  const registry = prepare(root);
  assert.equal(normalize(rel, original, registry, root).updated, undefined);

  const revised = original.replace("date: 2026-11-13", "date: 2026-11-13\nupdated: 2026-12-11");
  const data = normalize(rel, revised, registry, root);
  assert.equal(data.date.toISOString(), "2026-11-13T00:00:00.000Z");
  assert.equal(data.updated.toISOString(), "2026-12-11T00:00:00.000Z");
  assert.throws(() => normalize(rel, revised.replace("2026-12-11", "unknown"), registry, root), /invalid updated/);
}));
test("published library edits record a revision once and keep the registration date", () => fixture(root => {
  const intro = "text/001.중관부/001.대승현론/index.md";
  write(root, intro, "# 문헌 소개");
  write(root, rel, "# 첫글");
  const initial = prepare(root);
  for (const file of [intro, rel]) assert.equal(initial.files[file].updated, undefined);

  // A checkout or a filesystem touch is not an editorial change.
  fs.utimesSync(path.join(root, "content", rel), new Date(), new Date());
  assert.deepEqual(prepare(root), initial);
  for (const file of [intro, rel]) {
    const source = file === intro ? "# 새 문헌 소개" : "# 첫글\n\n본문 보충";
    write(root, file, source);
    const registry = prepare(root);
    const record = registry.files[file];
    assert.equal(record.date, initial.files[file].date);
    assert.equal(record.updated, publicationDay());
    assert.equal(publicationDay(normalize(file, source, registry, root).updated), record.updated);
    // A later build with the same content keeps the stored revision day.
    record.updated = "2026-11-25";
    fs.writeFileSync(path.join(root, "content-registry.json"), JSON.stringify(registry));
    assert.equal(prepare(root).files[file].updated, "2026-11-25");
  }
}));
test("work indexes supply independent optional bibliography fields without changing document identity", () => fixture(root => {
  for (const section of ["text", "story"]) {
    const work = `${section}/001.분류/001.새문헌`;
    const index = `${work}/index.md`;
    const doc = `${work}/01.번역/001.첫글.md`;
    write(root, doc, "# 첫글");
    const source = "---\noriginalTitle: 書名\noriginalTitleLang: zh-Hant\nbibliography: 전2권\ndescription: 새 소개\n---\n# 새문헌";
    write(root, index, source);
    const registry = prepare(root);
    const read = text => normalize(index, text, registry, root);
    const data = read(source);
    assert.deepEqual([data.originalTitle, data.originalTitleLang, data.bibliography, data.description],
      ["書名", "zh-Hant", "전2권", "새 소개"]);
    assert.equal(read("---\nbibliography: 새 판본\n---\n# 새문헌").bibliography, "새 판본");
    const legacy = read("# 새문헌\n\n기존 소개");
    assert.equal(legacy.originalTitle, undefined);
    assert.equal(legacy.bibliography, undefined);
    assert.equal(legacy.description, "기존 소개");
    assert.equal(legacy.url, data.url);
    assert.throws(() => normalize(doc, source, registry, root), /work index.md/);
    assert.throws(() => read(source.replace("전2권", "[1, 2]")), /bibliography must be a string/);
  }
}));
test("HTML cards follow their own date, require a public article and extract only the marked content", () =>
  fixture(root => {
    const articles = [
      { id: "older", title: "이전 원고", published: true, publishedAt: "2026-11-04", order: 1 },
      { id: "newer", title: "새 원고", published: true, publishedAt: "2026-11-20", order: 2 },
      { id: "draft", title: "초안", published: false, order: 3 },
    ];
    const pixel = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a/e0AAAAASUVORK5CYII=";
    const html = (id, date, body) => `<!doctype html><head><style>body { margin: 0 }</style></head>
      <body><main><article class="story-card" data-article-id="${id}" data-card-date="${date}">
      <h2 id="fixture-title" style="color: red" class="story-card-title">이야기</h2>${body}
      </article><p>제작 메모</p></main></body>`;
    const published = articles.filter(article => article.published);
    assert.deepEqual(selectTodayArticles(published, readHomeHtmlCards(articles, root)).map(article => article.id), ["newer"]);
    write(root, "illustration/fixture.png", Buffer.from(pixel, "base64"));
    write(root, "article/html/older.html", html("older", "2026-11-24",
      '<img src="../../illustration/fixture.png" alt="그림"><a href="/story/">출전</a>'));
    write(root, "article/html/newer.html", html("newer", "2026-11-21",
      `<img src="data:image/png;base64,${pixel}" alt="그림">`));
    write(root, "article/html/draft.html", html("draft", "2026-11-26", '<img src="./pending.png">'));
    const cards = readHomeHtmlCards(articles, root);
    assert.deepEqual([...cards.keys()].sort(), ["newer", "older"]);
    assert.deepEqual(selectTodayArticles(published, cards).map(article => article.id), ["older", "newer"]);
    const card = cards.get("older");
    assert.match(card.html, /<h3 class="story-card-title">이야기<\/h3>/);
    assert.match(card.html, /src="\/generated\/content\/illustration\/fixture.png"/);
    assert.match(card.html, /href="\/story\/"/);
    assert.match(card.slideHtml, /<span>출전<\/span>/);
    assert.doesNotMatch(card.slideHtml, /<a\b/);
    assert.match(card.deferredSlideHtml, /data-home-today-src="\/generated\/content\/illustration\/fixture.png"/);
    assert.doesNotMatch(card.deferredSlideHtml, /\ssrc=/);
    assert.doesNotMatch(card.html, /제작 메모|style=|data-article-id|fixture-title/);
    assert.match(cards.get("newer").images[0].source, /^article-html\/[a-f0-9]{64}\.png$/);

    const invalid = "article/html/unknown.html";
    write(root, invalid, html("unknown", "2026-11-27", ""));
    assert.throws(() => readHomeHtmlCards(articles, root), /Unknown Markdown article ID/);
    write(root, invalid, html("older", "2026-11-27", ""));
    assert.throws(() => readHomeHtmlCards(articles, root), /Duplicate HTML card/);
    write(root, "article/html/older.html", html("older", "2026-02-30", ""));
    assert.throws(() => readHomeHtmlCards(articles, root), /article\/html\/older\.html: Set data-card-date/);
    write(root, "article/html/older.html", html("older", "2026-11-27", "<style>body { color: red }</style>"));
    assert.throws(() => readHomeHtmlCards(articles, root), /Unsupported <style>/);
  }));
test("Today's carousel takes at most five HTML cards and breaks date ties in article order", () => {
  const articles = Array.from({ length: 7 }, (_, order) => ({ id: `story-${order}`, title: `이야기 ${order}`, order }));
  const cards = new Map(articles.slice(1).map(article => [article.id, {
    date: article.order === 6 ? "2026-11-27" : "2026-11-26",
  }]));
  assert.deepEqual(selectTodayArticles(articles, cards).map(article => article.id), [
    "story-6", "story-1", "story-2", "story-3", "story-4",
  ]);
  assert.deepEqual(selectTodayArticles([], cards), []);
  assert.deepEqual(selectTodayArticles(articles, new Map(), { fallback: false }), []);
  assert.equal(selectTodayArticles(articles, new Map()).length, 1);
});
test("numeric names preserve title digits and accept different padding", () => {
  assert.deepEqual(nameInfo("001.1권.md"), { label: "1권", order: 1 });
  assert.equal(nameInfo("001.md").order, 1);
  assert.deepEqual(["10.연구", "002.번역", "참고"].sort(compareNames), [
    "002.번역",
    "10.연구",
    "참고",
  ]);
});
test("YAML-free headings and independent material sections normalize", () =>
  fixture((root) => {
    write(root, rel, "# 대승현론 제1권\n\n본문입니다.");
    const r = prepare(root);
    const d = normalize(
      rel,
      fs.readFileSync(path.join(root, "content", rel), "utf8"),
      r,
      root,
    );
    assert.equal(d.title, "대승현론 제1권");
    assert.equal(d.category, "중관부");
    assert.equal(d.series, "대승현론");
    assert.equal(d.part, "번역");
    assert.equal(d.published, true);
    assert.equal(
      folderParts(rel.replace("01.번역", "02.연구")).seriesPath,
      d.seriesKey,
    );
    assert.deepEqual(validate(root), []);
  }));
test("STORY display titles drop chapter numbers repeated from the filename", () =>
  fixture((root) => {
    const cases = [
      ["01-00-서문.md", "# 01-00 서문", "서문"],
      ["01-01-2-전승.md", "# 01-01-2 전승", "전승"],
      ["01-02-전기.md", "# 전기", "전기"],
      ["01-03-자료.md", "# 02-03 자료", "02-03 자료"],
      ["01-04-제목.md", "---\ntitle: 01-04 지정 제목\n---\n# 01-04 제목", "01-04 지정 제목"],
      ["01-05-다섯 가지.md", "제목 없는 본문", "다섯 가지"],
    ].map(([name, body, title]) => [`story/전기/판본/첫 파트/${name}`, body, title]);
    for (const [source, body] of cases) write(root, source, body);
    const registry = prepare(root);
    for (const [source, body, title] of cases) {
      assert.equal(normalize(source, body, registry, root).title, title, source);
    }
  }));
test("moves and numeric renames preserve URL and first-publication date", () =>
  fixture((root) => {
    const a = write(root, rel, "# 제목\n\n내용");
    const before = prepare(root).files[rel];
    const target = rel.replace("001.1권.md", "010.제목변경.md");
    fs.renameSync(a, path.join(root, "content", target));
    const after = prepare(root).files[target];
    assert.equal(after.url, before.url);
    assert.equal(after.date, before.date);
  }));
test("drafts, private configuration and auxiliary images are excluded; direct PDF is included", () =>
  fixture((root) => {
    write(root, "text/_drafts/private.md", "# 비공개");
    write(root, "text/.obsidian/cache.md", "# 설정");
    write(
      root,
      "text/001.중관부/001.대승현론/01.번역/assets/image.png",
      "image",
    );
    write(root, rel.replace(".md", ".pdf"), "%PDF-test");
    const r = prepare(root);
    assert.equal(Object.keys(r.files).length, 1);
    assert.ok(r.files[rel.replace(".md", ".pdf")]);
    const media = mediaEntries(root);
    assert.equal(media.length, 1);
    assert.equal(media[0].data.format, "PDF");
    assert.equal(media[0].data.title, "1권");
  }));
test("unpublished intro hides its documents; rights overrides remain intact", () =>
  fixture((root) => {
    write(
      root,
      "text/001.중관부/001.대승현론/index.md",
      "---\npublished: false\n---\n# 소개",
    );
    write(root, rel, "---\nlicense: CC-BY\nrightsHolder: 원저자\n---\n# 제목");
    const r = prepare(root);
    const d = normalize(
      rel,
      fs.readFileSync(path.join(root, "content", rel), "utf8"),
      r,
      root,
    );
    assert.equal(d.published, false);
    assert.equal(d.license, "CC-BY");
    assert.equal(d.rightsHolder, "원저자");
  }));
test("missing assets and removed schema fields are actionable errors", () =>
  fixture((root) => {
    write(
      root,
      rel,
      "---\nentities: [old-id]\n---\n# 제목\n\n![없음](./missing.png)",
    );
    const errors = validate(root);
    assert.ok(errors.some((e) => e.includes("entities")));
    write(root, rel, "# 제목\n\n![없음](./missing.png)");
    assert.ok(validate(root).some((e) => e.includes("missing local target")));
  }));
test("same displayed filename in two independent sections gets distinct URLs", () =>
  fixture((root) => {
    write(root, rel, "# 번역");
    write(root, rel.replace("01.번역", "02.연구"), "# 독립 연구");
    const r = prepare(root);
    const urls = Object.values(r.files).map((x) => x.url);
    assert.equal(new Set(urls).size, 2);
  }));
test("series folder renames preserve the work route and old document links", () =>
  fixture((root) => {
    write(root, rel, "# 제목");
    const before = prepare(root);
    const work = "text/001.중관부/001.대승현론";
    const oldUrl = before.folders[work].url;
    fs.renameSync(
      path.join(root, "content", work),
      path.join(root, "content/text/001.중관부/002.대승현론 수정"),
    );
    const after = prepare(root);
    const newRel = rel.replace("001.대승현론", "002.대승현론 수정");
    assert.equal(
      after.folders["text/001.중관부/002.대승현론 수정"].url,
      oldUrl,
    );
    assert.equal(after.aliases[rel], newRel);
  }));
test("publication date is not assigned to an explicitly unpublished new document", () =>
  fixture((root) => {
    const p = write(root, rel, "---\npublished: false\n---\n# 제목");
    assert.equal(prepare(root).files[rel].date, null);
    fs.writeFileSync(p, "# 제목");
    assert.match(prepare(root).files[rel].date, /^\d{4}-\d{2}-\d{2}$/);
  }));

test("STORY categories preserve legacy series and document identity after moving", () =>
  fixture((root) => {
    const oldSeries = "story/010.붓다 스토리";
    const oldDoc = `${oldSeries}/010.파트/001.첫 이야기.md`;
    const intro = "# 붓다 스토리\n\n소개";
    const body = "# 첫 이야기\n\n본문";
    write(root, `${oldSeries}/index.md`, intro);
    write(root, oldDoc, body);
    const registry = {
      version: 1, aliases: {}, redirects: {},
      folders: { [oldSeries]: { title: "붓다 스토리", url: "/story/buddha-story/" } },
      files: {
        [`${oldSeries}/index.md`]: { id: "intro", url: "/story/buddha-story/", date: "2026-01-01", hash: hash(intro), seriesKey: oldSeries },
        [oldDoc]: { id: "chapter", url: "/story/buddha-story/first/", date: "2026-01-02", hash: hash(body), seriesKey: oldSeries },
      },
    };
    fs.writeFileSync(path.join(root, "content-registry.json"), JSON.stringify(registry));
    const newSeries = "story/001.불전문학/010.붓다 스토리";
    fs.mkdirSync(path.join(root, "content/story/001.불전문학"), { recursive: true });
    fs.renameSync(path.join(root, "content", oldSeries), path.join(root, "content", newSeries));
    const after = prepare(root);
    const newDoc = oldDoc.replace(oldSeries, newSeries);
    const normal = normalize(newDoc, body, after, root);
    assert.equal(normal.category, "불전문학");
    assert.equal(normal.categoryOrder, 1);
    assert.equal(normal.series, "붓다 스토리");
    assert.equal(normal.part, "파트");
    assert.equal(normal.seriesUrl, "/story/buddha-story/");
    assert.equal(normal.url, "/story/buddha-story/first/");
    assert.equal(after.files[newDoc].id, "chapter");
    assert.equal(after.files[newDoc].date, "2026-01-02");
    assert.equal(after.files[`${newSeries}/index.md`].url, normal.seriesUrl);
    assert.deepEqual(validate(root), []);
  }));
test("empty categories are sorted, retain their labels, and exclude reserved folders", () =>
  fixture((root) => {
    for (const name of ["002.선시(禪詩)", "001.불전문학", "_drafts", ".obsidian", "assets", "_assets"])
      fs.mkdirSync(path.join(root, "content/story", name), { recursive: true });
    const categories = categoryFolders("story", root);
    assert.deepEqual(categories.map((category) => category.label), ["불전문학", "선시(禪詩)"]);
    assert.ok(categories.every((category) => /^\/story\/category\/[a-f0-9]+\/$/.test(category.url)));
    assert.equal(new Set(categories.map((category) => category.url)).size, 2);
  }));
test("STORY requires category/series/part/document and keeps private series hidden", () =>
  fixture((root) => {
    const series = "story/001.불전문학/010.시리즈";
    const doc = `${series}/010.파트/001.문서.md`;
    write(root, `${series}/index.md`, "---\npublished: false\n---\n# 비공개 시리즈");
    write(root, doc, "# 숨긴 이야기");
    const registry = prepare(root);
    assert.equal(normalize(doc, "# 숨긴 이야기", registry, root).published, false);
    assert.deepEqual(validate(root), []);
    write(root, "story/010.옛시리즈/010.파트/001.이전 구조.md", "# 이전 구조");
    assert.ok(validate(root).some((error) => error.includes("expected category/work/section/document")));
  }));

for (const collection of ["text", "story"]) {
  test(`${collection} category indexes are metadata with canonical category URLs, authored labels and private descendants`, () => fixture(root => {
    const category = `${collection}/010.폴더명`;
    const index = `${category}/index.md`;
    const doc = `${category}/001.작품/01.본문/001.자료.md`;
    const body = '# 카테고리 표시명\n\n이야기를 읽는 카테고리 소개입니다.\n';
    write(root, index, body);
    write(root, `${category}/001.작품/index.md`, '# 작품 소개\n');
    write(root, doc, '# 실제 문서\n\n본문\n');
    write(root, `${category}/_assets/private.svg`, '<svg/>');
    const registry = prepare(root);
    const meta = normalize(index, body, registry, root);
    const document = normalize(doc, '# 실제 문서\n\n본문\n', registry, root);
    assert.equal(meta.kind, 'category');
    assert.equal(meta.url, categoryUrl(category));
    assert.equal(meta.categoryKey, category);
    assert.equal(document.kind, 'document');
    assert.equal(document.category, '카테고리 표시명');
    assert.equal(document.categoryKey, category);
    assert.ok(!registry.folders[`${collection}/standalone`]);
    const folder = categoryFolders(collection, root).find(item => item.key === category);
    assert.equal(folder.label, '카테고리 표시명');
    assert.equal(folder.description, '이야기를 읽는 카테고리 소개입니다.');
    assert.deepEqual(validate(root), []);
    const privateBody = `---\npublished: false\n---\n${body}`;
    write(root, index, privateBody);
    const privateRegistry = prepare(root);
    assert.ok(!categoryFolders(collection, root).some(item => item.key === category));
    assert.equal(normalize(doc, '# 실제 문서', privateRegistry, root).published, false);
    assert.equal(isPublicSource(`${category}/_assets/private.svg`, privateRegistry, root, { asset: true }), false);
    for (const field of ['id', 'url', 'date', 'hash']) assert.equal(privateRegistry.files[doc][field], registry.files[doc][field]);
    assert.deepEqual(validate(root), []);
  }));
}


test('BLOG category derives from its series child folder and preserves post identity on moves', () => fixture(root => {
  const old='blog/001.불교/001.교학/guide/index.md';
  const source='# 교학 글\n\n본문';
  fs.mkdirSync(path.join(root,'content',path.dirname(old)),{recursive:true});
  fs.writeFileSync(path.join(root,'content',old),source);
  const before=prepare(root), record={...before.files[old]};
  let data=normalize(old,source,before,root);
  assert.equal(data.category,'교학'); assert.equal(data.categoryOrder,1);
  assert.equal(data.kind,'document'); assert.equal(data.seriesKey,'blog/001.불교');
  const next='blog/002.실천/002.수행/guide/index.md';
  fs.mkdirSync(path.join(root,'content/blog/002.실천/002.수행'),{recursive:true});
  fs.renameSync(path.join(root,'content/blog/001.불교/001.교학/guide'),path.join(root,'content/blog/002.실천/002.수행/guide'));
  const after=prepare(root);data=normalize(next,source,after,root);
  assert.equal(data.category,'수행'); assert.equal(data.categoryOrder,2);
  assert.equal(data.url,record.url); assert.equal(data.date.toISOString().slice(0,10),record.date);
  assert.equal(after.files[next].id,record.id);
  assert.equal(folderParts('blog/loose.md').category,'');
}));
