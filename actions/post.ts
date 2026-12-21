'use server';

import { prisma } from "@/libs/prisma"
import { verifySession } from "@/utils/session"
import { cacheTag, updateTag } from "next/cache"
import { redirect } from "next/navigation"

type PostState = {
  error: string;
};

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
// useActionStateを用いた実装
export async function createPost(
  prevState: { error: string },
  formData: FormData
): Promise<PostState> {
  // formDataでフォームの入力内容を受け取る。 getでそれを取り出す
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  const categoryValue = formData.get('postCategories');

  const postCategoryId = Number(categoryValue);
  
  // フォームの入力内容をチェックする
  // 正常の場合はDBへ保存処理を実行しリダイレクト、 エラーの場合はerrorを返す
  if (typeof title !== 'string' || !title.trim()) {
    return { error: 'タイトルを入力してください。' };
  }

  if (typeof content !== 'string' || !content.trim()) {
    return { error: '本文を入力してください。' };
  }

  if (!categoryValue) {
    return { error: 'カテゴリーを選択してください。' };
  }

  if (!title || !content || !postCategoryId) {
    return { error: 'すべての項目を入力してください。' };
  }

  // ユーザーが.envの管理者情報と照合するかチェック
  // ユーザーが自分だけなのでuserIdはなし
  try {
    const session = await verifySession();

    // 有効なセッションがなければ何もしない（nullが返る)
    if(!session) {
      return { error: 'ログインしてください。' };
    }

    await prisma.blogPost.create({
      data: {
        title,
        content,
        postCategories: {
          create: {
            category: {
              connect: {
                id:  postCategoryId,
              },
            },
          },
        },
      },
    });

    // tryの中の処理がエラーになったらcatchでerror(e)を出力し、returnで終了
  } catch (e) {
    console.error(e);
    return { error: '記事の作成に失敗しました。' };
  }

  updateTag('posts');
  redirect('/admin')
}

// 更新
export async function updatePost(
  prevState: { error: string },
  formData: FormData
): Promise<PostState> {
  const id = Number(formData.get('id'));

  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  await prisma.blogPost.update({
    where: {
      id,
    },
    data: {
      title,
      content,
    },
  });

  updateTag('posts');
  updateTag('post-${id}');

  redirect('/admin')
}