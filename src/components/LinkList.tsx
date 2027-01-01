"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

// 클릭 수는 늘기만 하므로, 응답 순서가 뒤바뀌어도 더 큰 값을 유지
function mergeCounts(prev: Counts, next: Counts): Counts {
  const merged = { ...prev };
  for (const [id, count] of Object.entries(next)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

// 링크 카드 목록 + 클릭 수 조회 및 집계
export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옴
  useEffect(() => {
    const controller = new AbortController();

    async function loadCounts() {
      try {
        const res = await fetch("/api/clicks", { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: Counts = await res.json();
        setCounts((prev) => mergeCounts(prev, data));
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("클릭 수 조회 실패:", error);
        }
      }
    }

    loadCounts();
    return () => controller.abort();
  }, []);

  // 링크 이동은 막지 않고, 저장된 뒤 서버가 알려 준 값으로 갱신
  async function handleClick(id: string) {
    try {
      const res = await fetch(`/api/clicks/${id}`, {
        method: "POST",
        keepalive: true, // 페이지를 떠나도 요청이 취소되지 않게 함
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { count }: { count: number } = await res.json();
      setCounts((prev) => mergeCounts(prev, { [id]: count }));
    } catch (error) {
      console.error("클릭 수 저장 실패:", error);
    }
  }

  return (
    <ul className="mt-10 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
