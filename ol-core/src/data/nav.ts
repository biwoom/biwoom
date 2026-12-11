import { url } from "../lib/url";

export interface NavItem {
  href: string;
  label: string;
  visible?: boolean;
}

export const sharedMenuVisibility = { cards: false, news: false, media: false, ebook: false, blogSeries: false };

export const navItems: NavItem[] = [
  { href: url("/articles/"), label: "카드", visible: sharedMenuVisibility.cards },
  { href: url("/text"), label: "경론" },
  { href: url("/story"), label: "문학" },
  { href: url("/news/"), label: "뉴스", visible: sharedMenuVisibility.news },
];
