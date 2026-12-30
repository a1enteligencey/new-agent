import { SocialLinks, ContactLinks } from "@/components/site/Connect";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/data/company";
import { audiences, reasons } from "@/data/vision";

/** Why Software Vala and who it is for, in the brand's own words. */
export function WhyUs() {
  return (
    <>
      <section className="mt-12">
        <h2 className="text-2xl font-bold sm:text-3xl">Why Software Vala™?</h2>
        <p className="mt-1 text-muted-foreground">Stop paying more for technology. Start getting more from it.</p>
        <Accordion type="multiple" className="mt-4 grid items-start gap-3 md:grid-cols-2">
          {reasons.map((r) => (
            <AccordionItem key={r.title} value={r.title} className="min-w-0 rounded-2xl surface px-5">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="min-w-0">
                  <span className="block text-lg font-bold text-foreground">{r.title}</span>
                  <span className="mt-1 block text-sm font-normal text-muted-foreground">{r.line}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-base text-foreground/90">
                <ul className="list-disc space-y-1 pl-5">
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold sm:text-3xl">One ecosystem. Multiple ways to grow.</h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((a) => (
            <div key={a.title} className="min-w-0 rounded-2xl surface p-5">
              <dt className="font-display text-lg font-bold">For {a.title}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{a.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

export function ConnectSection() {
  return (
    <section className="mt-12 rounded-3xl border border-border bg-hero p-6 sm:p-10">
      <h2 className="text-3xl font-extrabold sm:text-4xl">Your AI. Your Software. Your Business. Your Future.</h2>
      <p className="mt-3 max-w-2xl text-lg text-foreground/85">
        More technology, less unnecessary complexity. More control, less dependency. Clear pricing, real capabilities, practical value.
      </p>
      <Button asChild size="lg" className="mt-6 h-12 rounded-full bg-pumpkin px-6 text-base font-bold text-ink hover:bg-pumpkin/90">
        <a href={whatsappLink("Hello Software Vala, I want to know more.")} target="_blank" rel="noreferrer">
          Chat on WhatsApp
        </a>
      </Button>
      <ContactLinks className="mt-6" />
      <h3 className="mt-8 text-lg font-bold">Follow Software Vala™</h3>
      <SocialLinks className="mt-3" />
    </section>
  );
}
