// Per-location content for the Medical Spa location pages.
// Each entry is unique (hero, intro, Why cards, 4 SEO sections, POIs, FAQs).
// Rendered by src/components/LocationPage.astro. HALE's one studio is in Summerlin
// at 9691 Trailwood Dr; these pages serve each community but do not imply a branch
// there. POIs are real, well-known local destinations (general knowledge — confirm
// before publishing). No distances, travel times, or routes are stated in copy.

export interface LocationContent {
  name: string;
  title: string;
  description: string;
  heroDesc: string;
  intro: { tag: string; h2: string; desc: string };
  why: { h2: string; subtitle: string; cards: { label: string; text: string }[] };
  seo1: { eyebrow: string; h2: string; sub: string; a: { h3: string; items: string[] }; b: { h3: string; items: string[] } };
  seo2: { eyebrow: string; h2: string; sub: string; cards: { label: string; text: string }[] };
  seo3: { eyebrow: string; h2: string; paras: string[] };
  seo4: { eyebrow: string; h2: string; intro: string; items: string[]; outro: string };
  processH2: string;
  areasH2: string;
  areasSub: string;
  poiH2: string;
  poiIntro: string;
  pois: { name: string; desc: string }[];
  faqH2: string;
  faqs: { q: string; a: string }[];
  mapSrc: string;
}

