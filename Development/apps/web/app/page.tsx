import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <section className="relative overflow-hidden border-b border-slate-200/60 dark:border-slate-800">
        <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
              <span className="h-2 w-2 rounded-full bg-indigo-600" />
              Enterprise-ready HR & Recruitment
            </p>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              PinnacleHR — hire smarter, manage performance, coach teams.
            </h1>

            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
              Connect job seekers with employers through a unified recruitment platform,
              interview coaching workflows, resume review, employee performance tracking,
              and a digital learning resources center.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/careers"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                Explore Careers
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-50 dark:hover:bg-slate-800"
              >
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-2xl font-semibold tracking-tight">
          What you can do with PinnacleHR
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="text-sm font-semibold">Recruitment Management</div>
            <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Post jobs, manage applications, shortlist candidates, and schedule interviews.
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="text-sm font-semibold">Interview Coaching</div>
            <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Book sessions, manage mock interviews, and track preparation progress.
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="text-sm font-semibold">Employee Performance</div>
            <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Set goals, track KPIs, reviews, attendance, and learning completion.
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-sm font-semibold">Want a full demo?</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Use the Contact page to request a walkthrough of recruitment, coaching, learning,
            and HR workflows.
          </p>
        </div>
      </section>
    </main>
  );
}

