export type HomeSectionId =
  | "home"
  | "services"
  | "projects"
  | "clients"
  | "values"
  | "leaders"
  | "faq"
  | "contact";

export type AppRouteId = HomeSectionId | "food-work";

export interface RouteConfig {
  id: AppRouteId;
  label: string;
  path: string;
  title: string;
  description: string;
}

export const SITE_ROUTES: Record<AppRouteId, RouteConfig> = {
  home: {
    id: "home",
    label: "Home",
    path: "/",
    title: "Alt DOT Creative | Creative & Video Agency in Dhaka",
    description:
      "Big-Brand Minds. Next-Gen Video & Creative Studio in Dhaka crafting commercial films, branding, web/GEO, and campaigns for local and global brands.",
  },
  services: {
    id: "services",
    label: "Services",
    path: "/services",
    title: "Services | Alt DOT Creative Dhaka",
    description:
      "Explore 6 core creative pillars: Content Creation, Video Production, Graphic Design, Branding, Web & GEO Development, and Social Media Marketing.",
  },
  projects: {
    id: "projects",
    label: "Projects",
    path: "/projects",
    title: "Projects & Showreel | Alt DOT Creative",
    description:
      "Watch commercial video showreels, specialist track records, and curated visual designs crafted by Alt DOT Creative in Dhaka.",
  },
  clients: {
    id: "clients",
    label: "Experience",
    path: "/experience",
    title: "Experience & Brand Pedigree | Alt DOT Creative",
    description:
      "Discover the major brands and national initiatives shaped by Alt DOT Creative's specialists across fintech, automotive, service-tech, and public campaigns.",
  },
  values: {
    id: "values",
    label: "About Us",
    path: "/about-us",
    title: "About Us | Alt DOT Creative Dhaka",
    description:
      "Learn about Alt DOT Creative's mission, core values, and human-first creative studio in Niketon, Gulshan-1, Dhaka.",
  },
  leaders: {
    id: "leaders",
    label: "Meet The Minds",
    path: "/meet-the-minds",
    title: "Meet The Minds | Alt DOT Creative Team",
    description:
      "Meet the directors, strategists, editors, analysts, and designers powering Alt DOT Creative in Dhaka, Bangladesh.",
  },
  faq: {
    id: "faq",
    label: "FAQ",
    path: "/faq",
    title: "FAQ | Alt DOT Creative Dhaka",
    description:
      "Direct, transparent answers on Alt DOT Creative's services, remote international workflow, pricing models, and 12-hour project kickoff.",
  },
  contact: {
    id: "contact",
    label: "Contact Us",
    path: "/contact-us",
    title: "Contact Us | Alt DOT Creative Dhaka",
    description:
      "Start a project or partnership with Alt DOT Creative in Niketon, Gulshan-1, Dhaka. Reach us via campaign brief, email, or WhatsApp.",
  },
  "food-work": {
    id: "food-work",
    label: "Design Showcase",
    path: "/design-showcase",
    title: "Design Showcase | Alt DOT Creative",
    description:
      "Browse 105 curated visual designs and studio gastronomy photography works crafted by Alt DOT Creative.",
  },
};

export const NAVBAR_ROUTE_IDS: HomeSectionId[] = [
  "home",
  "services",
  "projects",
  "clients",
  "values",
  "leaders",
  "faq",
  "contact",
];

const PATH_ALIASES: Record<string, AppRouteId> = {
  "": "home",
  "/": "home",
  "/home": "home",
  "/service": "services",
  "/services": "services",
  "/project": "projects",
  "/projects": "projects",
  "/experience": "clients",
  "/clients": "clients",
  "/about": "values",
  "/about-us": "values",
  "/values": "values",
  "/meet-the-minds": "leaders",
  "/leaders": "leaders",
  "/team": "leaders",
  "/faq": "faq",
  "/contact": "contact",
  "/contact-us": "contact",
  "/design-showcase": "food-work",
  "/designs": "food-work",
  "/food-work": "food-work",
  "/food-work-page": "food-work",
};

export function resolveRouteFromLocation(
  pathname: string,
  hash: string
): AppRouteId {
  const cleanPath = pathname.toLowerCase().replace(/\/+$/, "");
  if (cleanPath && cleanPath !== "/" && PATH_ALIASES[cleanPath]) {
    return PATH_ALIASES[cleanPath];
  }

  const cleanHash = hash.toLowerCase().replace(/^#\/?/, "").replace(/\/+$/, "");
  if (cleanHash && PATH_ALIASES[`/${cleanHash}`]) {
    return PATH_ALIASES[`/${cleanHash}`];
  }

  return "home";
}

export function getRoutePath(routeId: string): string {
  if (routeId in SITE_ROUTES) {
    return SITE_ROUTES[routeId as AppRouteId].path;
  }
  return "/";
}

export function buildRouteUrl(path: string, search = ""): string {
  return search ? `${path}${search}` : path;
}

export function isModifiedClick(e: {
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  button: number;
}): boolean {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}