export const locations: Record<string, LocationContent> = {
  "blue-diamond": {
    name: "Blue Diamond",
    title: "Medical Spa in Blue Diamond - HALE Aesthetics",
    description: "Serving Blue Diamond from our Summerlin studio, HALE Advanced Aesthetics offers personalized facials, corrective skincare, and aesthetic treatments.",
    heroDesc: "HALE Advanced Aesthetics is the Summerlin medical spa in Blue Diamond residents turn to for personalized facials, corrective skincare, and aesthetic treatments by appointment.",
    intro: { tag: "Serving Blue Diamond", h2: "Corrective skincare, a short trip from the village", desc: "Blue Diamond is a small, close-knit community on the edge of Red Rock Canyon. When residents want results-driven skincare, our Summerlin studio on Trailwood Drive is an easy destination to plan around a day in town." },
    why: {
      h2: "A medical spa worth the <em>drive into town</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón.",
      cards: [
        { label: "Worth planning for", text: "For a small community like Blue Diamond, one thoughtful appointment beats several rushed ones — so every visit starts with a full skin analysis." },
        { label: "Personalized care", text: "Your treatment is chosen for your skin after a consultation, never upsold from a fixed menu." },
        { label: "Outdoor-ready skin", text: "Life near Red Rock means plenty of sun and dry air, so we build homecare guidance around protecting and hydrating your skin." },
      ],
    },
    seo1: {
      eyebrow: "Choosing Well", h2: "What to look for in a medical spa near Blue Diamond",
      sub: "A little distance is worth it when the care is genuinely corrective rather than a one-off facial.",
      a: { h3: "A quick, generic facial", items: ["The same steps for every visitor", "Relaxation without a real plan", "No guidance for dry, sun-exposed skin"] },
      b: { h3: "A corrective HALE visit", items: ["A skin analysis and a personalized plan", "Advanced treatments matched to your skin", "Homecare built for a desert, outdoor lifestyle"] },
    },
    seo2: {
      eyebrow: "Match to Your Skin", h2: "Finding the right treatment for your skin goals",
      sub: "With a wide range of services in one studio, the right starting point depends on what your skin needs.",
      cards: [
        { label: "Hydration & glow", text: "Dry, dull skin often responds well to a personalized facial focused on hydration and gentle exfoliation." },
        { label: "Texture & clarity", text: "Concerns like congestion, scarring, or uneven texture may suit treatments such as peels or microneedling." },
        { label: "Not sure yet?", text: "If you are unsure, a consultation is the simplest first step — your esthetician points you in the right direction." },
      ],
    },
    seo3: {
      eyebrow: "Planning Your Visit", h2: "Making one trip into town <em>count</em>",
      paras: [
        "Because Blue Diamond is a quieter community a little removed from the city, many clients prefer to plan a single, unhurried visit rather than frequent quick appointments.",
        "We are happy to work with that. During your consultation your esthetician can suggest a realistic rhythm — sometimes a standalone treatment, sometimes a longer plan — so your trips into Summerlin are always worthwhile.",
      ],
    },
    seo4: {
      eyebrow: "Desert Skin Care", h2: "Protecting your skin in a dry, sunny climate",
      intro: "Living near Red Rock Canyon means sun, wind, and dry air — all of which are hard on skin. A few steady habits protect the results of a professional visit:",
      items: ["Wear daily sun protection", "Hydrate morning and night", "Use gentle, barrier-friendly products", "Reapply after time outdoors"],
      outro: "Your esthetician can tailor a simple routine to your skin and the desert climate, so your results hold up between visits.",
    },
    processH2: "What a visit from Blue Diamond looks like",
    areasH2: "Serving <em>Blue Diamond</em> & the west valley",
    areasSub: "Every treatment is performed at our Summerlin studio. Clients travel in from Blue Diamond and communities across the west valley.",
    poiH2: "Blue Diamond landmarks & directions to our studio",
    poiIntro: "Blue Diamond sits beside some of the valley's best-known outdoor destinations. Our clinic is in Summerlin at 9691 Trailwood Dr, Ste 109 — use the map below to plan your route.",
    pois: [
      { name: "Red Rock Canyon NCA", desc: "The scenic conservation area and scenic drive right beside the Blue Diamond community." },
      { name: "Cottonwood Valley Trails", desc: "Popular hiking and mountain-biking trailheads just outside the village." },
      { name: "Spring Mountain Ranch State Park", desc: "A historic state park and green space nearby in the Red Rock area." },
      { name: "Village of Blue Diamond", desc: "The small, walkable heart of the Blue Diamond community itself." },
    ],
    faqH2: "Blue Diamond <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Do you have a location in Blue Diamond?", a: "No. HALE Advanced Aesthetics has one studio, in Summerlin at 9691 Trailwood Dr, Ste 109. We welcome Blue Diamond clients there by appointment." },
      { q: "Is it far from Blue Diamond?", a: "Our studio is in Summerlin, on the west side of the valley. Use the directions map on this page to see the route from Blue Diamond to our address." },
      { q: "What treatments do you offer?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, and body contouring, plus gentle care for KP- and rosacea-prone skin." },
      { q: "How do I book?", a: "Book online in a few taps. A $20 deposit secures your appointment and is applied toward your service, and programs can be paid over time with Cherry, Klarna, or Afterpay." },
      { q: "Is HALE a medical spa?", a: "HALE is a skincare and aesthetics studio focused on personalized, corrective cosmetic skincare. For medical diagnosis or treatment, a qualified medical provider is the right person to see." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d103132.3099339655!2d-115.45928474739273!3d36.120667017329914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c8ba470cfe9ed9%3A0x97f13bd251f62f9c!2sBlue%20Diamond%2C%20Nevada%2C%20USA!3m2!1d36.046579!2d-115.4039631!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796112917211!5m2!1sen!2s",
  },

  "centennial-hills": {
    name: "Centennial Hills",
    title: "Medical Spa in Centennial Hills - HALE Aesthetics",
    description: "HALE Advanced Aesthetics welcomes Centennial Hills clients to its Summerlin studio for facials, corrective skincare, and advanced aesthetic treatments.",
    heroDesc: "HALE Advanced Aesthetics is a trusted medical spa in Centennial Hills' corner of the valley, offering personalized facials, corrective skincare, and aesthetic treatments in Summerlin.",
    intro: { tag: "Serving Centennial Hills", h2: "Corrective skincare for northwest Las Vegas", desc: "Centennial Hills is one of the northwest valley's busiest residential communities. For results-driven skincare, our Summerlin studio is a straightforward destination to fold into the week." },
    why: {
      h2: "The northwest's choice for <em>corrective skincare</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón.",
      cards: [
        { label: "Personalized plan", text: "Every Centennial Hills client receives a skin analysis and a plan built around their skin, not a fixed menu." },
        { label: "Advanced expertise", text: "Treatments are performed by an advanced esthetician and certified Face Reality Acne Specialist." },
        { label: "Easy to keep up", text: "You leave with practical homecare guidance, so progress continues between appointments." },
      ],
    },
    seo1: {
      eyebrow: "Choosing Well", h2: "How to choose a med spa as a Centennial Hills resident",
      sub: "In a community with plenty of options, it helps to know what separates a corrective studio from a basic one.",
      a: { h3: "A basic facial spa", items: ["One routine for everyone", "No real assessment of your skin", "Little follow-up after your visit"] },
      b: { h3: "A corrective HALE approach", items: ["A skin analysis before anything begins", "Treatments chosen for your concerns", "Ongoing homecare and support"] },
    },
    seo2: {
      eyebrow: "Services Explained", h2: "Understanding the treatments available at HALE",
      sub: "Knowing roughly what each service does makes your consultation faster and more productive.",
      cards: [
        { label: "Facials", text: "Personalized facials for hydration, glow, acne, aging, and men's skin concerns." },
        { label: "Advanced treatments", text: "Microneedling, microchanneling, and professional chemical peels for texture and clarity." },
        { label: "Targeted care", text: "Back treatment, body contouring, and gentle care for sensitive or bumpy skin." },
      ],
    },
    seo3: {
      eyebrow: "Fitting It In", h2: "Working an appointment into a <em>busy week</em>",
      paras: [
        "Centennial Hills households tend to keep full schedules, so the aim is to make each visit efficient — a focused consultation, the right treatment, and clear next steps.",
        "Your esthetician can recommend a visit rhythm that suits your routine, whether that is occasional maintenance or a structured plan, so skincare fits your life rather than competing with it.",
      ],
    },
    seo4: {
      eyebrow: "Between Visits", h2: "Keeping a simple, consistent routine at home",
      intro: "Most of your progress happens at home between appointments. A short, steady routine protects the work done in the treatment room:",
      items: ["Cleanse morning and night", "Hydrate to support the skin barrier", "Wear daily sun protection", "Stay consistent over time"],
      outro: "Because the right products depend on your skin, your esthetician can keep your routine simple and focused on what actually helps.",
    },
    processH2: "What a visit from Centennial Hills looks like",
    areasH2: "Serving <em>Centennial Hills</em> & northwest Las Vegas",
    areasSub: "Every treatment is performed at our Summerlin studio. Clients travel in from Centennial Hills and across the northwest valley.",
    poiH2: "Centennial Hills landmarks & directions to our studio",
    poiIntro: "Centennial Hills has plenty of parks and shopping of its own. Our clinic is in Summerlin at 9691 Trailwood Dr, Ste 109 — the map below shows your route.",
    pois: [
      { name: "Centennial Hills Park", desc: "A large community park with trails and sports fields at the heart of the area." },
      { name: "Centennial Center", desc: "A major shopping and dining hub serving northwest residents." },
      { name: "Floyd Lamb Park at Tule Springs", desc: "A scenic park with lakes and open space on the community's edge." },
      { name: "Centennial Hills Hospital", desc: "A well-known medical landmark anchoring the northwest community." },
    ],
    faqH2: "Centennial Hills <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Is there a HALE location in Centennial Hills?", a: "No. HALE has one studio, in Summerlin at 9691 Trailwood Dr, Ste 109, and welcomes Centennial Hills clients there by appointment." },
      { q: "What should I expect on a first visit?", a: "Your visit starts with a skin analysis so your esthetician can match the treatment to your skin and recommend a personalized plan." },
      { q: "Which services do you offer?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, body contouring, and gentle care for KP- and rosacea-prone skin." },
      { q: "How often should I come in?", a: "It depends on your skin and goals. Your esthetician can suggest a comfortable rhythm, whether you are maintaining results or working toward a specific change." },
      { q: "How do I book and pay?", a: "Book online; a $20 deposit secures your appointment and is applied toward your service. Programs can be paid over time with Cherry, Klarna, or Afterpay." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d51496.24425918575!2d-115.3175020162908!3d36.22697525877752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c8eb579c3ac771%3A0x6a0fc333889361b7!2sCentennial%20Hills%2C%20Las%20Vegas%2C%20NV%2C%20USA!3m2!1d36.271687299999996!2d-115.26445059999999!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796112941309!5m2!1sen!2s",
  },

  "downtown-las-vegas": {
    name: "Downtown Las Vegas",
    title: "Medical Spa in Downtown Las Vegas - HALE Aesthetics",
    description: "A short drive from Downtown Las Vegas, HALE Advanced Aesthetics offers facials, corrective skincare, and aesthetic treatments at its Summerlin studio.",
    heroDesc: "For a medical spa in Downtown Las Vegas' orbit, HALE Advanced Aesthetics offers personalized facials, corrective skincare, and aesthetic treatments at its Summerlin studio.",
    intro: { tag: "Serving Downtown Las Vegas", h2: "Corrective skincare beyond the city core", desc: "Downtown has energy to spare, but good skincare asks for a calmer setting. Our Summerlin studio gives downtown clients a quiet, focused space for results-driven treatments." },
    why: {
      h2: "A calm studio for a <em>busy downtown life</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón.",
      cards: [
        { label: "Focused, not rushed", text: "Downtown moves fast; your appointment does not. Each visit starts with a proper skin analysis." },
        { label: "Advanced expertise", text: "Care is provided by an advanced esthetician trained in corrective skincare protocols." },
        { label: "Low-maintenance homecare", text: "You leave with a simple routine that fits an on-the-go schedule." },
      ],
    },
    seo1: {
      eyebrow: "City Skin", h2: "Why city skin benefits from a corrective medical spa",
      sub: "Late nights, screen time, and urban air all show up on your skin — a corrective approach addresses the causes, not just the surface.",
      a: { h3: "A quick touch-up", items: ["Surface-level and short-lived", "No plan for recurring concerns", "Easy to repeat without progress"] },
      b: { h3: "A corrective HALE plan", items: ["A skin analysis and a real plan", "Treatments chosen for your concerns", "Homecare that keeps results going"] },
    },
    seo2: {
      eyebrow: "Match to Your Goals", h2: "Choosing services around your skin concerns",
      sub: "The right treatment depends on what you want to change — here is a simple way to think about it.",
      cards: [
        { label: "Dull or tired skin", text: "A personalized facial focused on hydration and glow can refresh skin that city life has worn down." },
        { label: "Breakouts & congestion", text: "Acne treatment and corrective protocols target clogged, inflamed, or congestion-prone skin." },
        { label: "Texture & tone", text: "Peels and microneedling work on scarring, pigmentation, and uneven texture over time." },
      ],
    },
    seo3: {
      eyebrow: "Scheduling", h2: "Fitting skincare into a <em>packed calendar</em>",
      paras: [
        "If your days downtown are full, the goal is an efficient visit: a clear consultation, the treatment that matters most, and a plan you can actually keep.",
        "Your esthetician can map out a realistic rhythm around your schedule — occasional resets or a longer program — so skincare stays a help, not another thing to juggle.",
      ],
    },
    seo4: {
      eyebrow: "Everyday Habits", h2: "Simple habits for skin that keeps late hours",
      intro: "Between visits, a few basics do a lot to protect your skin through a demanding routine:",
      items: ["Cleanse off the day every night", "Keep skin hydrated", "Wear daily sun protection", "Protect your sleep when you can"],
      outro: "Your esthetician can recommend a short, realistic routine built around how you actually live downtown.",
    },
    processH2: "What a visit from Downtown Las Vegas looks like",
    areasH2: "Serving <em>Downtown Las Vegas</em> & the valley",
    areasSub: "Every treatment is performed at our Summerlin studio. Clients travel in from downtown and neighborhoods across the valley.",
    poiH2: "Downtown Las Vegas landmarks & directions to our studio",
    poiIntro: "Downtown is full of recognizable destinations. Our clinic is in Summerlin at 9691 Trailwood Dr, Ste 109 — use the map below to plan your route from the city core.",
    pois: [
      { name: "Fremont Street Experience", desc: "The iconic covered pedestrian mall at the heart of downtown." },
      { name: "Las Vegas Arts District (18b)", desc: "The creative district known for galleries, dining, and First Friday." },
      { name: "The Smith Center", desc: "The performing-arts center in Symphony Park downtown." },
      { name: "Downtown Container Park", desc: "An open-air shopping and dining destination built from shipping containers." },
    ],
    faqH2: "Downtown Las Vegas <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Does HALE have a downtown location?", a: "No. HALE has a single studio in Summerlin at 9691 Trailwood Dr, Ste 109, and welcomes downtown clients there by appointment." },
      { q: "Can I fit a treatment into a lunch break or after work?", a: "We can plan an efficient visit, but travel time from downtown varies. Use the directions map to gauge your route, and we will help you choose a treatment that fits your window." },
      { q: "What treatments do you offer?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, body contouring, and gentle care for sensitive skin." },
      { q: "How do I book?", a: "Book online; a $20 deposit secures your appointment and is applied toward your service, with payment plans available through Cherry, Klarna, or Afterpay." },
      { q: "Is this a medical facility?", a: "HALE is a skincare and aesthetics studio offering cosmetic corrective skincare. For medical care, please see a qualified medical provider." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d51527.31514632868!2d-115.2641077022176!3d36.1797612687926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c8c373a778174d%3A0xfb08722262eae752!2sDowntown%20Las%20Vegas%2C%20Las%20Vegas%2C%20NV%2C%20USA!3m2!1d36.1692059!2d-115.14061079999999!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796112958014!5m2!1sen!2s",
  },

  "downtown-summerlin": {
    name: "Downtown Summerlin",
    title: "Medical Spa in Downtown Summerlin - HALE Aesthetics",
    description: "Minutes from Downtown Summerlin, HALE Advanced Aesthetics offers personalized facials, corrective skincare, and aesthetic treatments at its studio.",
    heroDesc: "HALE Advanced Aesthetics is a medical spa in Downtown Summerlin's neighborhood, pairing personalized facials and corrective skincare with the area's shopping and dining.",
    intro: { tag: "Serving Downtown Summerlin", h2: "Pair a treatment with a day out", desc: "Downtown Summerlin is the area's hub for shopping, dining, and events. Our studio sits nearby in Summerlin, so a skincare appointment slots easily into a day spent around the district." },
    why: {
      h2: "Skincare that fits your <em>Summerlin routine</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón.",
      cards: [
        { label: "Right around the corner", text: "For Downtown Summerlin regulars, our Trailwood Drive studio is an easy addition to a day of errands or dining." },
        { label: "Personalized care", text: "Every visit starts with a skin analysis, so your treatment is chosen for your skin." },
        { label: "Results that last", text: "You leave with homecare guidance to keep your skin on track between visits." },
      ],
    },
    seo1: {
      eyebrow: "Make It Count", h2: "Turning errands into a skincare reset",
      sub: "A visit near Downtown Summerlin can be more than a quick facial — it can be the start of a real plan.",
      a: { h3: "A one-off pampering stop", items: ["Nice, but short-lived", "No plan for your concerns", "Easy to repeat without change"] },
      b: { h3: "A corrective HALE visit", items: ["A skin analysis and a tailored plan", "Treatments chosen for your goals", "Homecare to protect your results"] },
    },
    seo2: {
      eyebrow: "Services at a Glance", h2: "Matching treatments to what your skin needs",
      sub: "With many services under one roof, it helps to know roughly where to start.",
      cards: [
        { label: "Glow & maintenance", text: "Signature and age-defying facials keep skin hydrated, smooth, and healthy-looking." },
        { label: "Clarity & correction", text: "Acne treatment, peels, and microneedling target breakouts, scars, and texture." },
        { label: "Body & targeted", text: "Back treatment and body contouring round out the menu for head-to-toe care." },
      ],
    },
    seo3: {
      eyebrow: "Convenience", h2: "Why Downtown Summerlin clients <em>come back</em>",
      paras: [
        "Being close to Downtown Summerlin means your appointment can fit naturally into a day you are already spending in the area — shopping, dining, or catching a game at the ballpark.",
        "What keeps clients returning is the care itself: a personalized plan, advanced treatments, and an esthetician who treats your skin as an ongoing relationship rather than a single visit.",
      ],
    },
    seo4: {
      eyebrow: "Before You Visit", h2: "How to prepare for a productive appointment",
      intro: "A little preparation makes your visit smoother, especially if you are stopping in around other plans:",
      items: ["Arrive with clean skin and minimal makeup", "Note products or medications you use", "Think about your main skin goals", "Allow time for your consultation"],
      outro: "Because every visit begins with a skin analysis, there is no need to decide on a treatment in advance — your esthetician will guide you.",
    },
    processH2: "What a visit from Downtown Summerlin looks like",
    areasH2: "Serving <em>Downtown Summerlin</em> & the west valley",
    areasSub: "Every treatment is performed at our Summerlin studio. Clients visit from Downtown Summerlin and neighborhoods throughout the community.",
    poiH2: "Downtown Summerlin landmarks & directions to our studio",
    poiIntro: "Downtown Summerlin anchors the area's social life. Our clinic is in Summerlin at 9691 Trailwood Dr, Ste 109 — the map below shows your route.",
    pois: [
      { name: "Downtown Summerlin", desc: "The open-air shopping, dining, and entertainment district on Festival Plaza Drive." },
      { name: "Las Vegas Ballpark", desc: "Home of the Las Vegas Aviators, right in the Downtown Summerlin district." },
      { name: "City National Arena", desc: "The Vegas Golden Knights practice facility and public ice rink nearby." },
      { name: "Festival Plaza Drive", desc: "The walkable main stretch lined with shops, restaurants, and seasonal events." },
    ],
    faqH2: "Downtown Summerlin <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Are you located inside Downtown Summerlin?", a: "Our studio is nearby in Summerlin at 9691 Trailwood Dr, Ste 109 — not inside the Downtown Summerlin shopping district itself. We welcome clients from the area by appointment." },
      { q: "Can I combine an appointment with shopping or dining?", a: "Many clients do. Book a time that works around your plans, and we will help you choose a treatment that fits your schedule." },
      { q: "What services are available?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, body contouring, and gentle care for sensitive skin." },
      { q: "How do I book and pay?", a: "Book online; a $20 deposit secures your appointment and is applied toward your service, with payment plans via Cherry, Klarna, or Afterpay." },
      { q: "Do you offer consultations?", a: "Yes. Every visit begins with a skin analysis so your treatment is matched to your skin and goals." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d25765.75378163335!2d-115.34362800703458!3d36.17338657828498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c8be5571ee17f3%3A0xbfecc882a378813a!2sDowntown%20Summerlin%2C%201980%20Festival%20Plaza%20Dr%2C%20Las%20Vegas%2C%20NV%2089135%2C%20United%20States!3m2!1d36.1497998!2d-115.3330209!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796112971757!5m2!1sen!2s",
  },

  "lone-mountain": {
    name: "Lone Mountain",
    title: "Medical Spa in Lone Mountain - HALE Aesthetics",
    description: "HALE Advanced Aesthetics welcomes Lone Mountain clients to its Summerlin studio for personalized facials, corrective skincare, and aesthetic treatments.",
    heroDesc: "HALE Advanced Aesthetics is a medical spa in Lone Mountain's part of the valley, offering personalized facials, corrective skincare, and aesthetic treatments from its Summerlin studio.",
    intro: { tag: "Serving Lone Mountain", h2: "Corrective skincare near the mountain", desc: "Lone Mountain is a settled residential community built around its namesake peak and park. For personalized skincare, our nearby Summerlin studio is an easy fit into daily life." },
    why: {
      h2: "A neighborhood choice for <em>real results</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón.",
      cards: [
        { label: "Close to home", text: "For Lone Mountain residents, our Trailwood Drive studio is a convenient, familiar destination." },
        { label: "Personalized care", text: "Your treatment is chosen after a skin analysis — built for your skin, not a fixed menu." },
        { label: "Active-lifestyle skin", text: "If you spend time on the trails, we build homecare around sun protection and hydration." },
      ],
    },
    seo1: {
      eyebrow: "Choosing Well", h2: "What sets a corrective studio apart",
      sub: "If you have tried the occasional facial, a corrective approach can feel like a different experience.",
      a: { h3: "An occasional facial", items: ["Pleasant but surface-level", "Same routine regardless of skin", "No plan beyond the appointment"] },
      b: { h3: "A corrective HALE approach", items: ["A skin analysis and a tailored plan", "Treatments chosen for your concerns", "Homecare and follow-up guidance"] },
    },
    seo2: {
      eyebrow: "Find Your Fit", h2: "Choosing a treatment based on your goals",
      sub: "Different goals point to different starting treatments — a consultation confirms the right one for you.",
      cards: [
        { label: "Healthier, hydrated skin", text: "Personalized facials suit maintenance, dryness, and a dull, tired look." },
        { label: "Clearer skin", text: "Acne treatment and peels help with breakouts, congestion, and uneven tone." },
        { label: "Smoother texture", text: "Microneedling and microchanneling target scars, pores, and fine lines over time." },
      ],
    },
    seo3: {
      eyebrow: "Recreation & Skin", h2: "Caring for skin that <em>loves the outdoors</em>",
      paras: [
        "With Lone Mountain Regional Park and its trails close by, many residents spend real time outdoors — which means more sun, wind, and dry air on the skin.",
        "A professional facial handles the deeper work, while a steady homecare routine protects your skin between hikes. Your esthetician can tailor both to an active, outdoor lifestyle.",
      ],
    },
    seo4: {
      eyebrow: "Planning Ahead", h2: "Thinking about your treatment schedule",
      intro: "Skin renews gradually, so the right cadence matters more than any single appointment. A few things shape it:",
      items: ["Whether you are maintaining or correcting", "How your skin responds over time", "Your lifestyle and sun exposure", "Your homecare consistency"],
      outro: "During your consultation your esthetician can suggest a realistic rhythm and adjust it as your skin changes.",
    },
    processH2: "What a visit from Lone Mountain looks like",
    areasH2: "Serving <em>Lone Mountain</em> & the northwest valley",
    areasSub: "Every treatment is performed at our Summerlin studio. Clients travel in from Lone Mountain and surrounding northwest communities.",
    poiH2: "Lone Mountain landmarks & directions to our studio",
    poiIntro: "Lone Mountain is defined by its park and peak. Our clinic is in Summerlin at 9691 Trailwood Dr, Ste 109 — use the map below to plan your route.",
    pois: [
      { name: "Lone Mountain Regional Park", desc: "A popular community park with trails, open space, and a trail to the summit." },
      { name: "Lone Mountain summit trail", desc: "The well-known hiking route to the top of the namesake peak." },
      { name: "Lone Mountain Village", desc: "A nearby shopping and dining center serving the community." },
      { name: "Angel Park", desc: "A recognizable golf and recreation destination close to the area." },
    ],
    faqH2: "Lone Mountain <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Is HALE located in Lone Mountain?", a: "No. HALE has one studio, in Summerlin at 9691 Trailwood Dr, Ste 109, and welcomes Lone Mountain clients there by appointment." },
      { q: "What treatments do you offer?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, body contouring, and gentle care for KP- and rosacea-prone skin." },
      { q: "I spend a lot of time outdoors — can you help?", a: "Yes. Your esthetician can recommend treatments and a homecare routine focused on protecting and hydrating skin exposed to sun and dry air." },
      { q: "How often should I visit?", a: "That depends on your skin and goals. Your esthetician can suggest a comfortable rhythm during your consultation." },
      { q: "How do I book and pay?", a: "Book online; a $20 deposit secures your appointment and is applied toward your service, with payment plans via Cherry, Klarna, or Afterpay." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d51506.48656548097!2d-115.31750201647367!3d36.21141735999613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c8eae323f49211%3A0xab7da429c05b7194!2sLone%20Mountain%20Village%2C%20Las%20Vegas%2C%20NV%2089129%2C%20USA!3m2!1d36.2452541!2d-115.2489368!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796112987259!5m2!1sen!2s",
  },

  "north-las-vegas": {
    name: "North Las Vegas",
    title: "Medical Spa in North Las Vegas - HALE Aesthetics",
    description: "A drive from North Las Vegas, HALE Advanced Aesthetics offers personalized facials, corrective skincare, and aesthetic treatments at its Summerlin studio.",
    heroDesc: "HALE Advanced Aesthetics is a medical spa in North Las Vegas' part of the valley, offering personalized facials, corrective skincare, and aesthetic treatments from its Summerlin studio.",
    intro: { tag: "Serving North Las Vegas", h2: "Corrective skincare for North Las Vegas", desc: "North Las Vegas is a large, growing city with its own parks and communities. For results-driven skincare, our Summerlin studio is a worthwhile destination to plan into the week." },
    why: {
      h2: "Results worth the <em>trip across town</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón.",
      cards: [
        { label: "Worth planning for", text: "If you are driving in from North Las Vegas, one thorough, personalized visit makes the trip count." },
        { label: "Advanced expertise", text: "Treatments are performed by an advanced esthetician and certified Face Reality Acne Specialist." },
        { label: "Clear next steps", text: "You leave with a plan and homecare guidance, so progress continues at home." },
      ],
    },
    seo1: {
      eyebrow: "Choosing Well", h2: "Why a corrective approach is worth the drive",
      sub: "If you are traveling across the valley, it helps to visit a studio that works toward lasting results.",
      a: { h3: "A nearby quick facial", items: ["Convenient but surface-level", "No real plan for your skin", "Little to show over time"] },
      b: { h3: "A corrective HALE visit", items: ["A skin analysis and a tailored plan", "Advanced treatments for your concerns", "Homecare that keeps results going"] },
    },
    seo2: {
      eyebrow: "Services Explained", h2: "Understanding your treatment options",
      sub: "A quick overview of what each type of service is best suited to.",
      cards: [
        { label: "Facials", text: "Personalized facials for hydration, glow, acne, aging, and men's skin." },
        { label: "Advanced treatments", text: "Microneedling, microchanneling, and chemical peels for texture and clarity." },
        { label: "Targeted care", text: "Back treatment, body contouring, and gentle care for sensitive skin." },
      ],
    },
    seo3: {
      eyebrow: "Planning the Trip", h2: "Making a cross-town visit <em>worthwhile</em>",
      paras: [
        "Because North Las Vegas sits across the valley from Summerlin, many clients prefer fewer, more complete visits rather than frequent short ones.",
        "Your esthetician can plan a rhythm that respects the drive — a focused standalone treatment or a structured program — so every trip in delivers real value.",
      ],
    },
    seo4: {
      eyebrow: "Consultations", h2: "What to expect from your first consultation",
      intro: "Every visit starts with a consultation and skin analysis. Here is what that involves:",
      items: ["A look at your skin and concerns", "A conversation about your goals", "A recommended treatment and plan", "Honest guidance on what is realistic"],
      outro: "There is no need to decide on a treatment before you arrive — the consultation is where the right choice becomes clear.",
    },
    processH2: "What a visit from North Las Vegas looks like",
    areasH2: "Serving <em>North Las Vegas</em> & the greater valley",
    areasSub: "Every treatment is performed at our Summerlin studio. Clients travel in from North Las Vegas and across the valley.",
    poiH2: "North Las Vegas landmarks & directions to our studio",
    poiIntro: "North Las Vegas has plenty of parks and destinations of its own. Our clinic is in Summerlin at 9691 Trailwood Dr, Ste 109 — the map below shows your route.",
    pois: [
      { name: "Craig Ranch Regional Park", desc: "A large regional park with trails, sports areas, and an amphitheater." },
      { name: "Aliante Nature Discovery Park", desc: "A family park known for its dinosaur features and walking paths." },
      { name: "Las Vegas Motor Speedway", desc: "The well-known motorsports venue on the city's northern edge." },
      { name: "Aliante Casino + Hotel", desc: "A recognizable entertainment and dining destination in the north valley." },
    ],
    faqH2: "North Las Vegas <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Does HALE have a North Las Vegas location?", a: "No. HALE has one studio, in Summerlin at 9691 Trailwood Dr, Ste 109, and welcomes North Las Vegas clients there by appointment." },
      { q: "It is a bit of a drive — is it worth it?", a: "Many clients plan fewer, more complete visits. Use the directions map to see your route, and we will help you make each appointment count." },
      { q: "What services do you offer?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, body contouring, and gentle care for sensitive skin." },
      { q: "Do you take first-time clients?", a: "Yes. First-time clients can start with the $89 HALE Introductory Facial while we evaluate your skin." },
      { q: "How do I book and pay?", a: "Book online; a $20 deposit secures your appointment and is applied toward your service, with payment plans via Cherry, Klarna, or Afterpay." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d51523.8605770201!2d-115.25300661678381!3d36.185013312069096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c8c2b00ad43d33%3A0x22c7fa13f5acf526!2sNorth%20Las%20Vegas%2C%20Nevada%2C%20USA!3m2!1d36.1988592!2d-115.1175013!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796113008542!5m2!1sen!2s",
  },

  "peccole-ranch": {
    name: "Peccole Ranch",
    title: "Medical Spa in Peccole Ranch - HALE Aesthetics",
    description: "Minutes from Peccole Ranch, HALE Advanced Aesthetics offers personalized facials, corrective skincare, and aesthetic treatments at its Summerlin studio.",
    heroDesc: "HALE Advanced Aesthetics is a neighborhood medical spa in Peccole Ranch's part of Summerlin, offering personalized facials, corrective skincare, and aesthetic treatments by appointment.",
    intro: { tag: "Serving Peccole Ranch", h2: "A neighborhood studio for Peccole Ranch", desc: "Peccole Ranch is an established Summerlin residential community with parks and amenities woven through it. Our studio is close by, making personalized skincare an easy part of your routine." },
    why: {
      h2: "Your Summerlin <em>neighborhood med spa</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón.",
      cards: [
        { label: "Just minutes away", text: "For Peccole Ranch residents, our Trailwood Drive studio is genuinely around the corner." },
        { label: "Personalized care", text: "Every visit begins with a skin analysis so your treatment fits your skin." },
        { label: "Easy to maintain", text: "Living close by makes a consistent plan simple to keep up." },
      ],
    },
    seo1: {
      eyebrow: "Choosing Well", h2: "What a corrective med spa does differently",
      sub: "When a studio is close to home, it is worth choosing one that works toward lasting results.",
      a: { h3: "A basic facial", items: ["One routine for everyone", "No skin assessment", "No plan after your visit"] },
      b: { h3: "A corrective HALE approach", items: ["A skin analysis first", "Treatments chosen for your skin", "Homecare and follow-up"] },
    },
    seo2: {
      eyebrow: "Match to Your Skin", h2: "Choosing services for your skin concerns",
      sub: "A simple way to think about where to start with your skin.",
      cards: [
        { label: "Everyday glow", text: "Personalized facials keep skin hydrated, smooth, and healthy-looking." },
        { label: "Clearing things up", text: "Acne treatment and peels address breakouts, congestion, and uneven tone." },
        { label: "Smoothing texture", text: "Microneedling and microchanneling work on scars, pores, and fine lines." },
      ],
    },
    seo3: {
      eyebrow: "Convenience", h2: "The upside of a studio <em>close to home</em>",
      paras: [
        "When your skincare studio is only minutes from Peccole Ranch, consistency becomes easy — and consistency is what skincare rewards most.",
        "A short distance makes it simpler to keep a steady rhythm of visits, so your esthetician can build a plan knowing you can follow through without a major detour.",
      ],
    },
    seo4: {
      eyebrow: "Between Visits", h2: "Building a routine you will actually keep",
      intro: "Being close by helps, but your daily routine still does most of the work. Keep it simple:",
      items: ["Cleanse morning and night", "Hydrate to support your barrier", "Wear daily sun protection", "Stay consistent"],
      outro: "Your esthetician can recommend a short routine suited to your skin, so looking after it never feels complicated.",
    },
    processH2: "What a visit from Peccole Ranch looks like",
    areasH2: "Serving <em>Peccole Ranch</em> & the Summerlin area",
    areasSub: "Every treatment is performed at our Summerlin studio, right in your part of the community. Clients visit from Peccole Ranch and nearby villages.",
    poiH2: "Peccole Ranch landmarks & directions to our studio",
    poiIntro: "Peccole Ranch is a familiar, amenity-rich community. Our clinic is in Summerlin at 9691 Trailwood Dr, Ste 109 — the map below shows your route.",
    pois: [
      { name: "Peccole Ranch community parks", desc: "The network of neighborhood parks and paths woven through the community." },
      { name: "Angel Park Golf Club", desc: "A well-known golf destination near the Peccole Ranch area." },
      { name: "Boca Park", desc: "A popular shopping and dining center serving nearby Summerlin neighborhoods." },
      { name: "Suncoast Hotel + Casino", desc: "A recognizable entertainment and dining landmark on the community's edge." },
    ],
    faqH2: "Peccole Ranch <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Are you near Peccole Ranch?", a: "Yes — our studio is nearby in Summerlin at 9691 Trailwood Dr, Ste 109. We welcome Peccole Ranch clients by appointment." },
      { q: "What services do you offer?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, body contouring, and gentle care for KP- and rosacea-prone skin." },
      { q: "I want to keep a regular routine — can you help?", a: "Absolutely. Your esthetician can suggest a visit rhythm and homecare routine that fit easily into daily life." },
      { q: "Do you offer consultations?", a: "Yes. Every visit begins with a skin analysis so your treatment is matched to your skin and goals." },
      { q: "How do I book and pay?", a: "Book online; a $20 deposit secures your appointment and is applied toward your service, with payment plans via Cherry, Klarna, or Afterpay." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d25766.56425296139!2d-115.32211365704171!3d36.17092162833351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c8bf744ecd13f9%3A0xcc2da1a2f271a34!2sPeccole%20Ranch%2C%20Las%20Vegas%2C%20NV%2C%20USA!3m2!1d36.1544848!2d-115.3021871!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796113023392!5m2!1sen!2s",
  },

  "providence": {
    name: "Providence",
    title: "Medical Spa in Providence - HALE Advanced Aesthetics",
    description: "HALE Advanced Aesthetics welcomes Providence clients to its Summerlin studio for personalized facials, corrective skincare, and aesthetic treatments.",
    heroDesc: "HALE Advanced Aesthetics is a medical spa in Providence's northwest community, offering personalized facials, corrective skincare, and aesthetic treatments by appointment from its Summerlin studio.",
    intro: { tag: "Serving Providence", h2: "Corrective skincare for a master-planned community", desc: "Providence is a family-focused, master-planned community in the northwest valley. For personalized, results-driven skincare, our Summerlin studio is an easy destination to plan around." },
    why: {
      h2: "A med spa that <em>plans ahead with you</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón.",
      cards: [
        { label: "Built around you", text: "Providence clients receive a skin analysis and a plan shaped around their skin and schedule." },
        { label: "Advanced expertise", text: "Care is provided by an advanced esthetician and certified Face Reality Acne Specialist." },
        { label: "Family-friendly flexibility", text: "Payment plans and a simple booking process make appointments easy to arrange around busy households." },
      ],
    },
    seo1: {
      eyebrow: "Choosing Well", h2: "Choosing a med spa for the whole family's skin",
      sub: "From teens to grown-ups, skin concerns vary — a corrective studio can meet different needs.",
      a: { h3: "A one-size facial spa", items: ["Same routine for every age and skin", "No assessment of individual concerns", "Little guidance to take home"] },
      b: { h3: "A corrective HALE approach", items: ["A skin analysis for each person", "Treatments matched to specific concerns", "Clear homecare for every routine"] },
    },
    seo2: {
      eyebrow: "Find Your Fit", h2: "Matching treatments to different skin concerns",
      sub: "A quick guide to where common concerns usually start.",
      cards: [
        { label: "Breakouts", text: "Acne treatment and corrective protocols suit teens and adults dealing with congestion and breakouts." },
        { label: "Maintenance & glow", text: "Personalized facials keep skin hydrated, smooth, and healthy-looking." },
        { label: "Aging & texture", text: "Age-defying facials, peels, and microneedling address lines, firmness, and texture." },
      ],
    },
    seo3: {
      eyebrow: "Scheduling", h2: "Planning appointments around a <em>busy household</em>",
      paras: [
        "Providence families tend to juggle full calendars, so the aim is to make each visit efficient and worth the trip across the northwest valley.",
        "Your esthetician can suggest a realistic rhythm — seasonal resets or an ongoing plan — and the simple booking process and payment options keep appointments easy to arrange.",
      ],
    },
    seo4: {
      eyebrow: "Everyday Routine", h2: "Keeping skincare simple between appointments",
      intro: "A steady, uncomplicated routine protects the results of a professional visit — no long regimen required:",
      items: ["Cleanse morning and night", "Hydrate daily", "Wear sun protection", "Keep it consistent"],
      outro: "Your esthetician can recommend just a few focused steps, so a skincare routine fits into real family life.",
    },
    processH2: "What a visit from Providence looks like",
    areasH2: "Serving <em>Providence</em> & the northwest valley",
    areasSub: "Every treatment is performed at our Summerlin studio. Clients travel in from Providence and surrounding northwest communities.",
    poiH2: "Providence landmarks & directions to our studio",
    poiIntro: "Providence is known for its parks and community spaces. Our clinic is in Summerlin at 9691 Trailwood Dr, Ste 109 — the map below shows your route.",
    pois: [
      { name: "Huckleberry Park", desc: "A popular community park with playgrounds and open space in Providence." },
      { name: "Knickerbocker Park", desc: "A neighborhood park serving Providence families." },
      { name: "Providence Community", desc: "The master-planned neighborhood's walking paths and gathering spaces." },
      { name: "Floyd Lamb Park at Tule Springs", desc: "A scenic park with lakes and wildlife on the northwest edge of the valley." },
    ],
    faqH2: "Providence <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Is HALE located in Providence?", a: "No. HALE has one studio, in Summerlin at 9691 Trailwood Dr, Ste 109, and welcomes Providence clients there by appointment." },
      { q: "Do you treat teen acne as well as adult skin?", a: "We offer acne treatment and personalized care for a range of ages and concerns. Every plan starts with a skin analysis to confirm what is appropriate." },
      { q: "What services do you offer?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, body contouring, and gentle care for sensitive skin." },
      { q: "How do I book and pay?", a: "Book online; a $20 deposit secures your appointment and is applied toward your service, with payment plans via Cherry, Klarna, or Afterpay." },
      { q: "Do you offer a first-time offer?", a: "Yes. First-time clients can start with the $89 HALE Introductory Facial while we evaluate your skin." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d102971.42498966114!2d-115.40686659156086!3d36.24296682885439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c893734ee60031%3A0x2244cf62032f4e3a!2sProvidence%2C%20Las%20Vegas%2C%20NV%2C%20USA!3m2!1d36.2972572!2d-115.325243!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796113037930!5m2!1sen!2s",
  },

  "skye-canyon": {
    name: "Skye Canyon",
    title: "Medical Spa in Skye Canyon - HALE Advanced Aesthetics",
    description: "HALE Advanced Aesthetics welcomes Skye Canyon clients to its Summerlin studio for personalized facials, corrective skincare, and aesthetic treatments.",
    heroDesc: "HALE Advanced Aesthetics is a medical spa in Skye Canyon's active community, offering personalized facials, corrective skincare, and aesthetic treatments from its Summerlin studio.",
    intro: { tag: "Serving Skye Canyon", h2: "Skincare for an active, outdoor community", desc: "Skye Canyon is a newer northwest community built around an outdoor, active lifestyle. For skin that spends real time in the sun, our Summerlin studio offers personalized, protective care." },
    why: {
      h2: "Care for <em>active, sun-loving skin</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón.",
      cards: [
        { label: "Built for your lifestyle", text: "If you are outdoors often, your plan centers on protecting and repairing sun-exposed skin." },
        { label: "Personalized care", text: "Every visit starts with a skin analysis, so treatment fits your skin and your activity level." },
        { label: "Practical homecare", text: "You leave with a simple routine focused on hydration and sun protection." },
      ],
    },
    seo1: {
      eyebrow: "Choosing Well", h2: "Why active lifestyles benefit from corrective care",
      sub: "Time outdoors is great for you — but it asks more of your skin, which a corrective approach is built to handle.",
      a: { h3: "An occasional facial", items: ["Feels nice, fades fast", "Ignores sun and sweat damage", "No ongoing plan"] },
      b: { h3: "A corrective HALE plan", items: ["A skin analysis and a tailored plan", "Treatments for texture, tone, and repair", "Homecare built for an outdoor life"] },
    },
    seo2: {
      eyebrow: "Find Your Fit", h2: "Choosing a treatment for your skin goals",
      sub: "Different goals point toward different starting treatments.",
      cards: [
        { label: "Sun-stressed skin", text: "Facials and peels help refresh skin affected by sun, wind, and dryness." },
        { label: "Texture & scars", text: "Microneedling and microchanneling work on texture, pores, and scarring over time." },
        { label: "Clarity", text: "Acne treatment and corrective protocols target breakouts and congestion." },
      ],
    },
    seo3: {
      eyebrow: "Outdoor Life", h2: "Protecting skin that <em>plays outside</em>",
      paras: [
        "With parks, trails, and easy access toward Mount Charleston, Skye Canyon encourages an active outdoor life — which means sun, sweat, and dry air for your skin.",
        "A professional treatment handles the deeper repair, while a consistent homecare routine protects your skin day to day. Your esthetician can tailor both to how you spend your time.",
      ],
    },
    seo4: {
      eyebrow: "Daily Protection", h2: "Everyday habits for sun-exposed skin",
      intro: "For an active, outdoor community, a few protective habits matter most between visits:",
      items: ["Wear and reapply sun protection", "Hydrate before and after activity", "Cleanse off sweat and sunscreen", "Keep the routine consistent"],
      outro: "Your esthetician can build a simple, protective routine around your activities, so your skin keeps up with your lifestyle.",
    },
    processH2: "What a visit from Skye Canyon looks like",
    areasH2: "Serving <em>Skye Canyon</em> & the northwest valley",
    areasSub: "Every treatment is performed at our Summerlin studio. Clients travel in from Skye Canyon and nearby northwest communities.",
    poiH2: "Skye Canyon landmarks & directions to our studio",
    poiIntro: "Skye Canyon is built around its outdoor spaces. Our clinic is in Summerlin at 9691 Trailwood Dr, Ste 109 — the map below shows your route.",
    pois: [
      { name: "Skye Canyon Park", desc: "The community's signature park with fields, trails, and gathering spaces." },
      { name: "Skye Center", desc: "The neighborhood hub for events and community activities." },
      { name: "Mount Charleston access", desc: "The nearby gateway toward the mountains for hiking and cooler-weather recreation." },
      { name: "Eagle Canyon area trails", desc: "Open space and paths serving the active Skye Canyon lifestyle." },
    ],
    faqH2: "Skye Canyon <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Does HALE have a Skye Canyon location?", a: "No. HALE has one studio, in Summerlin at 9691 Trailwood Dr, Ste 109, and welcomes Skye Canyon clients there by appointment." },
      { q: "I am outdoors a lot — which treatment is best?", a: "That depends on your skin. Your esthetician can recommend treatments and a homecare routine focused on sun protection, hydration, and repair." },
      { q: "What services do you offer?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, body contouring, and gentle care for sensitive skin." },
      { q: "How do I book and pay?", a: "Book online; a $20 deposit secures your appointment and is applied toward your service, with payment plans via Cherry, Klarna, or Afterpay." },
      { q: "Do you offer consultations?", a: "Yes. Every visit begins with a skin analysis so your treatment is matched to your skin and goals." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d102967.61858353703!2d-115.3775677414229!3d36.24585602795172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c8931d62713141%3A0xa264be72aa26bbb9!2sSkye%20Canyon%2C%20Las%20Vegas%2C%20NV%2C%20USA!3m2!1d36.314174!2d-115.31494409999999!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796113052485!5m2!1sen!2s",
  },

  "spring-valley": {
    name: "Spring Valley",
    title: "Medical Spa in Spring Valley - HALE Aesthetics",
    description: "Serving Spring Valley from our Summerlin studio, HALE Advanced Aesthetics offers personalized facials, corrective skincare, and aesthetic treatments.",
    heroDesc: "HALE Advanced Aesthetics is a medical spa in Spring Valley's established community, offering personalized facials, corrective skincare, and aesthetic treatments by appointment from Summerlin.",
    intro: { tag: "Serving Spring Valley", h2: "Corrective skincare for Spring Valley", desc: "Spring Valley is one of the valley's large, established communities, rich with shopping and dining. For results-driven skincare, our Summerlin studio is a straightforward destination to plan around." },
    why: {
      h2: "A trusted choice for <em>everyday skincare</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón.",
      cards: [
        { label: "Personalized plan", text: "Spring Valley clients receive a skin analysis and a plan built around their skin, not a fixed menu." },
        { label: "Advanced expertise", text: "Treatments are performed by an advanced esthetician and certified Face Reality Acne Specialist." },
        { label: "Results that last", text: "You leave with homecare guidance to protect and extend your results." },
      ],
    },
    seo1: {
      eyebrow: "Choosing Well", h2: "Telling a corrective med spa from a day spa",
      sub: "Both can feel relaxing — but only one is built to change your skin over time.",
      a: { h3: "A relaxing day spa", items: ["Focused on pampering", "Same service for everyone", "No corrective plan"] },
      b: { h3: "A corrective HALE studio", items: ["A skin analysis and a plan", "Treatments chosen for your concerns", "Homecare and follow-up"] },
    },
    seo2: {
      eyebrow: "Services Explained", h2: "Understanding what each treatment is for",
      sub: "A short overview to help you walk into your consultation informed.",
      cards: [
        { label: "Facials", text: "Personalized facials for hydration, glow, acne, aging, and men's skin." },
        { label: "Advanced treatments", text: "Microneedling, microchanneling, and chemical peels for texture and clarity." },
        { label: "Targeted care", text: "Back treatment, body contouring, and gentle care for sensitive skin." },
      ],
    },
    seo3: {
      eyebrow: "Everyday Convenience", h2: "Skincare that fits an <em>established routine</em>",
      paras: [
        "Spring Valley residents already have favorite spots across the area for errands and dining, and a skincare appointment can slot into that familiar rhythm.",
        "Your esthetician can recommend a visit cadence that fits your routine, whether you are maintaining results or working toward a specific change, so skincare becomes a natural habit.",
      ],
    },
    seo4: {
      eyebrow: "Planning Ahead", h2: "How to plan a treatment schedule that works",
      intro: "Skin renews gradually, so a sensible schedule matters more than any single visit. A few factors shape it:",
      items: ["Maintenance versus correction", "How your skin responds", "Your routine and lifestyle", "Your homecare consistency"],
      outro: "Your esthetician can suggest a realistic rhythm during your consultation and adjust it as your skin changes.",
    },
    processH2: "What a visit from Spring Valley looks like",
    areasH2: "Serving <em>Spring Valley</em> & the west valley",
    areasSub: "Every treatment is performed at our Summerlin studio. Clients travel in from Spring Valley and surrounding communities.",
    poiH2: "Spring Valley landmarks & directions to our studio",
    poiIntro: "Spring Valley is known for its shopping, dining, and recreation. Our clinic is in Summerlin at 9691 Trailwood Dr, Ste 109 — the map below shows your route.",
    pois: [
      { name: "Las Vegas Chinatown", desc: "The well-known Spring Mountain Road corridor of restaurants and shops." },
      { name: "Wet'n'Wild Las Vegas", desc: "A popular seasonal water park on the southwest side." },
      { name: "Rhodes Ranch", desc: "A recognizable master-planned golf community within the area." },
      { name: "Spring Valley community parks", desc: "The neighborhood parks and green spaces serving local residents." },
    ],
    faqH2: "Spring Valley <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Is HALE located in Spring Valley?", a: "No. HALE has one studio, in Summerlin at 9691 Trailwood Dr, Ste 109, and welcomes Spring Valley clients there by appointment." },
      { q: "What is the difference between a med spa and a day spa?", a: "A day spa focuses on relaxation, while HALE focuses on personalized, corrective cosmetic skincare with an assessment and a plan. For medical care, see a qualified provider." },
      { q: "What services do you offer?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, body contouring, and gentle care for sensitive skin." },
      { q: "How often should I come in?", a: "It depends on your skin and goals. Your esthetician can suggest a comfortable rhythm during your consultation." },
      { q: "How do I book and pay?", a: "Book online; a $20 deposit secures your appointment and is applied toward your service, with payment plans via Cherry, Klarna, or Afterpay." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d51548.72488604045!2d-115.33401141722764!3d36.14719696504853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c8c7226ec7e811%3A0x872f0a37e2293533!2sSpring%20Valley%2C%20Nevada%2C%20USA!3m2!1d36.1080258!2d-115.2450006!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796113067210!5m2!1sen!2s",
  },

  "summerlin-south": {
    name: "Summerlin South",
    title: "Medical Spa in Summerlin South - HALE Aesthetics",
    description: "Minutes from Summerlin South, HALE Advanced Aesthetics offers personalized facials, corrective skincare, and aesthetic treatments at its Trailwood studio.",
    heroDesc: "HALE Advanced Aesthetics is a medical spa in Summerlin South's part of the community, offering personalized facials, corrective skincare, and aesthetic treatments by appointment.",
    intro: { tag: "Serving Summerlin South", h2: "Corrective skincare for southern Summerlin", desc: "Summerlin South covers the community's southern villages, close to Red Rock and the valley's edge. Our studio is nearby, so personalized skincare fits easily into local life." },
    why: {
      h2: "Southern Summerlin's <em>corrective studio</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón.",
      cards: [
        { label: "Close to home", text: "For Summerlin South residents, our Trailwood Drive studio is an easy, familiar destination." },
        { label: "Personalized care", text: "Every visit starts with a skin analysis so your treatment is built for your skin." },
        { label: "Results that last", text: "You leave with homecare guidance to keep your skin on track between visits." },
      ],
    },
    seo1: {
      eyebrow: "Choosing Well", h2: "What makes a med spa visit genuinely corrective",
      sub: "Being close by is a bonus — choosing a studio that works toward results is what matters.",
      a: { h3: "A quick facial", items: ["Surface-level and short-lived", "No assessment of your skin", "No plan beyond the visit"] },
      b: { h3: "A corrective HALE approach", items: ["A skin analysis and a plan", "Treatments chosen for your skin", "Homecare and follow-up"] },
    },
    seo2: {
      eyebrow: "Match to Your Skin", h2: "Choosing services around your skin goals",
      sub: "A simple way to think about where to begin.",
      cards: [
        { label: "Glow & maintenance", text: "Personalized facials keep skin hydrated, smooth, and healthy-looking." },
        { label: "Correction", text: "Acne treatment, peels, and microneedling target breakouts, scars, and texture." },
        { label: "Body & targeted", text: "Back treatment and body contouring complete the menu for full-body care." },
      ],
    },
    seo3: {
      eyebrow: "Local Lifestyle", h2: "Skincare that keeps pace with <em>southern Summerlin</em>",
      paras: [
        "Summerlin South blends neighborhoods, trails, and easy access toward Red Rock, so many residents balance outdoor time with everyday routines.",
        "A professional treatment handles the deeper work, and a short homecare routine keeps your skin protected between visits. Your esthetician can tailor both to your lifestyle.",
      ],
    },
    seo4: {
      eyebrow: "Between Visits", h2: "Simple habits to protect your results",
      intro: "A few consistent habits do most of the work between appointments:",
      items: ["Cleanse morning and night", "Hydrate daily", "Wear sun protection, especially outdoors", "Stay consistent"],
      outro: "Your esthetician can recommend a focused routine suited to your skin and the southern Summerlin lifestyle.",
    },
    processH2: "What a visit from Summerlin South looks like",
    areasH2: "Serving <em>Summerlin South</em> & the wider community",
    areasSub: "Every treatment is performed at our Summerlin studio. Clients visit from Summerlin South and villages throughout the community.",
    poiH2: "Summerlin South landmarks & directions to our studio",
    poiIntro: "Summerlin South sits close to parks and the mountains. Our clinic is in Summerlin at 9691 Trailwood Dr, Ste 109 — the map below shows your route.",
    pois: [
      { name: "Red Rock Casino Resort + Spa", desc: "A well-known resort and dining destination near southern Summerlin." },
      { name: "Exploration Peak Park", desc: "A scenic park with a summit trail on the community's southern edge." },
      { name: "The Paseos", desc: "A recognizable Summerlin South village with parks and trails." },
      { name: "Mountain's Edge", desc: "A large master-planned community neighboring the southern valley." },
    ],
    faqH2: "Summerlin South <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Are you near Summerlin South?", a: "Yes — our studio is nearby in Summerlin at 9691 Trailwood Dr, Ste 109. We welcome Summerlin South clients by appointment." },
      { q: "What services do you offer?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, body contouring, and gentle care for KP- and rosacea-prone skin." },
      { q: "Do you offer consultations?", a: "Yes. Every visit begins with a skin analysis so your treatment is matched to your skin and goals." },
      { q: "Do you have a first-time offer?", a: "Yes. First-time clients can start with the $89 HALE Introductory Facial while we evaluate your skin." },
      { q: "How do I book and pay?", a: "Book online; a $20 deposit secures your appointment and is applied toward your service, with payment plans via Cherry, Klarna, or Afterpay." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d51541.29148830142!2d-115.36310861709497!3d36.1585060641562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c8beaa018a934b%3A0xca8a34b0b809b6f5!2sSummerlin%20South%2C%20Nevada%2C%20USA!3m2!1d36.1349048!2d-115.3280016!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796113082076!5m2!1sen!2s",
  },

  "the-lakes": {
    name: "The Lakes",
    title: "Medical Spa in The Lakes - HALE Advanced Aesthetics",
    description: "Minutes from The Lakes, HALE Advanced Aesthetics offers personalized facials, corrective skincare, and aesthetic treatments at its Summerlin studio.",
    heroDesc: "HALE Advanced Aesthetics is a medical spa in The Lakes' lakeside community, offering personalized facials, corrective skincare, and aesthetic treatments by appointment from Summerlin.",
    intro: { tag: "Serving The Lakes", h2: "Corrective skincare near the water", desc: "The Lakes is a calm, lakeside residential community in the west valley. For personalized, results-driven skincare, our nearby Summerlin studio is an easy addition to your routine." },
    why: {
      h2: "A calm studio for a <em>calm community</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón.",
      cards: [
        { label: "Close and convenient", text: "For residents of The Lakes, our Trailwood Drive studio is a short, familiar destination." },
        { label: "Personalized care", text: "Every visit starts with a skin analysis so your treatment is chosen for your skin." },
        { label: "Unhurried experience", text: "Appointments are focused and relaxed — results-driven without feeling rushed." },
      ],
    },
    seo1: {
      eyebrow: "Choosing Well", h2: "What a corrective studio offers beyond relaxation",
      sub: "A quiet, lakeside setting is lovely — your skincare can be both calming and genuinely effective.",
      a: { h3: "A relaxing facial only", items: ["Soothing but surface-level", "No plan for your concerns", "Easy to repeat without change"] },
      b: { h3: "A corrective HALE visit", items: ["Relaxing and results-focused", "A skin analysis and a plan", "Homecare to protect your results"] },
    },
    seo2: {
      eyebrow: "Find Your Fit", h2: "Choosing a treatment for your skin concerns",
      sub: "A quick guide to where common goals usually begin.",
      cards: [
        { label: "Hydration & glow", text: "Personalized facials refresh dry, dull, or tired-looking skin." },
        { label: "Clarity", text: "Acne treatment and peels address breakouts, congestion, and tone." },
        { label: "Texture", text: "Microneedling and microchanneling work on scars, pores, and fine lines." },
      ],
    },
    seo3: {
      eyebrow: "Convenience", h2: "The ease of a studio <em>close to home</em>",
      paras: [
        "With The Lakes only a short distance from our Summerlin studio, keeping a steady skincare routine is simple — no major detour required.",
        "That convenience makes consistency easier, and consistency is what skincare rewards. Your esthetician can plan a rhythm knowing you can comfortably follow through.",
      ],
    },
    seo4: {
      eyebrow: "Everyday Routine", h2: "Keeping your skin steady between visits",
      intro: "A short, consistent routine protects the results of a professional visit:",
      items: ["Cleanse morning and night", "Hydrate to support your barrier", "Wear daily sun protection", "Stay consistent"],
      outro: "Your esthetician can keep your routine simple and focused on what actually helps your skin.",
    },
    processH2: "What a visit from The Lakes looks like",
    areasH2: "Serving <em>The Lakes</em> & the west valley",
    areasSub: "Every treatment is performed at our Summerlin studio. Clients visit from The Lakes and nearby west-valley neighborhoods.",
    poiH2: "The Lakes landmarks & directions to our studio",
    poiIntro: "The Lakes is known for its water features and calm streets. Our clinic is in Summerlin at 9691 Trailwood Dr, Ste 109 — the map below shows your route.",
    pois: [
      { name: "Lake Sahara", desc: "The community's namesake man-made lake, ringed by homes and paths." },
      { name: "The Lakes community", desc: "The quiet, water-oriented residential neighborhood itself." },
      { name: "Desert Shores lakes", desc: "A neighboring community known for its connected lakes and beaches." },
      { name: "Rampart Commons", desc: "A nearby shopping and dining center serving the west valley." },
    ],
    faqH2: "The Lakes <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Is HALE located in The Lakes?", a: "No. HALE has one studio, nearby in Summerlin at 9691 Trailwood Dr, Ste 109, and welcomes clients from The Lakes by appointment." },
      { q: "What services do you offer?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, body contouring, and gentle care for sensitive skin." },
      { q: "Can my appointment feel relaxing as well as effective?", a: "Yes. Visits are focused and results-driven, but kept calm and comfortable from consultation to finish." },
      { q: "Do you offer consultations?", a: "Yes. Every visit begins with a skin analysis so your treatment is matched to your skin and goals." },
      { q: "How do I book and pay?", a: "Book online; a $20 deposit secures your appointment and is applied toward your service, with payment plans via Cherry, Klarna, or Afterpay." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d51537.73534645711!2d-115.32913046703149!3d36.16391526372981!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c8c14288ded58b%3A0xff8a584d42ba7979!2sThe%20Lakes%2C%20Las%20Vegas%2C%20NV%2089117%2C%20USA!3m2!1d36.1370097!2d-115.2890343!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796113102626!5m2!1sen!2s",
  },

  "the-ridges": {
    name: "The Ridges",
    title: "Medical Spa in The Ridges - HALE Advanced Aesthetics",
    description: "Minutes from The Ridges, HALE Advanced Aesthetics offers personalized facials, corrective skincare, and aesthetic treatments at its Summerlin studio.",
    heroDesc: "HALE Advanced Aesthetics is a medical spa in The Ridges' hillside community, offering personalized facials, corrective skincare, and refined aesthetic treatments by appointment from Summerlin.",
    intro: { tag: "Serving The Ridges", h2: "Refined skincare for The Ridges", desc: "The Ridges is one of Summerlin's most distinctive communities, set against the mountains. For elevated, personalized skincare, our nearby studio offers a tailored, results-driven experience." },
    why: {
      h2: "A fitting match for <em>The Ridges</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón.",
      cards: [
        { label: "A tailored experience", text: "Every visit is personalized from a skin analysis — considered, unhurried, and built around you." },
        { label: "Advanced expertise", text: "Care is provided by an advanced esthetician and certified Face Reality Acne Specialist." },
        { label: "Close to home", text: "For residents of The Ridges, our Trailwood Drive studio is just a short trip away." },
      ],
    },
    seo1: {
      eyebrow: "Choosing Well", h2: "What to expect from a premium med spa experience",
      sub: "A refined experience is about more than ambiance — it is about personalized, effective care.",
      a: { h3: "A generic luxury facial", items: ["Polished but one-size-fits-all", "No real skin assessment", "No ongoing plan"] },
      b: { h3: "A tailored HALE visit", items: ["A detailed skin analysis", "Treatments chosen for your skin", "A considered, long-term plan"] },
    },
    seo2: {
      eyebrow: "Find Your Fit", h2: "Selecting treatments for your individual goals",
      sub: "Your goals guide the starting point — a consultation confirms the right path.",
      cards: [
        { label: "Radiance & maintenance", text: "Signature and age-defying facials keep skin luminous, smooth, and healthy-looking." },
        { label: "Advanced correction", text: "Microneedling, microchanneling, and peels refine texture, tone, and firmness." },
        { label: "Targeted care", text: "Back treatment and body contouring extend the experience beyond the face." },
      ],
    },
    seo3: {
      eyebrow: "Considered Care", h2: "Why a personalized plan <em>suits The Ridges</em>",
      paras: [
        "Residents of The Ridges tend to value quality and detail, and skincare is no different — the best results come from a plan built specifically around your skin.",
        "Rather than a fixed menu, your esthetician designs an approach to your concerns and goals, and refines it over time as your skin responds.",
      ],
    },
    seo4: {
      eyebrow: "Over Time", h2: "Planning skincare as a long-term investment",
      intro: "Lasting skin health is built gradually. A thoughtful plan usually considers:",
      items: ["Your primary concerns and goals", "A realistic treatment rhythm", "A refined homecare routine", "How your skin changes over time"],
      outro: "Your esthetician can map out a considered, long-term plan and adjust it as your skin evolves.",
    },
    processH2: "What a visit from The Ridges looks like",
    areasH2: "Serving <em>The Ridges</em> & western Summerlin",
    areasSub: "Every treatment is performed at our Summerlin studio. Clients visit from The Ridges and neighboring Summerlin villages.",
    poiH2: "The Ridges landmarks & directions to our studio",
    poiIntro: "The Ridges is known for its views and golf. Our clinic is in Summerlin at 9691 Trailwood Dr, Ste 109 — the map below shows your route.",
    pois: [
      { name: "Bear's Best Las Vegas", desc: "The well-known golf course woven through The Ridges, with mountain views." },
      { name: "The Ridges community", desc: "The distinctive hillside neighborhood on Summerlin's western edge." },
      { name: "Downtown Summerlin", desc: "The nearby shopping, dining, and entertainment district." },
      { name: "Red Rock Canyon views", desc: "The dramatic scenery that defines this western corner of Summerlin." },
    ],
    faqH2: "The Ridges <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Is HALE located in The Ridges?", a: "No. HALE has one studio, nearby in Summerlin at 9691 Trailwood Dr, Ste 109, and welcomes clients from The Ridges by appointment." },
      { q: "How personalized is the experience?", a: "Every visit begins with a skin analysis, and your treatment and plan are built specifically around your skin and goals." },
      { q: "What services do you offer?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, body contouring, and gentle care for sensitive skin." },
      { q: "Can you build a long-term plan?", a: "Yes. Your esthetician can design a considered, ongoing plan and refine it as your skin responds over time." },
      { q: "How do I book and pay?", a: "Book online; a $20 deposit secures your appointment and is applied toward your service, with payment plans via Cherry, Klarna, or Afterpay." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d51544.71761715118!2d-115.36310861715612!3d36.15329396456731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c8bed1383baf21%3A0xfcc59eb58e9c1299!2sFairway%20Hills%20in%20The%20Ridges%2C%2011280%20Granite%20Ridge%20Dr%2C%20Las%20Vegas%2C%20NV%2089135%2C%20United%20States!3m2!1d36.1137313!2d-115.33751129999999!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796113117251!5m2!1sen!2s",
  },

  "the-trails": {
    name: "The Trails",
    title: "Medical Spa in The Trails - HALE Advanced Aesthetics",
    description: "Right beside The Trails on Trailwood Drive, HALE Advanced Aesthetics offers personalized facials, corrective skincare, and advanced aesthetic treatments.",
    heroDesc: "HALE Advanced Aesthetics is a medical spa in The Trails — our Summerlin studio sits on Trailwood Drive, offering personalized facials, corrective skincare, and aesthetic treatments.",
    intro: { tag: "Right here in The Trails", h2: "Your neighborhood studio on Trailwood Drive", desc: "The Trails is our home. Our studio sits right in the neighborhood on Trailwood Drive, so for residents here, results-driven skincare is genuinely around the corner." },
    why: {
      h2: "Skincare in the <em>heart of The Trails</em>",
      subtitle: "HALE Advanced Aesthetics is a luxury corrective skincare studio in Summerlin, led by founder and advanced esthetician Alexandra Rincón — right here on Trailwood Drive.",
      cards: [
        { label: "In the neighborhood", text: "Our studio is part of the everyday map in The Trails, not a trip across town." },
        { label: "Personalized care", text: "Every visit starts with a skin analysis so your treatment is built for your skin." },
        { label: "Easy consistency", text: "Being right here makes a steady, effective routine simple to keep up." },
      ],
    },
    seo1: {
      eyebrow: "Choosing Well", h2: "The advantage of a med spa in your neighborhood",
      sub: "When your studio is in the neighborhood, consistency — the thing skincare rewards most — becomes effortless.",
      a: { h3: "A studio across town", items: ["Harder to visit regularly", "Easy to postpone", "Consistency suffers"] },
      b: { h3: "HALE, right in The Trails", items: ["Simple to visit often", "Easy to keep a plan", "Consistency comes naturally"] },
    },
    seo2: {
      eyebrow: "Find Your Fit", h2: "Choosing a treatment for your skin goals",
      sub: "A quick way to think about where to start.",
      cards: [
        { label: "Glow & maintenance", text: "Personalized facials keep skin hydrated, smooth, and healthy-looking." },
        { label: "Correction", text: "Acne treatment, peels, and microneedling target breakouts, scars, and texture." },
        { label: "Body & targeted", text: "Back treatment and body contouring round out full-body care." },
      ],
    },
    seo3: {
      eyebrow: "Our Neighborhood", h2: "Why being on Trailwood Drive <em>matters</em>",
      paras: [
        "Our studio address — 9691 Trailwood Drive — puts us right inside The Trails, part of the same everyday routes residents already travel.",
        "That proximity makes consistency easy: a quick, regular visit is realistic, so your esthetician can plan a rhythm that genuinely fits your week.",
      ],
    },
    seo4: {
      eyebrow: "Between Visits", h2: "Keeping a simple routine between appointments",
      intro: "Even with the studio nearby, your daily routine does most of the work. Keep it uncomplicated:",
      items: ["Cleanse morning and night", "Hydrate daily", "Wear sun protection", "Stay consistent"],
      outro: "Your esthetician can recommend a short, focused routine, and with the studio close by, follow-up is always easy.",
    },
    processH2: "What a visit from The Trails looks like",
    areasH2: "Serving <em>The Trails</em> & all of Summerlin",
    areasSub: "Our studio is right here in The Trails on Trailwood Drive, welcoming neighbors and clients from across Summerlin and the west valley.",
    poiH2: "The Trails landmarks & directions to our studio",
    poiIntro: "The Trails is built around its parks and paths. Our clinic is right here in Summerlin at 9691 Trailwood Dr, Ste 109 — the map below shows your route.",
    pois: [
      { name: "The Trails Park", desc: "The neighborhood's central park with open green space and walking paths." },
      { name: "Willows Park", desc: "A nearby Summerlin park serving The Trails and surrounding streets." },
      { name: "Trailwood Drive", desc: "The street our studio calls home, right in the heart of The Trails." },
      { name: "Summerlin Parkway access", desc: "The main corridor connecting The Trails to the wider valley." },
    ],
    faqH2: "The Trails <em>Medical Spa FAQs</em>",
    faqs: [
      { q: "Is HALE actually in The Trails?", a: "Yes. Our studio is at 9691 Trailwood Dr, Ste 109, right in The Trails neighborhood of Summerlin. We welcome neighbors and clients from across the valley." },
      { q: "What services do you offer?", a: "Facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, a men's facial, back treatment, body contouring, and gentle care for KP- and rosacea-prone skin." },
      { q: "Does being local make a difference?", a: "It makes consistency easy. With the studio nearby, regular visits and follow-ups are simple, which helps your results build over time." },
      { q: "Do you offer consultations?", a: "Yes. Every visit begins with a skin analysis so your treatment is matched to your skin and goals." },
      { q: "How do I book and pay?", a: "Book online; a $20 deposit secures your appointment and is applied toward your service, with payment plans via Cherry, Klarna, or Afterpay." },
    ],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d103128.16373830968!2d-115.3311755472425!3d36.12382331633048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x80c8c7d0f5a487cf%3A0xaabd0e00211a95c5!2sNevada%20Trails%20Park%2C%207075%20W%20Mardon%20Ave%2C%20Las%20Vegas%2C%20NV%2089113%2C%20United%20States!3m2!1d36.052891599999995!2d-115.2465206!4m5!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20Advanced%20Aesthetics%20-%20Med%20Spa%20%26%20Skin%20Care%20Clinic%2C%209691%20Trailwood%20Dr%20Ste%20109%2C%20Las%20Vegas%2C%20NV%2089134%2C%20United%20States!3m2!1d36.190835!2d-115.3074183!5e0!3m2!1sen!2s!4v1796113155582!5m2!1sen!2s",
  },
};
