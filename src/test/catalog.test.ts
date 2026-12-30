import { describe, expect, it } from "vitest";

import { agents, agentsIn, categories, discoveryRows, heroPods, getCategory, saasAgents } from "@/data/catalog";

const MASTER = [
  "Business & ERP", "Finance & Accounting", "CRM & Sales", "E-Commerce & Retail", "Healthcare & Hospital",
  "Education & E-Learning", "HR & Payroll", "Real Estate & Property", "Manufacturing & Industrial",
  "Logistics & Transportation", "Marketing & Advertising", "Banking & FinTech", "Restaurant & Food Business",
  "Hotel & Hospitality", "Construction & Engineering", "Travel & Tourism", "Legal & Law Firm", "Insurance Management",
  "Wholesale & Distribution", "Project & Task Management", "IT & Software Development", "Cybersecurity & IT Management",
  "Business Intelligence & Analytics", "Agriculture & Farming", "Automotive & Automobile", "Telecom & Communication",
  "Media & Entertainment", "Freelancer & Professional Services", "Beauty, Salon & Spa", "Fitness & Sports",
  "Pharmacy & Medical Store", "Dental & Medical Specialist", "Veterinary & Animal Care", "Event & Wedding Management",
  "Government & Public Administration", "NGO & Non-Profit", "Energy & Utilities", "Fleet & Vehicle Management",
  "Daycare & Childcare", "Security & Facility Management", "Religious & Worship Management",
  "Domestic Help & Household Services", "Creator Economy & Digital Professionals",
  "Funeral, Mortuary & Bereavement Services", "Water, Ice & Swimming Services", "Rental & Equipment Leasing",
  "Community & Public Welfare Services", "Street Vendor & Mobile Commerce",
];

const ADDED = [
  "Customer Support & Helpdesk", "Productivity & Collaboration", "AI & Automation", "Franchise Management",
  "Recruitment & Staffing", "Photography & Studio", "Consulting & Advisory", "Printing, Publishing & Packaging",
  "Fashion & Apparel", "IoT & Smart Devices", "Cloud & DevOps", "Blockchain & Web3", "Gaming & E-Sports",
  "Podcast & Streaming Media", "Mining & Quarrying", "Oil, Gas & Petrochemical", "Aviation & Airport Management",
  "Marine, Shipping & Port Management", "Waste Management & Recycling", "Environmental & Climate Management",
  "Wastewater & Sewer Infrastructure", "Laundry & Dry Cleaning", "Food & Beverage Manufacturing",
  "Chemical & Process Industries", "Pharmaceutical & Biotechnology", "Laboratory & Testing Services",
  "Senior Living & Elder Care", "Pest Control & Fumigation", "Landscaping & Gardening Services",
  "Home Improvement & Renovation", "Aerospace & Space Technology", "Defense & Military Operations",
  "Emergency & Disaster Management", "Political Campaign & Party Management", "Parks, Recreation & Attractions",
  "Museums, Libraries & Cultural Heritage", "Cold Storage & Temperature-Controlled Logistics",
  "Data Center & Cloud Infrastructure Operations",
];

