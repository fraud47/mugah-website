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
];

export const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
