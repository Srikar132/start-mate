import TemplatePage from '@/components/Template';
import { getTemplate } from '@/lib/actions';

const page = async ({ params }: { params: Promise<{ title: string }> }) => {
  const title = (await params)?.title;

  const template = await getTemplate(title);

  return <TemplatePage template={template} />;
};

export default page;
