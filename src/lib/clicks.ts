import { getDb } from "@/lib/mongodb";

// 링크 id를 _id로 사용해 링크마다 문서를 하나만 유지
type ClickDoc = {
  _id: string;
  count: number;
};

export type ClickCounts = Record<string, number>;

function getCollection() {
  return getDb().collection<ClickDoc>("clicks");
}

// 모든 링크의 클릭 수를 한 번에 조회
export async function getClickCounts(): Promise<ClickCounts> {
  const docs = await getCollection().find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}

// 클릭 수를 1 늘리고 늘어난 값을 반환 ($inc는 동시에 눌러도 누락되지 않음)
export async function incrementClickCount(id: string): Promise<number> {
  const doc = await getCollection().findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? 0;
}
