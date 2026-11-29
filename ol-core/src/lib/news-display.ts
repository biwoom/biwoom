import type { NewsItem } from '../../scripts/lib/news.mjs';

export const newsKinds = {
  news: '불교계 소식',
  event: '행사',
  paper: '학술연구',
  book: '도서·출판',
  digital: '디지털 자료',
};
export const newsRoles = { official: '기관 원자료', reporting: '취재 보도', bibliography: '서지 확인' };
export const newsTerms: Record<string, string> = {
  announced: '행사 예고',
  reported: '결과 보고',
  'journal-article': '학술지 논문',
  preprint: '사전공개본',
  'conference-paper': '학술대회 발표',
  thesis: '학위논문',
  review: '서평',
};
export const newsTypeFields = {
  event: { startOn: '행사 시작', endOn: '행사 종료', stage: '행사 성격' },
  paper: {
    authors: '저자',
    journal: '학술지',
    doi: 'DOI',
    onlineOn: '온라인 공개',
    issueOn: '권호 발행',
    publicationType: '자료 유형',
  },
  book: {
    authors: '저자',
    translators: '역자',
    publisher: '출판사',
    isbn: 'ISBN',
    editionKo: '판본',
    scheduledOn: '출간 예정',
    releasedOn: '출간일',
  },
  digital: {
    provider: '제공처',
    resourceTypeKo: '자료 유형',
    releasedOn: '공개일',
    identifier: '식별자',
  },
};
export const newsFacetLabels = {
  region: ['권역별', '권역별로 읽기', '모든 권역'],
  country: ['국가별', '국가별로 읽기', '모든 국가'],
  kind: ['유형별', '유형별로 읽기', '모든 유형'],
  institution: ['기관별', '기관별로 읽기', '모든 기관'],
  activity: ['활동 분류별', '활동 분류별로 읽기', '모든 활동'],
};
export type NewsFacet = keyof typeof newsFacetLabels;
export type NewsPairs = [key: string, label: string][];
export const newsActivities = [
  '자선기부',
  '교육연구',
  '신행',
  '수행',
  '구호·복지',
  '문화·유산',
  '불교 신행',
  '사회적 기여',
];
const countryNames = new Intl.DisplayNames(['ko'], { type: 'region' });
export const newsCountryName = (code: string) => countryNames.of(code) ?? code;

export function newsFacets(item: NewsItem): Record<NewsFacet, NewsPairs> {
  return {
    region: item.regions.map((region) => [region, region]),
    country: item.countries.map((code) => [code, newsCountryName(code)]),
    kind: [[item.kind, newsKinds[item.kind]]],
    institution: item.sources.map((source) => [
      source.institution?.id ?? source.publisher,
      source.publisher,
    ]),
    activity: newsActivities
      .filter((activity) => item.topics.includes(activity))
      .map((activity) => [activity, activity]),
  };
}
