import { Section, Intro, Workflows } from "@/components/blocks";
export const metadata = { title: "How It Works" };
export default function Page() {
  return (
    <>
      <Intro title="How MailPilot works">
        An email is processed (WF1), an approved reply becomes a Gmail draft
        (WF2), and records are summarized (WF3). WF4 monitors all of them.
      </Intro>
      <Section>
        <h2>The workflow map</h2>
        <Workflows detail />
        <h2 className="mt-14">You approve before a draft exists</h2>
        <p className="mt-4 max-w-2xl leading-relaxed">
          MailPilot creates a Gmail draft only after approval. It does not
          automatically send customer emails.
        </p>
        <p className="mt-6 text-sm text-slate">
          These illustrations describe the current prototype architecture, built
          with n8n.
        </p>
      </Section>
    </>
  );
}
