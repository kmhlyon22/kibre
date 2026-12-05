import alulaImage from "@/assets/ventures/alula-gms.webp.asset.json";

export type Venture = {
  name: string;
  tagline: string;
  role: string;
  highlight: string;
  features: string[];
  url: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
};

export const ventures: Venture[] = [
  {
    name: "ALULA Gym Management System",
    tagline: "A United Tech Ethiopia Venture",
    role: "Developed, deployed, and supported by United Tech Ethiopia as our specialized vertical solution for gym operations and fitness ERP.",
    highlight:
      "Powers 3 active branches at MTM Muaythai Gym in Addis Ababa with biometric check-in, POS, inventory, and automated membership management.",
    features: ["Biometric check-in", "POS", "Inventory", "Automated membership management"],
    url: "https://alulagms.com",
    linkLabel: "Visit ALULA Gym Management System",
    image: alulaImage.url,
    imageAlt: "ALULA Gym Management System homepage with its front-desk fingerprint check-in workspace",
  },
];
