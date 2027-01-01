import { links } from "@/data/profile";
import { incrementClickCount } from "@/lib/clicks";

// 링크 하나의 클릭 수를 1 증가
export async function POST(
  _request: Request,
  { params }: RouteContext<"/api/clicks/[id]">,
) {
  const { id } = await params;

  // 등록된 링크만 허용해 임의의 문서가 생기지 않게 함
  if (!links.some((link) => link.id === id)) {
    return Response.json(
      { error: "존재하지 않는 링크입니다." },
      { status: 404 },
    );
  }

  try {
    return Response.json({ count: await incrementClickCount(id) });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json(
      { error: "클릭 수를 저장하지 못했습니다." },
      { status: 500 },
    );
  }
}
