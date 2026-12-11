import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const CTASection = () => {
  return (
    <section className="bg-gray-50 dark:bg-gray-900/50 px-4 py-16 sm:px-6">
      <div className="relative isolate mx-auto max-w-4xl overflow-hidden rounded-3xl border border-green-500/20 bg-gray-950 px-6 py-10 text-center shadow-xl shadow-green-900/20">
        {/* Background glow */}
        <div className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-64 w-120 -translate-x-1/2 rounded-full bg-green-500/25 blur-3xl" />

        <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
          Ready to simplify your{" "}
          <span className="bg-linear-to-r from-green-300 to-emerald-500 bg-clip-text text-transparent">
            business?
          </span>
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm text-gray-400 md:text-base">
          Manage attendance, payroll and finances in one place.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/register"
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-green-500 px-6 text-sm font-semibold text-gray-950 transition-colors hover:bg-green-400 focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:outline-none"
          >
            Start Free Trial
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/login"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:outline-none"
          >
            View Demo
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
