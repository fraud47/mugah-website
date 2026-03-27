export type Project = {
  title: string;
  category: string;
  image: string;
  description: string;
};

export const projects: Project[] = [
  {
    title: "Modern Open Kitchen",
    category: "Kitchen Design",
    image: "/kitchen.jpeg",
    description: "A sleek, open-plan kitchen with premium finishes and integrated appliances designed for modern family living.",
  },
  {
    title: "Kitchen Dining Space",
    category: "Kitchen & Dining",
    image: "/kitchen_table.jpeg",
    description: "A seamlessly connected kitchen and dining area that encourages gathering, conversation, and culinary creativity.",
  },
  {
    title: "Premium Sink Fitout",
    category: "Kitchen Fixtures",
    image: "/sink.jpeg",
    description: "Precision-installed sink and fixture package with bespoke cabinetry and brushed-gold hardware throughout.",
  },
  {
    title: "Fitted Wardrobe Suite",
    category: "Bedroom Storage",
    image: "/fitted_wadrobe.jpeg",
    description: "Floor-to-ceiling fitted wardrobes with custom drawer systems and integrated LED accent lighting.",
  },
  {
    title: "Statement Ceiling Design",
    category: "Interior Finishing",
    image: "/ceiling.jpeg",
    description: "A bespoke ceiling installation featuring layered cornicing, rose details, and ambient recessed lighting.",
  },
  {
    title: "Contemporary Living",
    category: "Home Design",
    image: "/home.jpeg",
    description: "A full home interior transformation blending clean lines with warm natural materials for timeless elegance.",
  },
  {
    title: "Complete Kitchen Overhaul",
    category: "Kitchen Design",
    image: "/complete_kitchen.jpeg",
    description: "A comprehensive kitchen redesign featuring modern appliances and expansive counter space.",
  },
  {
    title: "Custom Fitted Wardrobe",
    category: "Bedroom Storage",
    image: "/another_fitted_wadrobe.jpeg",
    description: "Tailor-made fitted wardrobes maximizing storage efficiency without compromising on style.",
  },
  {
    title: "Bespoke Cupboards",
    category: "Storage Solutions",
    image: "/cupboards.jpeg",
    description: "Custom-built cupboards offering seamless integration and elegant storage.",
  },
  {
    title: "Modern Sink Installation",
    category: "Bathroom & Fixtures",
    image: "/morden_sink.jpeg",
    description: "A contemporary sink paired with premium metallic fixtures for a sleek finish.",
  },
  {
    title: "Elegant White Kitchen",
    category: "Kitchen Design",
    image: "/white_kitchen.jpeg",
    description: "A timeless all-white kitchen design with marble countertops and sophisticated lighting.",
  },
  {
    title: "Modern Wardrobe",
    category: "Bedroom Storage",
    image: "/new_wadrobe_pic.jpeg",
    description: "A highly functional modern wardrobe system featuring sleek doors and organized interiors.",
  },
  {
    title: "Aluminium Window Installation",
    category: "Windows & Doors",
    image: "/window_aluminium.jpeg",
    description: "Durable and stylish aluminium windows maximizing natural light and energy efficiency.",
  },
];

export const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
