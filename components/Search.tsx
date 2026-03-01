'use client';

import { disablePageScroll, enablePageScroll } from '@fluejs/noscroll';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Search as SearchIcon, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const Search = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  // Handle keyboard shortcut (Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: any) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }

      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Prevent body scroll when search is open
  useEffect(() => {
    if (isOpen) {
      disablePageScroll();
    } else {
      enablePageScroll();
    }

    return () => {
      enablePageScroll();
    };
  }, [isOpen]);

  return (
    <>
      {/* Search Trigger Button */}
      <div
        onClick={() => setIsOpen(true)}
        className="flex hover:bg-neutral-900 cursor-pointer items-center justify-between w-fit bg-neutral-950/80 text-neutral-300 rounded-xl sm:px-3 sm:py-2 sm:shadow-sm border border-neutral-800 transition-all duration-200"
      >
        <div className="flex items-center gap-2">
          <SearchIcon
            size={16}
            className="opacity-80 max-sm:w-5 max-sm:h-5 hover:opacity-100 transition-opacity"
          />
          <p className="bg-transparent max-sm:hidden focus:outline-none text-sm text-neutral-400 w-30">
            Search...
          </p>
        </div>
        <kbd className="ml-4 rounded max-lg:hidden bg-neutral-800 px-2 py-0.5 text-xs font-medium text-neutral-400 border border-neutral-700">
          ⌘K
        </kbd>
      </div>

      {/* Search Modal with Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Search Container */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="fixed top-1/2 -translate-y-1/2 inset-x-0 mx-auto max-w-2xl w-full z-50 px-4"
            >
              <div className="bg-[#1E2939] backdrop-blur-md border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden">
                {/* Search Header */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-800">
                  <SearchIcon size={18} className="text-neutral-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search anything..."
                    className="bg-transparent w-full focus:outline-none text-sm text-neutral-200 placeholder-neutral-500"
                    autoFocus
                  />
                  <div className="flex items-center gap-2">
                    {query && (
                      <button
                        onClick={() => setQuery('')}
                        className="p-1 rounded-md hover:bg-neutral-800 text-neutral-500"
                      >
                        <X size={16} />
                      </button>
                    )}
                    <kbd className="hidden sm:flex items-center justify-center rounded bg-neutral-800 px-2 py-1 text-xs font-medium text-neutral-400 border border-neutral-700">
                      ESC
                    </kbd>
                  </div>
                </div>

                <div className="px-2 py-4 max-h-[70vh] overflow-y-auto">
                  {query ? (
                    <div className="space-y-1">
                      {['Dashboard', 'Settings', 'Profile', 'Analytics', 'Projects']
                        .filter((item) => item.toLowerCase().includes(query.toLowerCase()))
                        .map((result, index) => (
                          <div
                            key={`result-${index}`}
                            className="flex items-center gap-3 p-3 rounded-lg hover:bg-neutral-800/50 cursor-pointer transition-colors"
                          >
                            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
                              {result.charAt(0)}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-neutral-200">{result}</p>
                              <p className="text-xs text-neutral-500">
                                Navigate to {result.toLowerCase()} page
                              </p>
                            </div>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                      <div className="p-3 rounded-full  mb-3">
                        <Command size={24} className="text-neutral-400" />
                      </div>
                      <h3 className="text-sm font-medium ">Start typing to search</h3>
                      <p className="text-xs text-neutral-300 mt-1 max-w-sm">
                        Search for pages, documents, settings, or use commands
                      </p>
                    </div>
                  )}
                </div>

                {/* Search Footer */}
                {/* Example results - replace with actual search results */}
                <div className="px-4 py-3 bg-[] border-t border-neutral-800 flex justify-between items-center text-xs text-neutral-500">
                  <div className="flex items-center gap-4">
                    <span>
                      Press{' '}
                      <kbd className="px-1.5 py-0.5 rounded  border border-neutral-700">↑</kbd>{' '}
                      <kbd className="px-1.5 py-0.5 rounded  border border-neutral-700">↓</kbd> to
                      navigate
                    </span>
                    <span>
                      Press{' '}
                      <kbd className="px-1.5 py-0.5 rounded  border border-neutral-700">Enter</kbd>{' '}
                      to select
                    </span>
                  </div>
                  <div>
                    <button className="hover:text-neutral-300 transition-colors">
                      Advanced Search
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Search;
