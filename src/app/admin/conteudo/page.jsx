import { getSiteContent } from '@/lib/content';
import ContentEditor from '../ContentEditor';

export default async function ConteudoPage() {
  const content = await getSiteContent();
  return <ContentEditor initialContent={content} />;
}
