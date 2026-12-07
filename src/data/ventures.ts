import { assetUrl } from "@/lib/asset-url";
import alulaImage from "@/assets/ventures/alula-gms.webp.asset.json";
import type { ServiceSlug } from "@/data/service-details";

/** Sentence with a followable link in the middle: [before, link text, after]. */
export type VentureAnchor = readonly [string, string, string];

export type Venture = {
  slug: string;
  path: string;
  name: string;
  shortName: string;
  tagline: string;
  role: string;
  highlight: string;
  intro: string;
  features: { title: string; text: string }[];
  caseStudy: { heading: string; paragraphs: string[] };
  /** Client projects that run on this product. */
  projectIds: number[];
  /** Service page that spotlights this product. */
  serviceSlug: ServiceSlug;
  spotlight: { heading: string; text: string };
  anchors: { page: VentureAnchor; service: VentureAnchor };
  url: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
};

export const ventures: Venture[] = [
  {
    slug: "alula-gym-management-system",
    path: "/ventures/alula-gym-management-system",
    name: "ALULA Gym Management System",
    shortName: "ALULA",
    tagline: "A United Tech Ethiopia Venture",
    role: "Developed, deployed, and supported by United Tech Ethiopia as our specialized vertical solution for gym operations and fitness ERP.",
    highlight:
      "Powers 3 active branches at MTM Muaythai Gym in Addis Ababa with biometric check-in, POS, inventory, and automated membership management.",
    intro:
      "ALULA is the gym management system built and run by United Tech Ethiopia. It brings front-desk check-in, sales, stock and memberships into one system for gyms and fitness centers in Addis Ababa and across Ethiopia.",
    features: [
      { title: "Biometric check-in", text: "Members are identified at the front desk through biometric check-in instead of paper sign-in sheets." },
      { title: "POS", text: "Front-desk sales are recorded through a point of sale that is part of the same system." },
      { title: "Inventory", text: "Stock is tracked alongside sales, so each branch can see what it has on hand." },
      { title: "Automated membership management", text: "Memberships are managed by the system rather than tracked by hand." },
    ],
    caseStudy: {
      heading: "ALULA at MTM Muaythai Gym: 3 branches in Addis Ababa",
      paragraphs: [
        "MTM Muaythai Gym runs 3 active branches in Addis Ababa on ALULA. Each branch uses the same system for biometric check-in, POS, inventory and automated membership management.",
        "United Tech Ethiopia developed the system, deployed it at the branches and continues to support it, so the gym works with one team for the software and the service behind it.",
      ],
    },
    projectIds: [3],
    serviceSlug: "erp-development-ethiopia",
    spotlight: {
      heading: "ALULA Gym Management System",
      text: "Not every ERP has to start from a blank page. ALULA is our own product for gym operations, already running 3 active branches at MTM Muaythai Gym in Addis Ababa.",
    },
    anchors: {
      page: ["Running a gym or fitness center? Take a closer look at ", "our dedicated gym management system for Ethiopian fitness centers", "."],
      service: ["If you run a gym, explore ", "our gym management software for fitness centers in Addis Ababa", " before commissioning a custom build."],
    },
    url: "https://alulagms.com",
    linkLabel: "Visit ALULA Gym Management System",
    image: assetUrl(alulaImage),
    imageAlt: "ALULA Gym Management System homepage with its front-desk fingerprint check-in workspace",
  },
];

export const getVentureBySlug = (slug: string) => ventures.find(venture => venture.slug === slug);
export const getVentureByPath = (path: string) => ventures.find(venture => venture.path === path);
export const getVentureForProject = (projectId: number) => ventures.find(venture => venture.projectIds.includes(projectId));
export const getVenturesForService = (slug: string) => ventures.filter(venture => venture.serviceSlug === slug);
