'use server';

import { prisma } from "@/libs/prisma"
import { verifySession } from "@/utils/session"
import { cacheTag, updateTag } from "next/cache"
import { redirect } from "next/navigation"

// 記事一覧のGET
export async function getPosts() {
  'use cache'
  cacheTag('posts')

  const posts = await prisma.blogPost.findMany({
    orderBy: {
      createdAt: 'desc'
    },
    include: {
      postCategories: {
        include: {
          category: true
        }
      }
    }
  })

  return posts;
}

// 記事詳細のGET
export async function getPost(id:number) {
  'use cache'
  cacheTag(`post-${id}`);

  const post = await prisma.blogPost.findUnique({
    where: {
      id: id
    },
    include: {
      postCategories: {  // 中間テーブル
        include: {
          category: true   // 中間テーブルからカテゴリーを取得
        }
      }
    }
  });

  if(!post) return null;

  return post;
}

// POST
// カテゴリー選択つける
export async function createPost(formData: FormData) {
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  if(!title || !content) {
    return;
  }

  // ユーザーが.envの管理者情報と照合するかチェック
  // ユーザーが自分だけなのでuserIdはなし
  try {
    const session = await verifySession();

    // 有効なセッションがなければ何もしない（nullが返る)
    if(!session) {
      return;
    }

    await prisma.blogPost.create({
      data: {
        title,
        content
      }
    });

    // tryの中の処理がエラーになったらcatchでerror(e)を出力し、returnで終了
  } catch (e) {
    console.error(e);
    return;
  }

  updateTag('posts');
  redirect('/admin')
}