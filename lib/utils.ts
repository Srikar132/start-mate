import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const toolColorMap: Record<string, string> = {
  react: 'text-blue-500',
  vite: 'text-violet-500',
  vue: 'text-green-500',
  angular: 'text-red-600',
  svelte: 'text-orange-500',
  next: 'text-black dark:text-white',
  nuxt: 'text-green-700',
  tailwind: 'text-cyan-500',
  bootstrap: 'text-purple-600',
  node: 'text-green-600',
  express: 'text-gray-700 dark:text-gray-300',
  typescript: 'text-blue-700',
  javascript: 'text-yellow-400',
  html: 'text-orange-600',
  css: 'text-blue-600',
  python: 'text-yellow-500',
  java: 'text-red-700',
  csharp: 'text-purple-700',
  php: 'text-indigo-500',
  ruby: 'text-red-500',
  flask: 'text-gray-800 dark:text-gray-200',
  django: 'text-green-800',
  docker: 'text-blue-400',
  git: 'text-orange-600',
  github: 'text-gray-900 dark:text-white',
  firebase: 'text-yellow-500',
  graphql: 'text-pink-500',
  mongodb: 'text-green-700',
  mysql: 'text-blue-800',
  postgresql: 'text-indigo-700',
  redis: 'text-red-600',
};
