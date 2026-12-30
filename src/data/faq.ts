export type FaqGroup = { title: string; items: [question: string, answer: string][] };

/** Homepage FAQ: 27 questions in 7 topics. The homepage adds an "All" view as the eighth group. */
export const faqGroups: FaqGroup[] = [
  {
    title: "General",
    items: [
      ["What is Software Vala?", "A marketplace of AI agents and software for many kinds of business, from schools and clinics to shops and farms."],
      ["Who is it for?", "Any business owner, big or small, above all people who are not technical. Pick your category and everything is in plain words."],
      ["Does the software work without internet?", "Yes. Our software works fully offline, so your daily work does not stop when the internet does."],
      ["Why do I see “Sample” tags?", "The agents and prices shown now are samples. The tags go away when the live marketplace is connected."],
    ],
  },
  {
    title: "Pricing & Licensing",
    items: [
      ["How much does an agent cost?", "Each card shows its price. Some agents are free, and paid ones have a monthly and a yearly plan."],
      ["Is yearly cheaper than monthly?", "Yes. A yearly plan costs the same as ten months, so you get two months free."],
      ["Can I see prices in my own currency?", "Prices show in rupees or dollars. You can switch between them at the top of the page on a computer."],
      ["Where do I pay?", "You pay inside MyAgent. Nothing is charged on this website."],
    ],
  },
  {
    title: "Delivery & Setup",
    items: [
      ["How long does delivery take?", "The average delivery time is 120 minutes."],
      ["How do I set up my agent?", "Tap “Choose Plan”, then “Download MyAgent”, and continue with Google. MyAgent guides you from there."],
      ["Do I need to type any codes?", "No. There are no codes or keys to copy. MyAgent sets everything up for you."],
      ["Why does it ask for my location?", "So MyAgent can show what is available in your area."],
    ],
  },
  {
    title: "Demos",
    items: [
      ["Can I try an agent before I pay?", "Yes. Open any agent and tap “Try Demo”. It is free to look around."],
      ["Do I need an account for a demo?", "No. You can open a demo straight from the agent's page."],
      ["Can I talk instead of typing?", "Yes. Tap the mic in a chat, check the words, then send."],
    ],
  },
  {
    title: "White Label & SaaS",
    items: [
      ["What does white label mean?", "The software carries your own brand name and logo instead of ours."],
      ["What does SaaS mean?", "You pay for the software monthly or yearly instead of buying it once."],
      ["Can I sell software under my own brand?", "That is what white label is for. Message us on WhatsApp and tell us which product you have in mind."],
      ["Is there help to learn white label?", "A White Label Tutorial is planned for Vala TV."],
    ],
  },
  {
    title: "Partners",
    items: [
      ["Which partner programs are there?", "The main six are Reseller, Vendor, Franchise, Author, Affiliate and Implementation Partner. Referral, influencer, distributor, developer and other partners are welcome too."],
      ["Which program is right for me?", "Resellers and affiliates bring customers, vendors and authors bring products, and implementation partners set things up."],
      ["How do I become a partner?", "Message us on WhatsApp and tell us which program you like. The team will share the next steps and terms."],
      ["Is there training for partners?", "Vala Academy has a Vendor Mastery path with 38 lessons, and a Reseller Academy video is planned for Vala TV."],
    ],
  },
  {
    title: "Support & Security",
    items: [
      ["When can I get help?", "Support is available 24 hours a day, 7 days a week."],
      ["How reliable is the service?", "Our uptime promise (SLA) is 99.99%."],
      ["Can my company sign in with its own accounts?", "Yes. Single sign-on (SSO) is part of the Enterprise offer."],
      ["Can I choose where my data is kept?", "Regional data residency is part of the Enterprise offer. Talk to the Enterprise team about your region."],
    ],
  },
];
