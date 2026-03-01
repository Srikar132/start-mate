import { cn } from '@/lib/utils';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { animate } from 'motion';
import { useEffect } from 'react';

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        'max-w-sm w-full mx-auto p-8 rounded-xl border border-[rgba(255,255,255,0.10)] dark:bg-[rgba(40,40,40,0.70)] bg-gray-100 shadow-[2px_4px_16px_0px_rgba(248,248,248,0.06)_inset] group',
        className
      )}
    >
      {children}
    </div>
  );
};

export const CardTitle = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h3 className={cn('text-lg font-semibold text-gray-800 dark:text-white py-2', className)}>
      {children}
    </h3>
  );
};

export const CardDescription = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={cn(
        'text-sm font-normal line-clamp-2 text-neutral-600 dark:text-neutral-400 max-w-sm',
        className
      )}
    >
      {children}
    </p>
  );
};

export function Skeleton({ tools = [] }: { tools: string[] }) {
  const scale = [1, 1.1, 1];
  const transform = ['translateY(0px)', 'translateY(-4px)', 'translateY(0px)'];

  const displayTools =
    tools.length > 0 ? tools : ['default1', 'default2', 'default3', 'default4', 'default5'];

  const selectedTools = displayTools.slice(0, 5);

  const sequence = selectedTools.map((_, index) => [
    `.circle-${index + 1}`,
    {
      scale,
      transform,
    },
    { duration: 0.8 },
  ]);

  useEffect(() => {
    animate(sequence, {
      // @ts-ignore
      repeat: Infinity,
      repeatDelay: 1,
    });
  }, [sequence]);

  const getSizeClass = (index: number) => {
    switch (index % 5) {
      case 0:
        return 'h-8 w-8';
      case 1:
        return 'h-12 w-12';
      case 2:
        return 'h-16 w-16';
      case 3:
        return 'h-12 w-12';
      case 4:
        return 'h-8 w-8';
      default:
        return 'h-10 w-10';
    }
  };

  return (
    <div className="p-8 overflow-hidden h-full relative flex items-center justify-center">
      <div className="flex flex-row shrink-0 justify-center items-center gap-2">
        {selectedTools.map((tool, index) => (
          <div className="flex flex-row items-center gap-1">
            <Container key={index} className={`${getSizeClass(index)} circle-${index + 1}`}>
              {tool ? (
                <div
                  className={`flex px-3 items-center justify-center text-sm font-medium p-1 ${clsx({
                    'text-blue-500': tool === 'react',
                    'text-violet-500': tool === 'vite',
                  })}`}
                >
                  {tool}
                </div>
              ) : (
                <DefaultIcon />
              )}
            </Container>
            <Plus
              className={`${clsx({
                hidden: index === selectedTools.length - 1,
              })}`}
              size={15}
            />
          </div>
        ))}
      </div>

      <div className="h-40 w-px absolute top-20 m-auto z-40 bg-gradient-to-b from-transparent via-cyan-500 to-transparent animate-move">
        <div className="w-10 h-32 top-1/2 -translate-y-1/2 absolute -left-10">
          <Sparkles />
        </div>
      </div>
    </div>
  );
}
const Sparkles = () => {
  const randomMove = () => Math.random() * 2 - 1;
  const randomOpacity = () => Math.random();
  const random = () => Math.random();
  return (
    <div className="absolute inset-0">
      {[...Array(12)].map((_, i) => (
        <motion.span
          key={`star-${i}`}
          animate={{
            top: `calc(${random() * 100}% + ${randomMove()}px)`,
            left: `calc(${random() * 100}% + ${randomMove()}px)`,
            opacity: randomOpacity(),
            scale: [1, 1.2, 0],
          }}
          transition={{
            duration: random() * 2 + 4,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            top: `${random() * 100}%`,
            left: `${random() * 100}%`,
            width: `2px`,
            height: `2px`,
            borderRadius: '50%',
            zIndex: 1,
          }}
          className="inline-block bg-black dark:bg-white"
        ></motion.span>
      ))}
    </div>
  );
};

export const CardSkeletonContainer = ({
  className,
  children,
  showGradient = true,
}: {
  className?: string;
  children: React.ReactNode;
  showGradient?: boolean;
}) => {
  return (
    <div
      className={cn(
        'h-[10rem] rounded-xl z-40',
        className,
        showGradient &&
          'bg-neutral-300 dark:bg-[rgba(40,40,40,0.70)] [mask-image:radial-gradient(50%_50%_at_50%_50%,white_0%,transparent_100%)]'
      )}
    >
      {children}
    </div>
  );
};

const Container = ({ className, children }: { className?: string; children: React.ReactNode }) => {
  return (
    <div
      className={cn(
        `h-16 w-fit  flex items-center justify-center bg-[rgba(248,248,248,0.01)]
    shadow-[0px_0px_8px_0px_rgba(248,248,248,0.25)_inset,0px_32px_24px_-16px_rgba(0,0,0,0.40)]
    `,
        className
      )}
    >
      {children}
    </div>
  );
};

const DefaultIcon = () => (
  <div className="flex items-center justify-center text-gray-400">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  </div>
);
