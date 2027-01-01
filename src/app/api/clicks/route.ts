import { connection } from "next/server";
import { getClickCounts } from "@/lib/clicks";

// 모든 링크의 클릭 수 조회
export async function GET() {
  // 빌드 시점이 아니라 요청이 올 때마다 실행
  await connection();

  try {
    return Response.json(await getClickCounts());
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json(
      { error: "클릭 수를 불러오지 못했습니다." },
      { status: 500 },
    );
  }
}
