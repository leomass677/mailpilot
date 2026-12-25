import { Section, Intro, Features, Dashboard } from "@/components/blocks";
import { Card } from "@/components/ui/card";
export const metadata = { title: "Features" };
export default function Page() {
  return (
    <>
      <Intro title="Less sorting, clearer replies">
        What the four workflows mean for your day-to-day email.
      </Intro>
      <Section>
        <h2>Features</h2>
        <Features />
      </Section>
      <Section soft className="grid items-start gap-6 lg:grid-cols-2">
        <Dashboard />
        <Card>
          <h2>Sample analytics snapshot</h2>
          <dl className="mt-4 divide-y divide-line">
            {[
              ["Total emails", 3],
              ["Order, Sales, General", "1 each"],
              ["High, Medium, Low priority", "1 each"],
              ["Approved replies", 0],
              ["Pending review", 1],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3">
                <dt>{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-slate">
            Illustrative figures, matching the sample inbox.
          </p>
        </Card>
      </Section>
    </>
  );
}
