'use server'

import { prisma } from "@/libs/prisma";
import { createSession, deleteSession } from "@/utils/session";
import bcrypt from "bcrypt";
import { redirect } from "next/navigation";

// FormDataは標準で用意されている型
export async function signin(formData: FormData) {
  const email = formData.get('email');
  const password = formData.get('password');

  if (typeof email !== 'string' || typeof password !== 'string') {
    return { error: '入力内容を確認してください' };
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!adminEmail || !adminPasswordHash) {
    throw new Error('管理者情報が設定されていません');
  }

  if (email !== adminEmail) {
    return { error: 'メールアドレスまたはパスワードが違います' };
  }

  console.log('メールアドレス一致:', email === process.env.ADMIN_EMAIL);
  console.log('ハッシュ値の読み込み:', !!process.env.ADMIN_PASSWORD_HASH);

const isValid = await bcrypt.compare(
  password, 
  process.env.ADMIN_PASSWORD_HASH!
);

console.log('パスワード一致:', isValid);
  if (!isValid) {
    return { error: 'メールアドレスまたはパスワードが違います' };
  }

  await createSession('admin');

  redirect('/admin');
}

export async function logout() {
  await deleteSession();
  redirect('/login');
}

// ログイン処理実装流れ
// utils　→ action → loginページ作成