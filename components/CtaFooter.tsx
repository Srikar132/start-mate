import Link from 'next/link';

const CtaFooter = () => {
  return (
    <div className="py-16  border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">Ready to start building?</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Join thousands of developers who are using StartMate to supercharge their development
          workflow.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          <Link
            href="/templates"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-md  transition text-lg font-medium"
          >
            Install Now
          </Link>
          <Link
            href="https://github.com/startmate/sm-cli"
            className="rounded-sm border border-neutral-700 px-6 py-3 text-neutral-300 text-sm font-semibold transition hover:border-neutral-500 hover:text-white"
          >
            View on GitHub
          </Link>
        </div>

        <div className="flex justify-center space-x-6">{/* >           links */}</div>
      </div>
    </div>
  );
};

export default CtaFooter;
