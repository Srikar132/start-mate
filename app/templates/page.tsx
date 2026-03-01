import Card from '@/components/CustomCard';
import { getData } from '@/lib/actions';
const page = async () => {
  const templates = await getData();

  return (
    <div className="w-full mt-5">
      <h2 className="text-xl  text-white mb-3">Templates</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  relative py-10 ">
        {templates.map((template, index) => (
          <Card
            key={index}
            title={template.title}
            description={template.description}
            tools={template.tools}
            tags={template.tags}
          />
        ))}
      </div>
    </div>
  );
};

export default page;
