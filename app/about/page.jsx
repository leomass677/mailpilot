import { Section, Intro } from "@/components/blocks";
import ContactForm from "@/components/contact-form";
export const metadata = { title: "About & Contact" };
export default function Page() {
  return (
    <>
      <Intro title="Business email that is easier to manage">
        MailPilot aims to make business email easier to organize, review and
        monitor.
      </Intro>
      <Section className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2>Who it is for</h2>
          <p className="mt-4 leading-relaxed">
            Small teams and businesses that handle recurring customer enquiries
            and operational emails.
          </p>
          <p className="mt-4 text-slate">Contact email: [add owner email]</p>
        </div>
        <div id="contact" className="scroll-mt-20">
          <h2 className="mb-4">Tell us you’re interested</h2>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
