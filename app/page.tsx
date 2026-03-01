import CtaFooter from '@/components/CtaFooter';
import FeaturesSection from '@/components/FeatureSection';
import { Spotlight } from '@/components/ui/spotlight';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const Home = () => {
  return (
    <>
      <div className="relative flex h-[35rem] w-full  rounded-md  antialiased items-center justify-center">
        <div
          className={cn(
            'pointer-events-none absolute inset-0 [background-size:40px_40px] select-none',
            '[background-image:linear-gradient(to_right,#171717_1px,transparent_1px),linear-gradient(to_bottom,#171717_1px,transparent_1px)]'
          )}
        />

        <Spotlight className="-top-40 left-0 md:-top-10 md:left-10" fill="#2B7FFF" />

        <div className="relative z-10 mx-auto w-full max-w-7xl p-4 pt-20 md:pt-32">
          <h1 className="bg-opacity-50 bg-gradient-to-b from-neutral-50 to-neutral-400 bg-clip-text text-center text-2xl font-extrabold text-transparent md:text-4xl leading-tight tracking-tight">
            Meet StartMate <br /> Your Coding Companion.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-center text-base md:text-lg font-medium text-neutral-400">
            StartMate is a developer-first CLI designed to simplify your project setup and workflow.
            Whether you're building fast prototypes or production-ready apps,{' '}
            <span className="text-neutral-100 font-semibold">sm-cli</span> gets you started in
            seconds.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/templates"
              className="rounded-sm bg-primary px-6 py-3 text-black text-sm font-semibold transition hover:bg-opacity-70"
            >
              Get Started
            </Link>
            <Link
              href="https://github.com/startmate/sm-cli"
              target="_blank"
              className="rounded-sm border border-neutral-700 px-6 py-3 text-neutral-300 text-sm font-semibold transition hover:border-neutral-500 hover:text-white"
            >
              View on GitHub
            </Link>
          </div>
        </div>
      </div>
      <FeaturesSection />
      <CtaFooter />
    </>
  );
};
export default Home;
