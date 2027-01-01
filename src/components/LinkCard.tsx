import type { LinkItem } from "@/data/profile";

// 링크 카드 한 개 (웹 주소는 새 탭에서 열림, mailto: 등은 현재 탭에서 처리)
export default function LinkCard({ link }: { link: LinkItem }) {
  const isWebLink = link.url.startsWith("http");

  return (
    <a
      href={link.url}
      target={isWebLink ? "_blank" : undefined}
      rel={isWebLink ? "noopener noreferrer" : undefined}
      className="block w-full rounded-xl border border-zinc-300 bg-white px-5 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900"
    >
      <span aria-hidden="true" className="mr-2">
        {link.emoji}
      </span>
      {link.title}
    </a>
  );
}
