import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Award,
  BadgeCheck,
  BookOpen,
  Building2,
  Check,
  Download,
  Handshake,
  Heart,
  Package,
  PenTool,
  Play,
  RefreshCw,
  Rocket,
  Share2,
  ShoppingBag,
  Star,
  Store,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { SampleTag } from "@/components/site/SampleTag";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/data/company";
import { faqGroups } from "@/data/faq";
import { morePartners, recognitions } from "@/data/vision";

const stories = [
  { customer: "Apollo Clinics", product: "MediCore 360", slug: "healthcare-hospital", area: "Healthcare" },
  { customer: "GreenLeaf Schools", product: "EduFlow Pro", slug: "education-e-learning", area: "Education" },
  { customer: "Coastal Stays", product: "HotelNest", slug: "hotel-hospitality", area: "Hotel" },
];

const awards: { icon: LucideIcon; title: string; winner: string }[] = [
  { icon: Award, title: "Vendor of the Year", winner: "MediCore Labs" },
  { icon: Rocket, title: "Fastest Growing App", winner: "ShopEngine" },
  { icon: BadgeCheck, title: "Editor's Choice", winner: "EduFlow Pro" },
  { icon: Heart, title: "Most Loved by Users", winner: "HotelNest" },
];

const activity: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShoppingBag, title: "Live Purchases", text: "What businesses are buying" },
  { icon: Download, title: "Downloads", text: "Agents being installed" },
  { icon: Star, title: "Customer Reviews", text: "What buyers are saying" },
  { icon: Package, title: "Product Releases", text: "New and updated agents" },
  { icon: RefreshCw, title: "Subscription Renewals", text: "Plans being renewed" },
];

const videos = [
  { title: "Customer Film", text: "A business owner's day with an agent" },
  { title: "Product Demo", text: "See an agent at work" },
  { title: "Walkthrough", text: "The marketplace, step by step" },
  { title: "White Label Tutorial", text: "Put your own brand on it" },
  { title: "SaaS Tutorial", text: "Run software as a subscription" },
  { title: "Reseller Academy", text: "Start selling with Software Vala" },
];

const paths = [
  { title: "Marketplace Foundations", lessons: 24, text: "For anyone new to the marketplace." },
  { title: "Vendor Mastery", lessons: 38, text: "For people who list and sell products." },
  { title: "Enterprise Implementation", lessons: 52, text: "For teams setting up large companies." },
];

const partners: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Store, title: "Reseller", text: "Sell Software Vala products to your customers." },
  { icon: Package, title: "Vendor", text: "List your own software on the marketplace." },
  { icon: Building2, title: "Franchise", text: "Open Software Vala in your area." },
  { icon: PenTool, title: "Author", text: "Create agents and share them with businesses." },
  { icon: Share2, title: "Affiliate", text: "Share links and bring new customers." },
  { icon: Wrench, title: "Implementation Partner", text: "Set up and train businesses." },
];

const enterprise = [
  "Dedicated Success Manager",
  "Custom SLAs",
  "SSO",
  "Regional Data Residency",
  "White-glove Migration",
  "24/7 Support",
];

const trust = [
  { value: "50K+", label: "Businesses" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "120 min", label: "Average Delivery" },
  { value: "24/7", label: "Support" },
];

