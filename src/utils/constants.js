export const COMPANY_INFO = {
  name: "NGOSIOK MARKETING",
  tagline: "Quality Noodles Since 1945",
  email: "sales@ngosiokmarketing.com",
  phone: "+63 (32) 2613233",
  phoneRange: "+63 (32) 2613233 to 2613235",
  fax: "+63 (32) 2613577",
  faxRange: "+63 (32) 2613577 to 2613578",
  mobile: "+63 917 322 3234",
  address: "325 B. Aranas Street, Cebu City 6000, Philippines",
  factory: "Cansojong, Talisay City, Cebu, Philippines",
  foundedYear: 1945,
  employees: 200,
};

export const SOCIAL_LINKS = {
  facebook:
    "https://www.facebook.com/p/Ngosiok-Marketing-Super-Q-Golden-Bihon-100063821509709/",
  instagram: "https://www.instagram.com/superq_bihon/",
  youtube: "https://www.youtube.com/c/SuperQBihon",
};

export const NAVIGATION_LINKS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Products", path: "/products" },
  { name: "Contact", path: "/contact" },
];

export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
};

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
};

// SEO Constants
export const SEO_CONFIG = {
  // Brand name shown in page titles and as the site name. "Super Q" is what
  // people search for and matches the domain; the company is Ngosiok Marketing.
  defaultTitle: "Super Q",
  // One-line description. Keep identical everywhere (schema, llms.txt, social
  // bios) so search and AI engines resolve one consistent entity.
  brandDescription:
    "Ngosiok Marketing makes Super Q Golden Bihon and Filipino noodles in Cebu, Philippines, since 1945.",
  titleTemplate: "%s | Ngosiok Marketing",
    siteUrl: "https://www.ngosiokmarketing.com",
  defaultDescription:
    "Ngosiok Marketing has made bihon, pancit canton and other Filipino noodles in Cebu since 1945. See our noodles, recipes and where to buy them.",
    defaultOgImage: "https://www.ngosiokmarketing.com/og-default.jpg",
  twitterHandle: "@ngosiokmarketing",
  fbAppId: "",
};
