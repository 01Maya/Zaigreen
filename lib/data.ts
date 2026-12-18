import type { IconName } from "@/components/ui/icons";

/* ------------------------------------------------------------------ */
/* Images (public/img/*.jpg)                                           */
/* ------------------------------------------------------------------ */

export const alts = {
  mower: "Gardener mowing a lawn beside pink hydrangeas",
  greenhouse: "Gardener tending plants inside a greenhouse",
  planting: "Gloved hands planting a seedling",
  water: "Watering can sprinkling a vegetable bed",
  tools: "Trowel and fork resting in garden soil",
  veg: "Basket of freshly picked vegetables",
  glass: "Glasshouse filled with flowering plants",
  hanging: "Hanging plant beside a white wall",
  pergola: "Timber pergola over a garden seating area",
  hydra: "Pink hydrangea blooms",
  herbs: "Raised herb bed with a chalkboard label",
  house: "White country house with a flower garden",
  aerial: "Aerial view of a landscaped garden",
  p1: "Gardener with arms crossed in a greenhouse",
  p2: "Smiling gardener in a cap and apron",
  p3: "Gardener holding a pot of lavender",
  p4: "Gardener crouching among plants",
  p5: "Gardener holding a clipboard",
  p6: "Smiling gardener in a denim shirt",
  p7: "Gardener leaning on a shovel",
  p8: "Gardener holding a potted plant",
} as const;

export type ImgName = keyof typeof alts;

export const imgSrc = (name: ImgName) => `/img/${name}.jpg`;

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const nav = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "team", label: "Team" },
  { id: "reviews", label: "Reviews" },
  { id: "blog", label: "Blog" },
] as const;

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const heroSteps: { icon: IconName; label: string }[] = [
  { icon: "chat", label: "Discovery & Consultation" },
  { icon: "leaf", label: "Native Plant Integration" },
  { icon: "drop", label: "Water-Efficient Irrigation" },
  { icon: "sprout", label: "Ongoing Maintenance" },
];

export const logos: { name: string; icon: IconName }[] = [
  { name: "Camera", icon: "cam" },
  { name: "Marketly", icon: "bars" },
  { name: "Codelify", icon: "code" },
  { name: "Natural", icon: "leaf" },
  { name: "Dexterly", icon: "sprout" },
  { name: "Architect", icon: "bld" },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export const services = [
  {
    title: "Landscape Design",
    text: "Starting a garden can feel overwhelming, but with the right approach, anyone can grow.",
  },
  {
    title: "Garden Maintenance",
    text: "We believe that gardening is more than just planting seeds, it's about nurturing life.",
  },
  {
    title: "Seasonal Services",
    text: "Incorporate a mix of flowers that bloom at different times to ensure food availability year-round.",
  },
  {
    title: "Hardscape Design",
    text: "Raised bed gardening offers numerous advantages, from improved soil health to easier weed control.",
  },
];

/* ------------------------------------------------------------------ */
/* Story stats                                                         */
/* ------------------------------------------------------------------ */

export const stats = [
  { to: 440, suffix: "+", pad: 0, label: "Completed Projects" },
  { to: 2, suffix: "M+", pad: 2, label: "Happy Customers" },
  { to: 2015, suffix: "", pad: 0, label: "Years of Experience" },
];

/* ------------------------------------------------------------------ */
/* Portfolio                                                           */
/* ------------------------------------------------------------------ */

export const projects: {
  no: string;
  title: string;
  img: ImgName;
  location: string;
  duration: string;
  area: string;
  text: string;
}[] = [
  {
    no: "01",
    title: "Terrace Transform: Vertical Gardening at Its Best",
    img: "hanging",
    location: "Chicago, IL",
    duration: "8 Months",
    area: "120,00m²",
    text: "A vertical planting scheme that turns a bare terrace into a layered, low-maintenance garden.",
  },
  {
    no: "02",
    title: "The Secret Garden: Crafting a Serene Hideaway",
    img: "pergola",
    location: "Malibu Beach, CA",
    duration: "7 Months",
    area: "110,00m²",
    text: "A shaded retreat with climbing roses, a timber pergola and gravel paths for quiet afternoons.",
  },
  {
    no: "03",
    title: "Blooming Balconies: Urban Retreats",
    img: "hydra",
    location: "Los Angeles, CA",
    duration: "5 Months",
    area: "80,00m²",
    text: "Compact planting for balconies and small courtyards, built around seasonal colour.",
  },
  {
    no: "04",
    title: "Stepped Serenity: Terraced Perennials",
    img: "herbs",
    location: "Austin, TX",
    duration: "9 Months",
    area: "140,00m²",
    text: "Terraced beds and stone steps that make a steep slope easy to walk, plant and maintain.",
  },
];

/* ------------------------------------------------------------------ */
/* Team (3 x 3 grid: the title block sits in the centre cell)          */
/* ------------------------------------------------------------------ */

export type TeamMember = {
  img: ImgName;
  /** CSS object-position */
  pos: string;
  /** Name tag shown over the photo (optional) */
  tag?: { name: string; role: string };
};

export const team: TeamMember[] = [
  { img: "p1", pos: "50% 6%", tag: { name: "Leslie Alexander", role: "Plant Specialist" } },
  { img: "p2", pos: "50% 4%" },
  { img: "p3", pos: "50% 4%" },
  { img: "p4", pos: "50% 10%" },
  // — title block renders here —
  { img: "p5", pos: "50% 6%" },
  { img: "p6", pos: "50% 3%" },
  { img: "p7", pos: "50% 2%" },
  { img: "p8", pos: "50% 6%" },
];

/** Index in `team` before which the title block is inserted. */
export const teamTitleIndex = 4;

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export const reviews: { name: string; role: string; img: ImgName; quote: string }[] = [
  {
    name: "Esther Howard",
    role: "Gardener",
    img: "p6",
    quote:
      "\"The team transformed my backyard into a vibrant garden oasis. I couldn't be happier with the results! The attention to detail and care they put into every plant is remarkable.\"",
  },
  {
    name: "Marcus Bell",
    role: "Homeowner",
    img: "p2",
    quote:
      "\"Collaboration and expertise are key to our success. They listened, planned, and delivered a garden we adore every single day.\"",
  },
  {
    name: "Jane Cooper",
    role: "Designer",
    img: "p3",
    quote:
      "\"From the first consultation to the final planting, everything felt effortless. The results are truly remarkable.\"",
  },
  {
    name: "Leo Park",
    role: "Architect",
    img: "p4",
    quote:
      "\"A rare team that blends design thinking with real horticultural knowledge. Highly recommended.\"",
  },
];

/* ------------------------------------------------------------------ */
/* Blog                                                                */
/* ------------------------------------------------------------------ */

export const post = {
  tag: "Plant Care",
  date: "Sep 02, 2025",
  title: "From Seed to Bloom: Mastering the Art of Flower Gardening",
  img: "house" as ImgName,
};

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "#top" },
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#projects" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Team", href: "#team" },
      { label: "Reviews", href: "#reviews" },
      { label: "Blog", href: "#blog" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  },
];

export const contacts: { icon: IconName; label: string; value: string }[] = [
  { icon: "mail", label: "Email", value: "info.zaigreen@gmail.com" },
  { icon: "pin", label: "Location", value: "174 Street Charleston, New York" },
  { icon: "phone", label: "Contact Now", value: "(+880) 89893 88750" },
];

export const socials: { icon: IconName; label: string }[] = [
  { icon: "fb", label: "Facebook" },
  { icon: "ig", label: "Instagram" },
  { icon: "li", label: "LinkedIn" },
  { icon: "book", label: "Medium" },
];
