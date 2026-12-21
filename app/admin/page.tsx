import { logout } from "@/actions/auth";
import { getPosts } from "@/actions/post";
import {
  Card,
} from "@/components/ui/card"
import Link from "next/link";

export default async function AdminTopPage() {
  const posts = await getPosts();
  
    if(!posts) {
      return <p>記事がありません。</p>
    }

  return (
    <div>
      <div className="flex items-center justify-between mx-5 mt-5">
        <h1>記事管理</h1>
        <Link
          href="/admin/create"
          className="border border-cyan-400 text-cyan-400 rounded px-1 py-2"
        >
          ＋新規記事
        </Link>
      </div>

      <ul className="mt-5 mx-5">
        <Card className="border border-gray-700 bg-gray-900">
          {posts.map((post) => (
            <li key={post.id}>
              <div className="group flex items-center justify-between
                p-4 hover:bg-gray-800 transition-colors duration-300
                  border-b"
              >
                {/* 記事タイトル */}
                <div className="flex items-center">
                  <Link
                    href={`/post/${post.id}`}
                    className="w-[200px]">
                    <p className="text-white font-bold text-xl
                      group-hover:text-cyan-400 transition-colors duration-200"
                    >
                      {post.title}
                    </p>
                  </Link>

                  {/* カテゴリー */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {post.postCategories.map((item) => (
                      <span
                        key={item.id}
                        className="text-xs font-mono font-bold
                        text-purple-500 border border-purple-500
                        px-2 py-1"
                      >
                        #{item.category.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 編集 */}
                <div className="text-gray-300 text-sm
                  border border-gray-300 rounded px-2 py-1">
                  <Link href={`/admin/post/${post.id}/edit`}>
                    編集
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </Card>
      </ul>

      <form action={logout}>
        <button
          type="submit"
          className="border border-white m-5"
          style={{
            backgroundColor: 'transparent',
            border: 'none',
            color: '#fff',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          ログアウト
        </button>
      </form>
    </div>
  )
}