const BUSINESS_CARDS = [
  "Auto Owner & Driver Management", "E-Rickshaw / Tuk-Tuk Management", "Cycle Rickshaw Management",
  "Mobile Recharge & SIM Retailer", "Solar Installation & Maintenance", "Tea Stall & Peanut Seller",
  "Xerox & Photocopy Shop", "Porter & Helping Hand", "Painter, Plumber & Electrician", "Home Tiffin & Home Chef",
  "Small Event & Tent Rental", "Funeral Services", "Snow Removal & Ice Services", "Rural & Village Business Services",
  "Tailor & Alteration Shop",
  "Shoe & Bag Repair",
  "Saree Fall & Pico Centre",
  "Handloom & Weaving Unit",
  "Barber & Roadside Salon",
  "Mehndi Artist",
  "Bangle & Cosmetic Shop",
  "Roadside Ironing Stall",
  "Home Laundry Service",
  "Milk Seller & Small Dairy",
  "Vegetable Market Agent",
  "Poultry Farm",
  "Fish Farmer & Fish Seller",
  "Tractor & Harvester Hire",
  "Beekeeper",
  "Cattle & Goat Keeper",
  "Plant Nursery",
  "Pani Puri & Chaat Cart",
  "Sugarcane & Juice Stall",
  "Flower & Garland Seller",
  "Paan & Cold Drink Shop",
  "Balloon & Toy Seller",
  "Weekly Market Stall",
  "Scrap Collector",
  "Kirana & General Store",
  "Utensil Shop",
  "Hardware & Paint Shop",
  "Stationery & School Book Shop",
  "Jewellery & Repair Shop",
  "Highway Dhaba",
  "Sweet Shop",
  "Small Bakery",
  "Caterer & Function Cook",
  "Papad & Pickle Home Unit",
  "Flour Mill",
  "Small Oil Mill",
  "Water Tanker Supply",
  "Borewell & Hand Pump Repair",
  "Tyre & Puncture Shop",
  "Two-Wheeler Mechanic",
  "Car & Bike Wash",
  "Driving School",
  "Tempo & Mini Truck Owner",
  "Ferry & Boat Owner",
  "Mason & Labour Contractor",
  "Brick Kiln",
  "Sand, Cement & Gravel Supplier",
  "Welding & Gate Maker",
  "Carpenter & Furniture Maker",
  "Glass & Aluminium Work",
  "Sofa & Mattress Repair",
  "House Help & Cook Service",
  "Key Maker & Locksmith",
  "Housing Society Office",
  "PG & Hostel Owner",
  "Band & Dhol Team",
  "Sound, Light & Generator Hire",
  "Puja & Ceremony Booking",
  "Home Tuition Teacher",
  "Small Village Clinic",
  "Women's Savings Group",
  "Potter & Clay Maker",
  "Mobile Repair Shop",
  "Inverter & Battery Shop",
];

describe("marketplace catalog", () => {
  it("keeps the 48 locked categories first, then the 38 added ones", () => {
    expect(categories.map((c) => c.name)).toEqual([...MASTER, ...ADDED]);
    expect(new Set(categories.map((c) => c.slug)).size).toBe(86);
  });

  it("shows all 78 business cards inside a category", () => {
    expect(BUSINESS_CARDS).toHaveLength(78);
    for (const name of BUSINESS_CARDS) {
      expect(agents.filter((a) => a.intro.startsWith(`${name}:`)).length, name).toBe(1);
    }
  });

  it("gives every category at least 40 SaaS software cards", () => {
    for (const c of categories) expect(agentsIn(c.slug).filter((a) => a.saas).length, c.name).toBeGreaterThanOrEqual(40);
  });

  it("lists every SaaS software in the SaaS row, mixing the categories", () => {
    expect(saasAgents).toHaveLength(agents.filter((a) => a.saas).length);
    expect(new Set(saasAgents.slice(0, 86).map((a) => a.categorySlug)).size).toBe(86);
  });

  it("shows the 7 homepage sections in order, each with at least 40 cards", () => {
    expect(discoveryRows.map((r) => r.title)).toEqual([
      "Upcoming", "On Demand", "Top Selling", "Trending Now", "Featured Software", "New Arrivals", "Best Deals",
    ]);
    for (const r of discoveryRows) expect(agents.filter(r.pick).length, r.title).toBeGreaterThanOrEqual(40);
  });

  it("never lists an upcoming agent as on demand or a best deal", () => {
    expect(agents.some((a) => a.upcoming && (a.onDemand || a.bestDeal))).toBe(false);
  });

  it("points every banner slide at a real category", () => {
    for (const p of heroPods) if (p.categorySlug) expect(getCategory(p.categorySlug), p.title).toBeDefined();
  });
});
