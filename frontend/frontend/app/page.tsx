import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "SK Wedding Invite",
  description: "Begin your wedding journey.",
};

export default function LandingPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.95),_rgba(247,241,234,1)_52%,_rgba(235,223,212,1)_100%)] px-4 py-8 text-[#2f2623] sm:px-6 lg:px-8 lg:py-10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#e4c8b2]/50 blur-3xl" />
        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-[#d9e3d1]/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#f2ddd1]/50 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl items-center">
        <section className="grid w-full items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <div className="order-2 flex flex-col justify-center lg:order-1">
            <span className="mb-5 inline-flex w-fit items-center rounded-full border border-[#d8c5b5] bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-[#8f6e59] shadow-sm backdrop-blur">
              Wedding journey
            </span>

            <h1 className="max-w-2xl font-display text-5xl leading-[0.92] tracking-tight text-[#2b211e] sm:text-6xl lg:text-7xl xl:text-8xl">
              A beautiful beginning for your wedding
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#66574f] sm:text-lg">
              Welcome to your wedding space. Start here, then shape every detail
              of your celebration with a calm, elegant setup experience.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/create-wedding"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#2f2623] px-7 text-sm font-semibold text-white shadow-[0_16px_32px_rgba(47,38,35,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f]"
              >
                Let&apos;s get started
              </Link>

              <p className="text-sm leading-6 text-[#7c6a60]">
                Begin with names, then continue to the setup flow.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ["Create", "Set up your wedding profile"],
                ["Personal", "Use your own couple photo"],
                ["Elegant", "A calm, premium first impression"],
              ].map(([title, detail]) => (
                <div
                  key={title}
                  className="rounded-[1.35rem] border border-white/75 bg-white/65 p-4 shadow-[0_12px_40px_rgba(121,92,70,0.08)] backdrop-blur"
                >
                  <p className="text-sm font-semibold text-[#3a2d28]">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-[#6f6057]">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-[620px]">
              <div className="absolute -inset-5 rounded-[2.6rem] bg-white/35 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/85 bg-white/55 p-3 shadow-[0_28px_100px_rgba(121,92,70,0.22)] backdrop-blur-xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#efe7df]">
                  <Image
                    src="/landing2.jpg"
                    alt="A couple portrait"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    className="object-cover opacity-80 mix-blend-multiply"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,248,243,0.18)_0%,rgba(62,48,42,0.12)_52%,rgba(30,22,19,0.28)_100%)]" />
                </div>

                <div className="absolute inset-x-6 bottom-6 rounded-[1.6rem] border border-white/55 bg-white/72 px-5 py-4 shadow-[0_12px_40px_rgba(121,92,70,0.14)] backdrop-blur-md">
                  <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8f6e59]">
                    Your story begins here
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#4d4039]">
                    A refined wedding setup, designed to feel warm and memorable
                    from the very first screen.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
