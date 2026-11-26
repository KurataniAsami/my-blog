import { Suspense } from "react";
import Loader from "./Loader";
import PostList from "./components/PostList";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <div className="flex items-center justify-between m-3">
        <h1 className="inline-block text-3xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
          技術学習の日記
        </h1>
        
        <Link
          href="admin"
          className="border border-cyan-400 rounded text-cyan-400 px-3 py-2"
        >
          管理ページ
        </Link>
      </div>

      <p>学習記録や開発の記録を残していくブログです。</p>

      {/* fallback → <PostList />の読み込みが始まるまでLoaderを表示 */}
      <Suspense fallback={<Loader />}>
        <PostList />
      </Suspense>
    </div>
  );
}
