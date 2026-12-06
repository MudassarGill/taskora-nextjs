import mainBannerImage from "@/public/main image.jpg";
import tableOneImage from "@/public/table 1.jpg";
import tableTwoImage from "@/public/table 2.jpg";
import tableThreeImage from "@/public/table 3.avif";
import tableFiveImage from "@/public/table 5.avif";

export const bannerData = {
  image: mainBannerImage,
  alt: "Sofa Store main living room showroom banner",
  eyebrow: "Sofa Store Showroom",
  title: "Crafted Comfort for Modern Living",
  subtitle:
    "Pair handcrafted sofas with warm, architectural coffee and side tables designed to bring your living room together.",
};

export const tableProducts = [
  {
    slug: "oakwood-center-table",
    name: "Oakwood Center Table",
    category: "Coffee Tables",
    price: "$420",
    dimensions: '48" W x 26" D x 17" H',
    material: "Solid Kiln-Dried Oak",
    shortDescription:
      "Warm natural grain and clean lines built to anchor your main sofa seating.",
    description:
      "Designed to sit effortlessly in front of two-seater and sectional sofas, the Oakwood Center Table blends durable solid wood construction with a smooth matte protective finish.",
    image: tableOneImage,
    alt: "Oakwood Center Table displayed in a living room setting",
  },
  {
    slug: "modern-lounge-coffee-table",
    name: "Modern Lounge Coffee Table",
    category: "Coffee Tables",
    price: "$490",
    dimensions: '44" W x 28" D x 16" H',
    material: "Walnut Veneer & Steel Frame",
    shortDescription:
      "Low-profile tabletop crafted for relaxed gatherings, books, and evening coffee.",
    description:
      "A low-slung centerpiece created for contemporary sofa lounges. Its generous surface keeps trays, books, and accents within easy reach while keeping the room airy.",
    image: tableTwoImage,
    alt: "Modern Lounge Coffee Table with sofa pairing",
  },
  {
    slug: "studio-accent-side-table",
    name: "Studio Accent Side Table",
    category: "Side Tables",
    price: "$260",
    dimensions: '20" W x 20" D x 22" H',
    material: "Crafted Hardwood & Brass Accent",
    shortDescription:
      "Compact sofa-side table ideal for reading lamps, tea cups, and framed decor.",
    description:
      "Compact enough to tuck right beside an armchair or sofa armrest, the Studio Accent Side Table brings balanced proportion and everyday utility to smaller corners.",
    image: tableThreeImage,
    alt: "Studio Accent Side Table beside living room seating",
  },
  {
    slug: "artisan-console-table",
    name: "Artisan Console Table",
    category: "Console Tables",
    price: "$540",
    dimensions: '54" W x 16" D x 30" H',
    material: "Hand-Finished Timber",
    shortDescription:
      "Sleek behind-the-sofa or entryway table with timeless craftsmanship.",
    description:
      "Whether placed behind a floating living room sofa or along an entryway wall, the Artisan Console Table offers a refined surface with sturdy everyday durability.",
    image: tableFiveImage,
    alt: "Artisan Console Table with warm wood finish",
  },
];

export const sofaServices = [
  {
    title: "Custom Sofa Tailoring",
    description:
      "Choose your sofa dimensions, cushion firmness, leg finish, and stain-resistant fabric.",
    tag: "Bespoke",
  },
  {
    title: "Matching Table Sets",
    description:
      "Pair your sofa with made-to-match coffee tables, side tables, and console pieces.",
    tag: "Collection",
  },
  {
    title: "Sofa Reupholstery",
    description:
      "Refresh beloved frames with new velvet, linen, or bouclé upholstery and high-density foam.",
    tag: "Restoration",
  },
  {
    title: "Living Room Layout Help",
    description:
      "Bring your room measurements and our team will plan comfortable sofa and table spacing.",
    tag: "Design",
  },
  {
    title: "White-Glove Delivery",
    description:
      "In-home delivery, careful room placement, full assembly, and packaging removal.",
    tag: "Delivery",
  },
  {
    title: "Fabric & Wood Care",
    description:
      "Protective treatments and maintenance kits to keep sofas and wooden tables looking new.",
    tag: "Care",
  },
];
