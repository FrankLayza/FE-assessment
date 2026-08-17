import Link from 'next/link';
import { ArrowLeft, GraduationCap, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-white p-4 sm:p-8">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-[24px] bg-[#F0F2F4] lg:grid-cols-[1.1fr_0.9fr]">
        <section className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
          <p className="text-sm font-medium text-[#FF573B]">Page not found</p>
          <h1 className="mt-3 max-w-lg text-4xl font-semibold leading-tight text-[#171719] sm:text-5xl">
            This page is not in the school directory.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-[#667085] sm:text-base">
            The address may be incorrect, or the page may have been moved.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-[13px] bg-[#FF573B] px-5 text-sm font-medium text-white outline-none transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-[#FF573B]/40 active:scale-[0.97]"
            >
              <Home className="size-4" aria-hidden="true" />
              Go to dashboard
            </Link>
            <Link
              href="/classes"
              className="inline-flex h-11 items-center gap-2 rounded-[13px] border border-[#3262DF] bg-white px-5 text-sm font-medium text-[#2251C6] outline-none transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-[#3262DF]/40 active:scale-[0.97]"
            >
              <GraduationCap className="size-4" aria-hidden="true" />
              View classes
            </Link>
          </div>
        </section>

        <section className="relative flex min-h-72 items-center justify-center overflow-hidden bg-[#BDF22E] p-8 lg:min-h-[480px]">
          <div className="absolute left-6 top-6 size-20 rounded-[20px] bg-[#3262DF]" aria-hidden="true" />
          <div className="absolute bottom-7 right-7 size-16 rounded-full bg-[#FF573B]" aria-hidden="true" />
          <div className="relative rounded-[24px] bg-[#171719] px-9 py-8 text-center text-white shadow-[0_12px_30px_rgb(23_23_25/18%)]">
            <p className="text-7xl font-semibold leading-none tabular-nums sm:text-8xl">404</p>
            <p className="mt-3 text-sm text-white/70">No record found</p>
          </div>
          <ArrowLeft
            className="absolute bottom-8 left-8 size-7 text-[#171719]"
            aria-hidden="true"
          />
        </section>
      </div>
    </main>
  );
}
