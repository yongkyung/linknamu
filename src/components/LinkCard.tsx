import type { LinkItem } from "@/data/profile";

// 링크 카드 한 개 (새 탭에서 열림)
export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-xl border border-zinc-300 bg-white px-5 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900"
    >
      {link.title}
    </a>
  );
}
