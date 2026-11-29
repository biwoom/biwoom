import { newsActivities, newsFacetLabels, type NewsFacet, type NewsPairs } from '../news-display';

const bookmarkKey = 'ol-news-bookmarks';
const articleKeyPattern = /^[A-Za-z0-9][A-Za-z0-9_-]{0,79}\/[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/;
const fold = (text: string) => text.normalize('NFC').toLocaleLowerCase();

function readBookmarks(): Set<string> {
  try {
    const items: unknown = JSON.parse(localStorage.getItem(bookmarkKey) ?? '[]');
    return new Set(
      Array.isArray(items)
        ? items.filter(
            (item): item is string => typeof item === 'string' && articleKeyPattern.test(item),
          )
        : [],
    );
  } catch {
    return new Set();
  }
}

type CatalogEntry = { section: string; title: string; url: string; context?: string };

export function initNewsEdition(root: HTMLElement) {
  const issue = root.dataset.newsEdition!;
  const tabs = root.querySelector<HTMLElement>('[data-news-tabs]')!;
  const buttons = [...tabs.querySelectorAll<HTMLButtonElement>('[data-news-facet]')];
  const reading = root.querySelector<HTMLElement>('[data-news-reading]')!;
  const heading = root.querySelector<HTMLElement>('[data-news-category-title]')!;
  const categories = root.querySelector<HTMLElement>('[data-news-categories]')!;
  const option = categories.querySelector<HTMLTemplateElement>('template')!.content.firstElementChild!;
  const form = root.querySelector<HTMLFormElement>('[data-news-filter]')!;
  const query = form.querySelector<HTMLInputElement>('input')!;
  const tocDisclosure = reading.querySelector<HTMLDetailsElement>('[data-news-toc-disclosure]')!;
  const mobileToc = window.matchMedia('(max-width: 700px)');
  const syncToc = () => {
    tocDisclosure.open = !mobileToc.matches;
  };
  syncToc();
  mobileToc.addEventListener('change', syncToc);
  const result = root.querySelector<HTMLElement>('[data-news-result]')!;
  const bookmarkView = root.querySelector<HTMLElement>('[data-news-bookmarks-view]')!;
  const bookmarkStatus = root.querySelector<HTMLElement>('[data-news-bookmark-status]')!;
  const bookmarkCards = root.querySelector<HTMLElement>('[data-news-bookmarked-cards]')!;
  const bookmarkLinks = root.querySelector<HTMLElement>('[data-news-bookmark-links]')!;
  const status = root.querySelector<HTMLElement>('[data-news-status]')!;
  const toc = new Map(
    [...root.querySelectorAll<HTMLElement>('[data-news-toc]')].map((li) => [li.dataset.newsToc!, li]),
  );
  const rows = [...reading.querySelectorAll<HTMLElement>('[data-news-article]')].map((card) => {
    const id = card.dataset.newsArticle!;
    const title = card.querySelector<HTMLHeadingElement>('[data-news-title]')!;
    const terms = [...card.querySelectorAll<HTMLElement>('[data-news-term]')].map(
      (node) => node.textContent ?? '',
    );
    const pairs = JSON.parse(card.dataset.newsFacets!) as Record<NewsFacet, NewsPairs>;
    terms.push(
      title.textContent ?? '',
      ...[...pairs.region, ...pairs.country].map(([, label]) => label),
    );
    return { id, card, title, terms: terms.map(fold), pairs, toc: toc.get(id)! };
  });
  const byId = new Map(rows.map((row) => [row.id, row]));
  const storyGroups = [...reading.querySelectorAll<HTMLElement>('[data-news-story-group]')].map(
    (group) => ({
      cards: [...group.querySelectorAll<HTMLElement>('[data-news-article]')],
      empty: group.querySelector<HTMLElement>('[data-news-group-empty]')!,
    }),
  );
  const selected = new Map<NewsFacet, string>();
  let facet: NewsFacet = 'region';
  let view: NewsFacet | 'bookmarks' = facet;
  let saved = readBookmarks();
  let catalog: Promise<Map<string, CatalogEntry>> | undefined;
  let request = 0;

  function drawCategories() {
    heading.textContent = newsFacetLabels[facet][1];
    const counts = new Map<string, { label: string; count: number }>();
    if (facet === 'activity') {
      for (const label of newsActivities) counts.set(label, { label, count: 0 });
    }
    for (const row of rows) {
      for (const [key, label] of new Map(row.pairs[facet])) {
        const entry = counts.get(key);
        if (entry) entry.count++;
        else counts.set(key, { label, count: 1 });
      }
    }
    const entries = [...counts];
    if (facet !== 'activity') entries.sort(([, a], [, b]) => a.label.localeCompare(b.label, 'ko'));
    const all = ['', { label: newsFacetLabels[facet][2], count: rows.length }] as const;
    categories.replaceChildren(
      ...[all, ...entries].map(([key, { label, count }]) => {
        const button = option.cloneNode(true) as HTMLButtonElement;
        button.dataset.newsOption = key;
        button.setAttribute('aria-pressed', String((selected.get(facet) ?? '') === key));
        button.disabled = count === 0;
        if (key) {
          button.children[0].replaceChildren();
          button.children[0].classList.add('news-region-dot');
        }
        button.children[1].textContent = label;
        button.children[2].textContent = String(count);
        return button;
      }),
    );
  }

  function applyFilters() {
    const category = selected.get(facet);
    const term = fold(query.value.trim());
    for (const button of categories.querySelectorAll<HTMLButtonElement>('[data-news-option]')) {
      button.setAttribute('aria-pressed', String((category ?? '') === button.dataset.newsOption));
    }
    let count = 0;
    for (const row of rows) {
      const visible =
        (!category || row.pairs[facet].some(([key]) => key === category)) &&
        (!term || row.terms.some((text) => text.includes(term)));
      row.card.hidden = !visible;
      row.toc.hidden = !visible;
      if (visible) count++;
    }
    for (const { cards, empty } of storyGroups) empty.hidden = cards.some((card) => !card.hidden);
    result.textContent = count ? `${count}건 / 전체 ${rows.length}건` : '조건에 맞는 기사가 없습니다.';
  }

  function paintBookmarks() {
    for (const card of root.querySelectorAll<HTMLElement>('[data-news-article]')) {
      const button = card.querySelector<HTMLButtonElement>('[data-news-bookmark]')!;
      const enabled = saved.has(`${issue}/${card.dataset.newsArticle}`);
      button.hidden = false;
      button.setAttribute('aria-pressed', String(enabled));
      button.title = enabled ? '북마크 해제' : '북마크 추가';
    }
  }

  function loadCatalog() {
    catalog ??= fetch(root.dataset.newsCatalog!)
      .then(async (response) => {
        if (!response.ok) throw new Error('뉴스 목록을 읽지 못했습니다.');
        const entries: CatalogEntry[] = await response.json();
        return new Map(
          entries.flatMap((entry) => {
            const location = /^\/news\/([^/]+)\/#([^/]+)$/.exec(entry.url);
            return entry.section === 'NEWS' && location
              ? [[`${location[1]}/${location[2]}`, entry] as const]
              : [];
          }),
        );
      })
      .catch((error) => {
        catalog = undefined;
        throw error;
      });
    return catalog;
  }

  async function renderBookmarks(restoreFocus = false) {
    const generation = ++request;
    const own: HTMLElement[] = [];
    const others: string[] = [];
    for (const key of [...saved].reverse()) {
      const [issueId, id] = key.split('/');
      if (issueId !== issue) {
        others.push(key);
        continue;
      }
      const row = byId.get(id);
      if (!row) continue;
      const clone = row.card.cloneNode(true) as HTMLElement;
      clone.hidden = false;
      clone.removeAttribute('aria-labelledby');
      const title = clone.querySelector<HTMLElement>('[data-news-title]')!;
      title.removeAttribute('id');
      title.querySelector('a')!.href = clone.querySelector<HTMLAnchorElement>('.news-permalink')!.href;
      const details = clone.querySelector('details')!;
      details.open = false;
      own.push(clone);
    }
    bookmarkCards.replaceChildren(...own);
    bookmarkLinks.replaceChildren();
    paintBookmarks();
    if (restoreFocus)
      (
        bookmarkCards.querySelector<HTMLButtonElement>('[data-news-bookmark]') ?? buttons.at(-1)
      )?.focus();
    const printCount = (count: number) =>
      count ? `보관한 기사 ${count}건` : '기사의 북마크 아이콘을 누르면 여기에 모입니다.';
    bookmarkStatus.textContent = others.length
      ? '보관한 기사를 불러오는 중입니다.'
      : printCount(own.length);
    if (!others.length) return;
    try {
      const entries = await loadCatalog();
      if (generation !== request || view !== 'bookmarks') return;
      const links = others.flatMap((key) => {
        const entry = entries.get(key);
        if (!entry) return [];
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = entry.url;
        a.textContent = entry.title;
        li.append(a);
        if (entry.context) {
          const context = document.createElement('small');
          context.textContent = entry.context;
          li.append(context);
        }
        return [li];
      });
      bookmarkLinks.replaceChildren(...links);
      bookmarkStatus.textContent = printCount(own.length + links.length);
    } catch {
      if (generation === request && view === 'bookmarks') {
        bookmarkStatus.textContent = '다른 발행호에서 보관한 기사를 불러오지 못했습니다.';
      }
    }
  }

  function activate(next: typeof view) {
    view = next;
    for (const button of buttons) {
      const active = button.dataset.newsFacet === next;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    }
    const bookmarks = next === 'bookmarks';
    reading.hidden = bookmarks;
    bookmarkView.hidden = !bookmarks;
    if (bookmarks) {
      void renderBookmarks();
    } else {
      facet = next;
      reading.setAttribute('aria-labelledby', `news.tab-${facet}`);
      drawCategories();
      applyFilters();
    }
  }

  function revealAnchor() {
    const row = byId.get(location.hash.slice(1));
    if (!row) return;
    if (view === 'bookmarks') activate(facet);
    if (row.card.hidden) {
      selected.delete(facet);
      query.value = '';
      applyFilters();
    }
    row.card.querySelector('details')!.open = true;
    row.title.focus({ preventScroll: true });
    row.title.scrollIntoView({ block: 'start' });
  }

  function showImageFallback(image: HTMLImageElement) {
    const fallback = image.parentElement?.querySelector<HTMLElement>('[data-news-image-error]');
    if (!fallback) return;
    image.hidden = true;
    fallback.hidden = false;
  }

  root.addEventListener(
    'error',
    (event) => {
      if (event.target instanceof HTMLImageElement) showImageFallback(event.target);
    },
    true,
  );
  for (const image of root.querySelectorAll<HTMLImageElement>('.news-photo img')) {
    if (image.complete && !image.naturalWidth) showImageFallback(image);
  }
  root.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLButtonElement>('[data-news-bookmark]');
    if (button) {
      const id = button.closest<HTMLElement>('[data-news-article]')!.dataset.newsArticle!;
      const key = `${issue}/${id}`;
      const updated = readBookmarks();
      if (updated.has(key)) updated.delete(key);
      else updated.add(key);
      try {
        localStorage.setItem(bookmarkKey, JSON.stringify([...updated]));
      } catch {
        status.textContent = '이 브라우저에 북마크를 저장할 수 없습니다.';
        status.hidden = false;
        return;
      }
      status.hidden = true;
      saved = updated;
      if (view === 'bookmarks') void renderBookmarks(true);
      else paintBookmarks();
    }
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (link?.hash === location.hash) revealAnchor();
  });
  categories.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLButtonElement>('[data-news-option]');
    if (!button) return;
    selected.set(facet, button.dataset.newsOption!);
    applyFilters();
  });
  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('reset', (event) => {
    event.preventDefault();
    query.value = '';
    selected.delete(facet);
    applyFilters();
    query.focus();
  });
  query.addEventListener('input', applyFilters);
  for (const button of buttons)
    button.addEventListener('click', () => activate(button.dataset.newsFacet as typeof view));
  tabs.addEventListener('keydown', (event) => {
    const index = buttons.indexOf(event.target as HTMLButtonElement);
    if (index < 0) return;
    const next: Record<string, number> = {
      ArrowLeft: (index + buttons.length - 1) % buttons.length,
      ArrowRight: (index + 1) % buttons.length,
      Home: 0,
      End: buttons.length - 1,
    };
    const target = buttons[next[event.key]];
    if (!target) return;
    event.preventDefault();
    target.click();
    target.focus();
  });
  window.addEventListener('hashchange', revealAnchor);
  window.addEventListener('storage', (event) => {
    if (event.key !== bookmarkKey && event.key !== null) return;
    saved = readBookmarks();
    if (view === 'bookmarks') void renderBookmarks();
    else paintBookmarks();
  });

  reading.id = 'news.edition-panel';
  reading.setAttribute('role', 'tabpanel');
  activate(facet);
  paintBookmarks();
  tabs.hidden = false;
  categories.hidden = false;
  form.hidden = false;
  revealAnchor();
}
