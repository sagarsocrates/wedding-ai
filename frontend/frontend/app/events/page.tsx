import Link from "next/link";

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.95),_rgba(247,241,234,1)_50%,_rgba(237,226,213,1)_100%)] px-4 py-10 text-[#2f2623] sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-4xl items-center justify-center">
        <section className="w-full rounded-[2rem] border border-white/80 bg-[rgba(255,252,248,0.96)] p-8 text-center shadow-[0_24px_90px_rgba(121,92,70,0.14)] md:p-12">
          <span className="inline-flex rounded-full border border-[#d9c6b7] bg-white/80 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-[#8e6e59]">
            Next step
          </span>
          <h1 className="mt-6 font-display text-4xl leading-tight tracking-tight text-[#2b211e] sm:text-5xl">
            Your wedding workspace is ready.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[#66574f] sm:text-lg">
            The create flow is complete for now. Connect the backend and event
            setup next, and this page can become the entry point for the rest of
            the experience.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#2f2623] px-6 text-sm font-semibold text-white shadow-[0_16px_32px_rgba(47,38,35,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f]"
            >
              Back to create form
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}