import Link from "next/link";
import CategoryTag from "./CategoryTag";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card"

type Props = {
  post: {
    id: number;
    title: string;
    content: string;
    postCategories: {
      id: number;
      category: {
        name: string;
      };
    }[];
  };
};

export default async function BlgDetailPage({ post }  
  : Props) {

  return (
    <div>
      <p className="text-2xl my-3 ml-8">{post.title}</p>

      <div className="ml-8">
        {post.postCategories.map((item) => (
          <CategoryTag
            key={item.id}
            name={item.category.name}
          />
        ))}
      </div>

      <Card className="mx-8 mt-5">
        <CardHeader>
          
        </CardHeader>
        <CardContent className="text-gray-400">
          <div>
            {post.content}
          </div>
        </CardContent>
      </Card>

      <div className="mt-8">
        <Link href="/"
          className="ml-8 border border-gray-600 rounded px-4 py-2 text-gray-400
            hover:border-cyan-400 hover:text-cyan-400 transition-colors duration-300
            hover:bg-gray-900"
        >
          ← 記事一覧に戻る
        </Link>
      </div>
    </div>
  )
}