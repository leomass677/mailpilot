import Link from "next/link";
import { Section } from "@/components/blocks";
import { buttonVariants } from "@/components/ui/button";
export default function NotFound() {
  return (
    <Section>
      <h1>Page not found</h1>
      <p className="my-5">The address may be mistyped or the page has moved.</p>
      <Link href="/" className={buttonVariants()}>
        Go to the homepage
      </Link>
    </Section>
  );
}
