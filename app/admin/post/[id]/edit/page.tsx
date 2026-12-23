import { getPosts } from '@/actions/post';
import EditPostForm from '@/app/components/EditPostForm';

export default async function EditPostPage() {

  const posts = await getPosts();

  return (
    <div>
    {/* client componentにしている時はasyncは使えない */}
    {/* GETのawait getPosts()のためにasync使っている */}
    {/* そのためフォームの部分はコンポーネント化 */}
      <EditPostForm posts={posts}/>
    </div>
  );
}