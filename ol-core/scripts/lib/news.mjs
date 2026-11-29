import fs from 'node:fs';
import { isIP } from 'node:net';
import path from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import schema from './news-issue.schema.json' with { type: 'json' };
import { contentFile, NEWS_JSON_DIRECTORY, readContentDirectory } from './paths.mjs';

const reviewTags = new Set(['확대 수집', '이전 자료', '경로 참고', '날짜 미확인', '원문 링크 재확인', '원문 본문 재확인']);
const invalidIdCharacter = /[^A-Za-z0-9_-]/;
const fixtureDomains = /(?:^|\.)(?:example\.(?:org|com|net)|test|invalid|example)$/;
const seoulDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', dateStyle: 'short' });

/** @typedef {{id: string, revision: number, titleKo: string, periodStart: string, periodEnd: string, checkedThrough: string, issuedOn: string, correction?: {on: string, reasonKo: string}}} NewsIssue */
/** @typedef {{id: string, category: string, categoryKo: string, baseKo: string, affiliationKo: string, activitiesKo: string, aboutUrl: string}} NewsInstitution */
/** @typedef {{publisher: string, titleOriginal: string, language: string, role: 'official' | 'reporting' | 'bibliography', url: string, publishedOn?: string, institution?: NewsInstitution}} NewsSource */
/** @typedef {{url: string, sourceUrl: string, licenseUrl?: string, altKo: string, captionKo: string, credit?: string, license?: string}} NewsImage */
/** @typedef {'news' | 'event' | 'paper' | 'book' | 'digital'} NewsKind */
/** @typedef {{id: string, kind: NewsKind, titleKo: string, summaryKo: string, bodyKo?: string[], regions: string[], countries: string[], topics: string[], sources: [NewsSource, ...NewsSource[]], image?: NewsImage, event?: {stage?: 'announced' | 'reported', startOn?: string, endOn?: string}, paper?: Record<string, string | string[]>, book?: Record<string, string | string[]>, digital?: Record<string, string>}} NewsItem */
/** @typedef {{schemaVersion: string, issue: NewsIssue, featuredIds?: string[], items: NewsItem[]}} NewsEdition */

/** @param {string} value */
function isDate(value) {
  return /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value) && !value.startsWith('0000') &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

/** @param {string} value */
function isTimestamp(value) {
  return /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(value) &&
    isDate(value.slice(0, 10)) && Number.isFinite(Date.parse(value));
}

