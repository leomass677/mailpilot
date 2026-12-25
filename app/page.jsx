import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { Section, Features, Workflows, Dashboard } from "@/components/blocks";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <Section className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h1>Take control of your business inbox.</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed">
            MailPilot sorts incoming email and suggests replies with AI. You
            approve them before they become Gmail drafts.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/how-it-works" className={buttonVariants()}>
              Explore the workflow
            </Link>
            <Link
              href="/about"
              className={buttonVariants({ variant: "outline" })}
            >
              Contact us
            </Link>
          </div>
        </div>
        <Dashboard />
      </Section>
      <Section soft className="!py-6">
        <ul className="grid gap-3 text-sm font-semibold sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Organized enquiries",
            "Human-reviewed replies",
            "Visibility into activity",
            "Error notifications",
          ].map((t) => (
            <li key={t} className="flex gap-2">
              <CircleCheck aria-hidden className="size-5 text-primary" />
              {t}
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <h2>Four workflows, one clear process</h2>
        <Workflows />
      </Section>
      <Section soft>
        <h2>What it helps you do</h2>
        <Features />
      </Section>
      <Section>
        <h2>Follow an email from inbox to draft</h2>
        <Link href="/how-it-works" className={`${buttonVariants()} mt-6`}>
          See how it works
        </Link>
      </Section>
    </>
  );
}
