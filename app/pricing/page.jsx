import Link from "next/link";
import { Check } from "lucide-react";
import { Section, Intro } from "@/components/blocks";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { plans } from "@/lib/data";
export const metadata = { title: "Pricing" };
export default function Page() {
  return (
    <>
      <Intro title="Example plans">
        Plans are illustrative. Subscriptions are not available in this demo.
      </Intro>
      <Section className="grid gap-4 md:grid-cols-3">
        {plans.map(([name, who, items]) => (
          <Card key={name} className="flex flex-col">
            <h2>{name}</h2>
            <p className="mt-1 text-slate">{who}</p>
            <p className="mt-6 text-xl font-bold">Coming soon</p>
            <ul className="my-6 flex-1 space-y-3">
              {items.map((i) => (
                <li key={i} className="flex gap-2">
                  <Check aria-hidden className="size-5 shrink-0 text-primary" />
                  {i}
                </li>
              ))}
            </ul>
            <Link
              href="/about#contact"
              className={buttonVariants({ variant: "outline" })}
            >
              Ask about {name}
            </Link>
          </Card>
        ))}
      </Section>
    </>
  );
}
