// ─────────────────────────────────────────────
//  VERDANA ORTHO — All static data
// ─────────────────────────────────────────────

export const BRAND = "ORTHOCARE";
export const TAGLINE = "Advanced Orthopedic Solutions";

export const NAV_LEFT  = ["Products", "Braces", "Footwear", "Recovery"];
export const NAV_RIGHT = ["Clinical Use", "Insurance", "Find a Clinic"];

export const MARQUEE_ITEMS = [
  "FDA Cleared Devices",
  "Free Shipping on Orders $75+",
  "Clinically Proven Results",
  "30-Day Returns",
  "Insurance Accepted",
  "Expert Fitting Guides",
  "Trusted by 50K+ Patients",
  "ISO 13485 Certified",
];

// ── Hero ──────────────────────────────────────
export const HERO = {
  eyebrow: "Trusted by 50,000+ Patients",
  headline: ["ADVANCED", "ORTHOPEDIC", "SUPPORT"],
  sub: "Clinically engineered braces, boots & supports designed to accelerate recovery and restore mobility.",
  img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=85&fit=crop&crop=center",
  videoThumb: "https://images.unsplash.com/photo-1530026405186-ed1f139313f3?w=300&q=80&fit=crop",
};

// ── Collections / Categories ──────────────────
export const COLLECTIONS = [
  {
    id: "braces",
    badge: "01 / Braces & Supports",
    num: "Bestseller",
    img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=900&q=85&fit=crop",
    title: ["KNEE &", "ANKLE", "BRACES FOR", "RECOVERY"],
    pill: "● Shop Braces",
  },
  {
    id: "boots",
    badge: "02 / Walking Boots",
    num: "New Arrivals",
    img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=900&q=85&fit=crop",
    title: ["ORTHO", "WALKING", "BOOTS &", "CAM BOOTS"],
    pill: "● Shop Boots",
  },
];

// ── Products ──────────────────────────────────
export const PRODUCTS = [
  {
    id: 1,
    category: "Knee",
    name: "OA Hinged Knee Brace",
    price: "USD 189.00",
    oldPrice: "USD 240.00",
    badge: "Bestseller",
    img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=85&fit=crop",
    delay: 0,
  },
  {
    id: 2,
    category: "Boot",
    name: "CAM Walker Boot Pro",
    price: "USD 149.00",
    oldPrice: null,
    badge: "New",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    delay: 1,
  },
  {
    id: 3,
    category: "Ankle",
    name: "Lace-Up Ankle Brace",
    price: "USD 64.00",
    oldPrice: "USD 85.00",
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=600&q=85&fit=crop",
    delay: 2,
  },
  {
    id: 4,
    category: "Back",
    name: "Lumbar Support Belt",
    price: "USD 79.00",
    oldPrice: null,
    badge: "Clinical",
    img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=85&fit=crop",
    delay: 3,
  },
  {
    id: 5,
    category: "Wrist",
    name: "Rigid Wrist Splint",
    price: "USD 48.00",
    oldPrice: "USD 60.00",
    badge: "Bestseller",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=85&fit=crop",
    delay: 4,
  },
  {
    id: 6,
    category: "Knee",
    name: "Patellar Stabilizer",
    price: "USD 95.00",
    oldPrice: null,
    badge: "New",
    img: "https://images.unsplash.com/photo-1567461183747-20ba0db2f3ee?w=600&q=85&fit=crop",
    delay: 5,
  },
  {
    id: 7,
    category: "Shoulder",
    name: "Rotator Cuff Support",
    price: "USD 112.00",
    oldPrice: "USD 140.00",
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1530026405186-ed1f139313f3?w=600&q=85&fit=crop",
    delay: 6,
  },
  {
    id: 8,
    category: "Foot",
    name: "Plantar Fasciitis Splint",
    price: "USD 58.00",
    oldPrice: null,
    badge: "Clinical",
    img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=85&fit=crop",
    delay: 7,
  },
];

// ── Showcase featured product ─────────────────
export const SHOWCASE = {
  brand: "ORTHOCARE PRO",
  seasonLabel: "2025 Clinical Series",
  headline: ["TOTAL KNEE", "UNLOADER", "BRACE"],
  img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&q=85&fit=crop",
  name: "TKU Carbon Fiber Brace",
  sub: "Hinged · Unloading · OA Grade",
  price: "$349.00",
  oldPrice: "$420.00",
  tags: ["FDA Cleared", "Carbon Frame", "Size S–XXL", "Free Fitting Guide"],
};

// ── Promo stats ───────────────────────────────
export const PROMO_STATS = [
  ["50K+",  "Patients Served"],
  ["98%",   "Recovery Rate"],
  ["40%",   "Max Savings"],
];

// ── Testimonials ──────────────────────────────
export const TESTIMONIALS = [
  {
    id: 1,
    text: "After my ACL surgery, the OrthoGrip Knee Brace was recommended by my physiotherapist. Six weeks in and I'm back on the field. The quality is truly clinic-grade.",
    name: "James R.",
    role: "Post-ACL Patient · Verified Buyer",
    av: "JR",
    avBg: "linear-gradient(135deg,#BAC8B1,#7B9669)",
    stars: 5,
  },
  {
    id: 2,
    text: "I've tried many lumbar supports over the years. This one is in a different league — the fit, the compression, the breathability. My back pain reduced within a week.",
    name: "Dr. Fatima K.",
    role: "Orthopedic Physiotherapist",
    av: "FK",
    avBg: "linear-gradient(135deg,#a8c0b4,#6C8480)",
    stars: 5,
  },
  {
    id: 3,
    text: "The CAM Walker Boot was a lifesaver after my stress fracture. Lightweight, adjustable, and the air pump system kept swelling under control perfectly.",
    name: "Sara M.",
    role: "Post-Fracture Recovery · Verified Buyer",
    av: "SM",
    avBg: "linear-gradient(135deg,#c4d4b0,#5a7a52)",
    stars: 5,
  },
];

// ── Footer ────────────────────────────────────
export const FOOTER_LINKS = {
  Products: ["Knee Braces", "Ankle Braces", "Walking Boots", "Back Supports", "Wrist Splints"],
  Company:  ["About Us", "Clinical Research", "Certifications", "Press", "Careers"],
  Support:  ["Help Center", "Fitting Guide", "Returns", "Insurance Claims", "Contact Us"],
};

export const SOCIALS = ["𝕏", "in", "ig", "yt"];

// ── Scroll row words ──────────────────────────
export const SCROLL_ROW_WORDS = [
  "RECOVER FASTER", "✦", "MOVE BETTER", "✦",
  "ORTHO CARE", "✦", "LIVE STRONGER", "✦",
  "RECOVER FASTER", "✦", "MOVE BETTER", "✦",
  "ORTHO CARE", "✦", "LIVE STRONGER", "✦",
];
