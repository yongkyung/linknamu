// 프로필과 링크 데이터 (현재는 보여 주기용 더미 값 — 나중에 실제 내용으로 교체)

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  emoji: string;
};

export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  imageUrl: "/profile.jpg",
};

export const links: LinkItem[] = [
  { id: "github", title: "깃허브", url: "https://github.com/yongkyung", emoji: "🚀" },
  { id: "blog", title: "블로그", url: "https://blog.naver.com/fanfare", emoji: "📝" },
  { id: "email", title: "이메일", url: "mailto:fanfare71@gmail.com", emoji: "📩" },
];