function Block({ title, tag, note, children }: { title: string; tag?: string; note?: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        {tag ? <SampleTag label={tag} /> : null}
      </div>
      {note ? <p className="mt-1 text-muted-foreground">{note}</p> : null}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function IconCard({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="min-w-0 rounded-2xl surface p-4 sm:p-5">
      <Icon className="h-6 w-6 text-pumpkin" />
      <h3 className="mt-3 text-base font-bold sm:text-lg">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {items.map((x) => (
        <li key={x} className="rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold text-foreground">
          {x}
        </li>
      ))}
    </ul>
  );
}

export function HomeSections() {
  return (
    <>
      <Block title="Success Stories" tag="Sample">
        <div className="grid gap-3 md:grid-cols-3">
          {stories.map((s) => (
            <div key={s.customer} className="flex min-w-0 flex-col rounded-2xl surface p-5">
              <p className="text-sm font-semibold text-pumpkin">{s.area}</p>
              <h3 className="mt-1 text-xl font-bold">{s.customer}</h3>
              <p className="mt-1 text-muted-foreground">
                Runs on <span className="font-semibold text-foreground">{s.product}</span>
              </p>
              <Link
                to="/categories/$slug"
                params={{ slug: s.slug }}
                className="mt-4 text-sm font-semibold text-primary hover:underline"
              >
                See {s.area} agents
              </Link>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Awards & Champions" tag="Sample">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {awards.map((a) => (
            <div key={a.title} className="min-w-0 rounded-2xl surface p-4 sm:p-5">
              <a.icon className="h-8 w-8 text-pumpkin" />
              <p className="mt-3 text-sm text-muted-foreground">{a.title}</p>
              <h3 className="mt-1 text-lg font-bold sm:text-xl">{a.winner}</h3>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Live Marketplace Activity" tag="Coming soon" note="Real activity shows here once the live marketplace is connected.">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {activity.map((a) => (
            <IconCard key={a.title} {...a} />
          ))}
        </div>
      </Block>

      <Block title="Vala TV" tag="Coming soon">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {videos.map((v) => (
            <div key={v.title} className="min-w-0 overflow-hidden rounded-2xl surface">
              <div className="flex aspect-video items-center justify-center bg-hero">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-background/60">
                  <Play className="h-5 w-5 text-foreground" />
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-base font-bold sm:text-lg">{v.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Vala Academy" tag="Coming soon">
        <div className="grid gap-3 md:grid-cols-3">
          {paths.map((p) => (
            <div key={p.title} className="min-w-0 rounded-2xl surface p-5">
              <BookOpen className="h-6 w-6 text-pumpkin" />
              <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
              <p className="mt-3 text-2xl font-extrabold text-pumpkin">
                {p.lessons} <span className="text-sm font-semibold text-muted-foreground">Lessons</span>
              </p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Partner Ecosystem">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {partners.map((p) => (
            <IconCard key={p.title} {...p} />
          ))}
        </div>
        <h3 className="mt-5 text-lg font-bold">More ways to partner</h3>
        <Chips items={morePartners} />
        <Button asChild size="lg" variant="secondary" className="mt-5 h-12 rounded-full px-6 text-base font-bold">
          <a href={whatsappLink("Hello Software Vala, I want to become a partner.")} target="_blank" rel="noreferrer">
            <Handshake /> Become a partner
          </a>
        </Button>
      </Block>

      <Block title="Recognition that means something" note="For partners, based on genuine performance and published award criteria.">
        <Chips items={recognitions} />
      </Block>

      <Faq />

      <section className="mt-12 rounded-3xl border border-border bg-hero p-6 sm:p-10">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Enterprise Grade</h2>
        <p className="mt-2 max-w-xl text-lg text-foreground/85">For large companies that need more care and control.</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {enterprise.map((e) => (
            <li key={e} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 rounded-xl bg-background/50 px-4 py-3 font-semibold">
              <Check className="h-5 w-5 text-pumpkin" />
              {e}
            </li>
          ))}
        </ul>
        <Button asChild size="lg" className="mt-6 h-12 rounded-full bg-pumpkin px-6 text-base font-bold text-ink hover:bg-pumpkin/90">
          <a href={whatsappLink("Hello Software Vala, I want to talk about Enterprise.")} target="_blank" rel="noreferrer">
            Talk to Enterprise
          </a>
        </Button>
      </section>

      <Block title="Trust & Security">
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {trust.map((x) => (
            <div key={x.label} className="flex min-w-0 flex-col-reverse justify-end rounded-2xl surface p-5 text-center">
              <dt className="mt-1 text-sm text-muted-foreground">{x.label}</dt>
              <dd className="font-display text-2xl font-extrabold text-foreground sm:text-4xl">{x.value}</dd>
            </div>
          ))}
        </dl>
      </Block>
    </>
  );
}

const ALL = "All";

function Faq() {
  const [group, setGroup] = useState(ALL);
  const total = faqGroups.reduce((n, g) => n + g.items.length, 0);
  const items = faqGroups.filter((g) => group === ALL || g.title === group).flatMap((g) => g.items);
  return (
    <Block title="Frequently Asked Questions">
      <div role="group" aria-label="Question topics" className="no-scrollbar flex gap-2 overflow-x-auto">
        {[...faqGroups.map((g) => g.title), ALL].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={group === name}
            onClick={() => setGroup(name)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold ${group === name ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-accent"}`}
          >
            {name === ALL ? `All ${total} Questions` : name}
          </button>
        ))}
      </div>
      <Accordion key={group} type="single" collapsible className="mt-3 rounded-2xl surface px-4">
        {items.map(([q, a]) => (
          <AccordionItem key={q} value={q} className="last:border-b-0">
            <AccordionTrigger className="text-left text-base font-semibold">{q}</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Block>
  );
}