/** @param {string} value */
function publicUrl(value) {
  if (!/^https?:\/\/[^/]/.test(value) || /[\s\\\x00-\x1f\x7f]/u.test(value)) return false;
  try {
    const link = new URL(value);
    if (link.username || link.password || /^https?:\/\/[^/?#]*@/.test(value)) return false;
    const host = link.hostname.replace(/^\[|\]$|\.$/g, '');
    if (fixtureDomains.test(host) || /(?:^|\.)(?:localhost|local)$/.test(host)) return false;
    if (isIP(host) === 4) {
      const [first, second, third] = host.split('.').map(Number);
      return first > 0 && first < 224 && first !== 10 && first !== 127 &&
        !(first === 100 && second >= 64 && second <= 127) &&
        !(first === 169 && second === 254) && !(first === 172 && second >= 16 && second <= 31) &&
        !(first === 192 && (second === 168 || (second === 0 && (third === 0 || third === 2)))) &&
        !(first === 198 && (second === 18 || second === 19 || (second === 51 && third === 100))) &&
        !(first === 203 && second === 0 && third === 113);
    }
    if (isIP(host) === 6) return /^[23]/.test(host) && !/^2001:db8:|^3fff:/i.test(host);
    return /^(?:[a-z0-9-]+\.)+[a-z0-9-]+$/i.test(host);
  } catch {
    return false;
  }
}

const validator = new Ajv2020({
  strict: false,
  formats: { date: isDate, 'date-time': isTimestamp, uri: publicUrl },
}).compile(schema);

/** @param {unknown} value @param {string} fileId @returns {NewsEdition} */
export function validateNewsEdition(value, fileId) {
  if (!validator(value)) {
    throw new Error(validator.errors?.map(error => `${error.instancePath || '/'} ${error.message}`).join(', ') || '주간호 형식 오류');
  }
  const edition = /** @type {NewsEdition} */ (value);
  const { issue, items, schemaVersion } = edition;
  if (issue.id !== fileId || invalidIdCharacter.test(issue.id)) throw new Error('파일명과 호 ID가 일치해야 합니다.');
  if (/^(?:fixture-|archive$)/i.test(issue.id)) throw new Error('공개 호에 사용할 수 없는 ID입니다.');
  if (issue.periodEnd < issue.periodStart) throw new Error('취재 기간이 역전되었습니다.');
  if (Boolean(issue.correction) !== (issue.revision > 1)) throw new Error('개정 2 이상에는 정정일과 사유가 필요합니다.');
  const latest = issue.correction?.on ?? issue.issuedOn;
  const checked = seoulDate.format(new Date(issue.checkedThrough));
  if (latest < issue.issuedOn || checked < issue.periodStart || checked > latest) {
    throw new Error('발행일·정정일·확인 마감의 범위를 확인하세요.');
  }
  const ids = new Set();
  for (const item of items) {
    if (ids.has(item.id) || invalidIdCharacter.test(item.id) || /^fixture-/i.test(item.id)) throw new Error(`중복 또는 시험 기사 ID: ${item.id}`);
    ids.add(item.id);
    const tag = item.topics.find(topic => reviewTags.has(topic.trim()));
    if (tag) throw new Error(`${item.id}: 공개 전 검수 표지 제거 필요 (${tag})`);
    if (new Set(item.sources.map(source => source.url)).size !== item.sources.length) {
      throw new Error(`${item.id}: 출처 URL이 중복됩니다.`);
    }
    if (['1.0', '1.1'].includes(schemaVersion) && item.sources.some(source => source.institution)) {
      throw new Error(`${item.id}: 기관 소개는 규격 1.2부터 지원합니다.`);
    }
    const event = item.event;
    const dates = [event?.startOn, event?.endOn, item.paper?.onlineOn, item.paper?.issueOn,
      item.book?.scheduledOn, item.book?.releasedOn, item.digital?.releasedOn,
      ...item.sources.map(source => source.publishedOn)];
    for (const date of dates) {
      if (typeof date === 'string' && !isDate(date + (date.length === 4 ? '-01-01' : date.length === 7 ? '-01' : ''))) {
        throw new Error(`${item.id}: 유효하지 않은 날짜 (${date})`);
      }
    }
    if (event?.startOn && event.endOn?.length === event.startOn.length && event.endOn < event.startOn) {
      throw new Error(`${item.id}: 행사 일정이 역전되었습니다.`);
    }
    if (item.image && !/\.[a-z][a-z0-9-]*\.?$/i.test(new URL(item.image.url).hostname)) {
      throw new Error(`${item.id}: 이미지에 공개 도메인이 필요합니다.`);
    }
  }
  if (edition.featuredIds?.some(id => !ids.has(id))) {
    throw new Error('주요 뉴스는 게재된 기사 ID만 지정할 수 있습니다.');
  }
  return edition;
}

/** @param {string} [root] @returns {NewsEdition[]} */
export function readNewsEditions(root) {
  const directory = contentFile(NEWS_JSON_DIRECTORY, root);
  if (!fs.existsSync(directory)) return [];
  const editions = [];
  const ids = new Set();
  for (const entry of readContentDirectory(directory)) {
    if (!entry.isFile() || /^[._]/.test(entry.name) || !entry.name.endsWith('.json')) continue;
    const fileId = entry.name.slice(0, -5);
    try {
      const edition = validateNewsEdition(JSON.parse(fs.readFileSync(path.join(directory, entry.name), 'utf8')), fileId);
      const id = edition.issue.id.toLowerCase();
      if (ids.has(id)) throw new Error('대소문자를 제외하면 동일한 호 ID입니다.');
      ids.add(id);
      editions.push(edition);
    } catch (error) {
      throw new Error(`${NEWS_JSON_DIRECTORY}/${entry.name}: ${error instanceof Error ? error.message : error}`);
    }
  }
  return editions.sort((a, b) => b.issue.issuedOn.localeCompare(a.issue.issuedOn) ||
    (a.issue.id === b.issue.id ? 0 : a.issue.id < b.issue.id ? 1 : -1));
}

/** @param {NewsEdition} edition @returns {{featured: NewsItem[], others: NewsItem[]}} */
export function splitFeaturedNews(edition) {
  const ids = new Set(edition.featuredIds);
  const featured = [];
  const others = [];
  for (const item of edition.items) {
    (ids.has(item.id) ? featured : others).push(item);
  }
  return { featured, others };
}

/** @param {string} id */
export function newsIssuePath(id) {
  return `/news/${id}/`;
}
