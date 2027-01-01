import { MongoClient, type Db } from "mongodb";

// 개발 모드에서 파일이 다시 로드되어도 연결을 재사용하도록 전역에 보관
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

// 처음 사용할 때 클라이언트를 만들기 때문에 빌드 시점에는 환경 변수가 필요 없음
export function getDb(): Db {
  if (!globalForMongo.mongoClient) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
    }
    globalForMongo.mongoClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    });
  }

  // DB 이름은 연결 주소에 적힌 값을 사용
  return globalForMongo.mongoClient.db();
}
