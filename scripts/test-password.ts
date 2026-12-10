import 'dotenv/config';
import bcrypt from 'bcrypt';

async function main() {
  const password = 'ログイン画面に入力している元のパスワード';
  const hash = process.env.ADMIN_PASSWORD_HASH;

  if (!hash) {
    console.log('ハッシュ値を読み込めていません');
    return;
  }

  console.log('ハッシュ値の形式:', /^\$2[aby]\$10\$/.test(hash));
  console.log('ハッシュ値の長さ:', hash.length);

  const result = await bcrypt.compare(password, hash);

  console.log('パスワード照合:', result);
}

main();