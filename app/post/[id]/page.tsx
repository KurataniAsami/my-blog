import { getPost } from "@/actions/post"
import BlgDetailPage from "@/app/components/BlogDetail"
import { Suspense } from "react"

type Props = {
  params: Promise<{ id: string }>
}

// 記事データ取得
export default function BlogDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<p>読み込み中</p>}>
      <BlogDetailContent params={params} />
    </Suspense>
  )
}

// 取得したデータを表示
async function BlogDetailContent({ params }: Props) {
  const { id } = await params;

  const post = await getPost(Number(id));

  if(!post) return <p>記事が見つかりません</p>

  return (
    <div>
      <BlgDetailPage
        post={post}
      />
    </div>
  )
}
