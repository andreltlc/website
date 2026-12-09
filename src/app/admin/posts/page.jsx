import { listAllPosts } from '@/lib/posts';
import PostsManager from './PostsManager';

export default async function PostsPage() {
  const posts = await listAllPosts();
  return <PostsManager initialPosts={posts} />;
}
