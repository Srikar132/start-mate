import Feature from '@/components/ui/feature';
import { Code, Layers, Moon, Package, Puzzle, Terminal } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: <Terminal size={24} />,
      title: 'Fast CLI Initialization',
      description: 'Create new projects in seconds',
    },
    {
      icon: <Puzzle size={24} />,
      title: 'Prebuilt Templates',
      description: 'Choose from a variety of starter templates',
    },
    {
      icon: <Code size={24} />,
      title: 'Easy Config & Extendability',
      description: 'Customize to your needs with simple APIs',
    },
    {
      icon: <Moon size={24} />,
      title: 'Dark Mode Ready',
      description: 'Built with dark themes in mind from day one',
    },
    {
      icon: <Layers size={24} />,
      title: 'Plugin Support',
      description: 'Extend functionality with community plugins',
    },
    {
      icon: <Package size={24} />,
      title: 'Zero Dependencies',
      description: 'Lightweight with minimal footprint',
    },
  ];

  return (
    <div className="mt-10">
      <h2 className="text-2xl lowercase text-center text-white mb-3">Why StartMate?</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  relative z-10 py-10">
        {features.map((feature, index) => (
          <Feature key={feature.title} {...feature} index={index} />
        ))}
      </div>
    </div>
  );
};

export default FeaturesSection;
