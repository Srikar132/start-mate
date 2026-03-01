const TemplatePage = ({ template }: { template: any }) => {
  return (
    <div className="py-12 flex flex-col w-full border border-white">
      <h1 className="text-4xl font-bold mb-2 text-gray-800 dark:text-white">{template.title}</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6">{template.description}</p>

      <div className="flex gap-2 mb-6">
        {template?.tools?.map((tool: string) => (
          <span
            key={tool}
            className={`text-sm font-medium px-2 py-1 rounded-full border border-gray-300 dark:border-gray-600`}
          >
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
};

export default TemplatePage;
