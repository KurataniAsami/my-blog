import bcrypt from 'bcrypt';

async function main() {
  const password = 'ログインに使う元のパスワード';
  const hash = await bcrypt.hash(password, 10);

  console.log(JSON.stringify(hash));
}

main();