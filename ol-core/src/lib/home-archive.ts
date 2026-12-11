import { getCollection } from "astro:content";
import { getLibrary } from "./library";

export const publicationDay = new Intl.DateTimeFormat("en-CA", {
  dateStyle: "short", timeZone: "Asia/Seoul",
});

export async function getArchiveWorks() {
  const [text, story] = await Promise.all([getLibrary("text"), getLibrary("story")]);
  const counts = { text: 0, story: 0 };
  const works = [...text, ...story].flatMap(work => {
    const documents = work.entries.filter(entry => entry.collection !== "materials" && entry.data.kind === "document");
    const latest = documents.reduce<typeof documents[number] | undefined>((newest, entry) =>
      !newest || entry.data.date > newest.data.date ? entry : newest, undefined);
    if (!latest) return [];
    const section = latest.collection === "text" ? "text" : "story";
    counts[section] += documents.length;
    let updated = work.meta?.data.updated;
    for (const entry of documents) {
      const revision = entry.data.updated;
      if (revision && (!updated || revision > updated)) updated = revision;
    }
    return [{
      key: work.key, url: work.url, title: work.label, category: work.category,
      kind: latest.collection === "text" ? "경론" : "문학",
      count: documents.length, date: latest.data.date, updated,
      originalTitle: work.originalTitle, originalTitleLang: work.originalTitleLang,
      bibliography: work.bibliography, description: work.description,
    }];
  }).sort((a, b) => b.date.getTime() - a.date.getTime() || a.key.localeCompare(b.key, "ko"));
  return { works: works.slice(0, 9), counts };
}

export type ArchiveWork = Awaited<ReturnType<typeof getArchiveWorks>>["works"][number];

export async function getArchivePosts() {
  const posts = await getCollection("blog", entry => entry.data.published && entry.data.kind === "document");
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime()).slice(0, 3).map(({ data }) => {
    return {
      url: data.url, category: data.category, day: publicationDay.format(data.date),
      title: data.title,
      description: data.description,
    };
  });
}

export type ArchivePost = Awaited<ReturnType<typeof getArchivePosts>>[number];
