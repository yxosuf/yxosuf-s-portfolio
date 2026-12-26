export const skills = [
  { name: "Web design & building", detail: "Complete websites, thoughtful visual direction and mobile-first experiences." },
  { name: "AI-agent direction", detail: "Research, precise plans and quality checks — AI as a collaborator, not a shortcut." },
  { name: "Bug bounty", detail: "Authorised security research, evidence-led findings and HackerOne reporting." },
  { name: "Software products", detail: "Real-world workflows, owner validation and useful product features." },
  { name: "Motion graphics", detail: "Product-focused motion, kinetic typography and continuous camera movement." },
  { name: "Video editing & direction", detail: "Storyboards, multi-angle edits and sound-led storytelling." },
  { name: "Audience analytics", detail: "Pinterest research, content decisions and audience insights." },
  { name: "Phone repair", detail: "Hands-on hardware diagnosis and six months in wholesale phone repair." },
  { name: "Web3 research", detail: "Token launches, testnets, campaigns and disciplined market research." },
  { name: "Market research", detail: "Competitors, pricing and opportunities — study the data before moving." },
];
export const projects = [
  { title: "Arroma Bakery & Café", category: "Websites", status: "LIVE", description: "A complete bakery and café website in Battaramulla. Real product photos, a menu, WhatsApp ordering and verified business details.", url: "https://arroma-bakery-cafe.vercel.app" },
  { title: "Bakes In Heaven", category: "Websites", status: "BUILT, PRE-LAUNCH", description: "A bakery website for Mount Lavinia, using the business’s own photos, menu and WhatsApp ordering. Built and held for the owner’s launch." },
  { title: "ScamGuard", category: "Products", status: "BUILT · LAUNCH STATUS UNCONFIRMED", description: "A Lovable mobile app for checking potential scams and submitting reports." },
  { title: "Fresh Flow Dashboard", category: "Products", status: "BUILT · LAUNCH STATUS UNCONFIRMED", description: "A Lovable dashboard for multi-location fresh food production, inventory, sales and planning." },
  { title: "ClubM — Pool Club Management", category: "Products", status: "LIVE SITE · IN DEVELOPMENT", description: "Front-desk software for billiards, snooker and PS5 lounges: live floor timers, hourly billing, fast settlement and player reputation.", url: "https://poolclubm.lovable.app/" },
  { title: "Palma PMS", category: "Products", status: "LIVE PREVIEW · IN DEVELOPMENT", description: "A property management system for villas and boutique hotels, including reports. AI and agentic features are planned.", url: "https://palmapms.lovable.app/" },
  { title: "Element Forge", category: "Products", status: "IN DEVELOPMENT", description: "An original Roblox adventure game: explore, collect elements and forge equipment. Headless build completed; awaiting playtest, not published." },
  { title: "Motion product-ad sample", category: "Motion", status: "SAMPLE", description: "An 18-second vertical ad with camera movement, kinetic type and a price reveal. A fictional-product sample, not client work." },
  { title: "HackerOne research", category: "Security", status: "ONGOING RESEARCH", description: "Authorised bug bounty research with AI-agent direction, scope checks and evidence-led reporting. 3 vulnerabilities found and 7 thanks on HackerOne; findings remain subject to program review.", url: "https://hackerone.com/yxosuf" },
];
export const experience = [
  { title: "Web building & digital products", label: "Independent work", detail: "Arroma Bakery & Café is live; Bakes In Heaven is built, pre-launch. Developing software for pool clubs and villas." },
  { title: "Bug bounty research", label: "HackerOne · yxosuf", detail: "AI-agent-directed security research within authorised scope, with careful evidence, duplicate checks and honest report statuses." },
  { title: "Motion & audience research", label: "Creative work", detail: "Product-ad samples, video direction and Pinterest audience analytics for Softré." },
  { title: "Wholesale phone repair", label: "6 months", detail: "Hardware diagnosis and repair in a wholesale phone section, working with imported second-hand phones." },
  { title: "Web3 & market research", label: "Research & campaigns", detail: "Token launches, testnets, airdrop campaigns and NFT markets, alongside competitor and opportunity research." },
];
export function pageMeta(title: string, description: string) {
  return [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }];
}
