import Image from "next/image";
import type { Profile } from "@/data/profile";

// 원형 프로필 사진 + 이름 + 한 줄 소개
export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={128}
        height={128}
        priority
        unoptimized
        className="h-28 w-28 rounded-full border-2 border-emerald-600 object-cover sm:h-32 sm:w-32"
      />
      <h1 className="mt-5 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
        {profile.bio}
      </p>
    </header>
  );
}
