import Link from "next/link";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { workflows, features, emails, nav } from "@/lib/data";

export function Section({ soft, className = "", children }) {
  return (
    <section className={soft ? "bg-soft" : ""}>
      <div className={`mx-auto max-w-6xl px-4 py-14 md:py-20 ${className}`}>
        {children}
      </div>
    </section>
  );
}

export function Intro({ title, children }) {
  return (
    <Section soft>
      <h1 className="max-w-2xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed">{children}</p>
    </Section>
  );
}

export function Features() {
  return (
    <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {features.map(([Icon, title, text]) => (
        <li key={title} className="border-t border-line pt-5">
          <Icon aria-hidden className="mb-3 size-6 text-primary" />
          <h3>{title}</h3>
          <p className="mt-2 leading-relaxed text-slate">{text}</p>
        </li>
      ))}
    </ul>
  );
}

function Flow({ w, detail, iconClass = "text-primary" }) {
  const Icon = w.icon;
  return (
    <Card className="h-full">
      <div className="flex items-center gap-3">
        <Icon aria-hidden className={`size-6 ${iconClass}`} />
        <span className="text-sm font-semibold text-slate">{w.id}</span>
      </div>
      <h3 className="mt-3">{w.name}</h3>
      {detail ? (
        <>
          <p className="mt-2 leading-relaxed">{w.text}</p>
          <p className="mt-4 border-t border-line pt-3 text-sm text-slate">
            {w.note}
          </p>
        </>
      ) : (
        <Link
          href="/how-it-works"
          className={buttonVariants({ variant: "link" })}
        >
          See how {w.id} works
        </Link>
      )}
    </Card>
  );
}

export function Workflows({ detail }) {
  return (
    <div className="mt-8">
      <ol className="grid gap-4 lg:grid-cols-3">
        {workflows.slice(0, 3).map((w) => (
          <li key={w.id}>
            <Flow w={w} detail={detail} />
          </li>
        ))}
      </ol>
      <div className="mt-6 rounded-xl border-2 border-dashed border-red-400 p-3">
        <p className="mb-3 text-sm font-semibold">
          Monitoring layer: watches WF1, WF2 and WF3
        </p>
        <Flow w={workflows[3]} detail={detail} iconClass="text-red-400" />
      </div>
    </div>
  );
}

export function Dashboard() {
  return (
    <figure className="animate-rise">
      <Card className="overflow-hidden p-0">
        <div className="flex justify-between border-b border-line bg-soft px-4 py-3 text-sm font-semibold">
          <span>Inbox</span>
          <span>Sample dashboard</span>
        </div>
        <ul>
          {emails.map((e, i) => (
            <li
              key={e.from}
              className={`border-b border-line px-4 py-3 ${i === 0 ? "border-l-4 border-l-primary" : ""}`}
            >
              <p className="font-semibold">{e.from}</p>
              <p className="text-sm">{e.subject}</p>
              <p className="mt-1 text-xs text-slate">
                Category: {e.tag}. Priority: {e.priority}
              </p>
            </li>
          ))}
        </ul>
        <div className="animate-rise bg-white p-4 [animation-delay:400ms]">
          <p className="text-sm font-semibold text-primary">
            Suggested reply, waiting for your review
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            Hello Amina, thank you for getting in touch. We are checking your
            order and will update you.
          </p>
        </div>
      </Card>
      <figcaption className="mt-2 text-sm text-slate">
        Fictional data for illustration only.
      </figcaption>
    </figure>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-10 text-sm">
        <p className="font-serif text-lg font-semibold">MailPilot</p>
        <p>Your inbox. Under control.</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5">
          {nav.map(([h, l]) => (
            <Link key={h} href={h} className="py-2 hover:text-primary">
              {l}
            </Link>
          ))}
        </nav>
        <p className="text-slate">
          Contact: [add owner email]. Frontend demo only: no accounts, payments
          or live Gmail connection.
        </p>
      </div>
    </footer>
  );
}
