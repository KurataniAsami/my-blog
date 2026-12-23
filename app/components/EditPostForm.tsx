'use client';

import { useState, useActionState } from 'react';
import { updatePost } from '@/actions/post';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function EditPostForm({ posts }) {

  const initialState = {
    error: '',
  };

  const [categoryId, setCategoryId] = useState<string | null>(null);

  const [state, formAction, pending] = useActionState(
    updatePost,
    { error: '' }
  );

  const items = [
    // valueはテーブルのid
    { label: "React", value: "1" },
    { label: "TypeScript", value: "2" },
    { label: "Nextjs", value: "3" },
    { label: "Other", value: "4" },
  ]

  return (
    <div>
    {/* client componentにしている時はasyncは使えない */}
    {/* GETのawait getPosts()のためにasync使っている */}
    {/* そのためフォームの部分はコンポーネント化 */}
      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className='font-bold text-xl'>記事編集</h2>
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form action={formAction}>
            <div className="flex flex-col">
              <label className="mb-1" htmlFor="title">
                タイトル
              </label>
              <input
                type="text"
                id="title"
                name="title"
                className="border border-gray-300 rounded p-2"
                placeholder="タイトルを入力"
              />
            </div>

            <div className="flex flex-col gap-2 mt-3">
              <label htmlFor="content">
                本文
              </label>

              <textarea
                id="content"
                name="content"
                className="border border-gray-300 rounded p-2"
                placeholder="本文を入力"
              ></textarea>
            </div>

            <div className='mt-3'>
              <label htmlFor="category">
                カテゴリー
              </label>

              <input
                type="hidden"
                name="postCategories"
                value={categoryId ?? ''}
              />

              <Select
                items={items}
                value={categoryId}
                onValueChange={(value) => {
                  if (value !== null) {
                    setCategoryId(value);
                  }
                }}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="カテゴリーを選択" />
                </SelectTrigger>

                <SelectContent>
                  <SelectGroup>
                    {items.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              <div className='mt-2'>
                {state.error && (
                  <p className="text-red-500">
                    {state.error}
                  </p>
                )}
              </div>
            </div>

            <button type="submit"
              disabled={pending}
              className="mt-5 bg-blue-500 px-4 py-2 rounded text-white"
            >
              {pending ? '編集中...' : '編集する'}
            </button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}