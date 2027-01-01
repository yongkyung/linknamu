import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { profile, links } from "@/data/profile";

// 메인 페이지: 상단 프로필 + 하단 링크 카드 목록 (모바일 우선)
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-6 py-16">
      <ProfileHeader profile={profile} />
      <LinkList links={links} />
    </main>
  );
}
