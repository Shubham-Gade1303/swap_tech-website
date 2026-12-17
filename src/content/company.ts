export const company = {
  name: "Swap Tech",
  logo: "/mark.svg",
  tagline: "Web & software studio",
  description:
    "Swap Tech builds custom websites, ERP systems and billing software for retailers, professionals and growing businesses.",
  email: "swaptechnology.in@gmail.com",
  phone: "+91 74473 66962",
  whatsapp: "917447366962",
  socials: {
    youtube: "https://www.youtube.com/@swaps_tech",
    instagram: "https://www.instagram.com/swap_the_content/",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "",
};
export const live = !!company.url;
export const workUrl = "/work/";
export const links = [
  ["Home", "/"],
  ["Services", "/services/"],
  ["Our Work", workUrl],
  ["About", "/about/"],
  ["FAQ", "/#faq"],
];
export const services = [
  {
    id: "technology",
    title: "Custom Websites",
    summary: "Turn visits into enquiries with a fast, mobile-friendly website.",
    detail:
      "We plan the pages around what visitors need to find, from product collections to service details and directions.",
  },
  {
    id: "erp",
    title: "Custom ERP Systems",
    summary: "Keep sales, stock and orders in sync across your business.",
    detail:
      "Connect purchasing, dispatch and stock adjustments in one workflow, with the right permissions for each role.",
  },
  {
    id: "billing",
    title: "Billing Software",
    summary:
      "Speed up billing for clothing shops, agricultural supply centres and hardware shops.",
    detail:
      "Track sizes and colours in clothing, batches in agricultural supplies, or quantities by weight and length in hardware.",
  },
  {
    id: "profile",
    title: "Profile Websites",
    summary:
      "Showcase your expertise, services and selected work in one place.",
    detail:
      "Give potential clients a clear path from your introduction and portfolio to a consultation request.",
  },
  {
    id: "cards",
    title: "Digital Visiting Cards",
    summary:
      "Share a single link for calls, WhatsApp and your business profile.",
    detail:
      "Put a QR code on packaging or printed materials so customers can save your contact details on their phones.",
  },
];
export function service(id: string) {
  return services.find((s) => s.id === id)!;
}
const featured = [
  [
    "pet-grooming",
    "Pet Grooming",
    "technology",
    "#a34828",
    "A website for pet grooming services",
    "The illustration shows how a salon could present grooming options to pet owners.",
  ],
  [
    "school-erp",
    "School ERP",
    "erp",
    "#224eb6",
    "School administration software",
    "The example dashboard brings student records, attendance and fees into one view.",
  ],
  [
    "ev-charging-stations",
    "EV Charging Stations",
    "technology",
    "#006553",
    "A project for electric vehicle charging stations",
    "The illustrated map shows one way to help drivers find a charging point.",
  ],
  [
    "school-automation",
    "School Automation",
    "erp",
    "#6b3abc",
    "Automation for everyday school tasks",
    "The example workflow connects an attendance check to a parent notification.",
  ],
].map(([slug, title, category, color, summary, detail]) => ({
  slug,
  title,
  category,
  color,
  summary,
  detail,
  concept: false,
}));
const concepts = [
  [
    "flow",
    "Flow ERP",
    "erp",
    "#4159ed",
    "A sales dashboard for a distributor",
    "See outstanding orders alongside sales trends and flag products that need replenishment.",
  ],
  [
    "ridge",
    "Ridge Studio",
    "technology",
    "#a24a27",
    "An architectural portfolio",
    "Explore residential projects by material and location, then request a design consultation.",
  ],
  [
    "verdant",
    "Verdant Supply",
    "billing",
    "#107956",
    "Agricultural supply billing",
    "Find a seed batch, check pack sizes and prepare an itemised bill without leaving the counter.",
  ],
  [
    "loom",
    "Loom Studio",
    "profile",
    "#80456e",
    "A textile designer’s website",
    "Browse a curated fabric collection and request a swatch directly from a selected design.",
  ],
  [
    "bolt",
    "Bolt Hardware",
    "billing",
    "#ca5413",
    "A hardware checkout screen",
    "Combine individual tools and measured lengths of material on one bill.",
  ],
  [
    "north",
    "Northline",
    "technology",
    "#1765a3",
    "A trekking website",
    "Compare routes by duration and terrain, then ask about availability for a group.",
  ],
  [
    "thread",
    "Thread POS",
    "billing",
    "#8a46c4",
    "A clothing shop register",
    "Find a garment by size and colour, handle exchanges and update available quantities.",
  ],
  [
    "link",
    "Contact Pocket",
    "cards",
    "#215ac7",
    "A digital visiting card",
    "Open a consultant’s phone, messaging and profile links from one QR scan.",
  ],
].map(([slug, title, category, color, summary, detail]) => ({
  slug,
  title,
  category,
  color,
  summary,
  detail,
  concept: true,
}));
export const projects = [...featured, ...concepts];
export const faq = [
  [
    "What can Swap Tech build for my business?",
    "We build websites, ERP systems, shop billing software, professional profiles and digital visiting cards. We start by looking at one task you want to make easier.",
  ],
  [
    "Can billing match the way my shop works?",
    "Yes. Tell us how you handle units, returns and stock. For example, a clothing store might track size and colour, while a hardware shop sells by length.",
  ],
  [
    "Can I start with just one ERP module?",
    "Yes. We can start with a single workflow such as orders and plan how purchasing and inventory will connect later.",
  ],
  [
    "How long will my project take?",
    "A profile page needs less planning than a multi-store ERP. Once we review your content, integrations and priorities, we can suggest milestones and a delivery date.",
  ],
  [
    "How do I request a quote?",
    "Choose a service and describe your project on the contact page. Review your message, then copy it or open a WhatsApp draft. You decide when to send.",
  ],
];
