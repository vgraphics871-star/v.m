// Add a project = add one object here and drop its image in /public/portfolio.
export const categories = ["Brand Identity","Graphic Design","Printing","Signage","Corporate Branding","Event Branding","Awards and Framing"] as const;
export type Project = { slug: string; title: string; category: (typeof categories)[number]; service: string; image: string; summary: string; placeholder?: boolean };
export const projects: Project[] = [
  { slug: "damola-fashion-brand", title: "Damola Fashion Brand", category: "Signage", service: "Acrylic signage", image: "/portfolio/damola-fashion-brand.jpg", summary: "Custom-cut black acrylic sign with gold mirror lettering." },
  { slug: "stitches-by-becky", title: "Stitches by Becky", category: "Signage", service: "Acrylic signage", image: "/portfolio/stitches-by-becky.jpg", summary: "Illuminated indoor acrylic sign with a backlit ring and mirror-finish logo and lettering." },
  { slug: "mummy-k-foodhub", title: "Mummy K Foodhub", category: "Signage", service: "Outdoor signage", image: "/portfolio/mummy-k-foodhub.jpg", summary: "Outdoor signboard with illuminated 3D lettering and printed panel." },
  { slug: "coxwell-hospital", title: "Coxwell Hospital", category: "Signage", service: "Outdoor signage", image: "/portfolio/coxwell-hospital.jpg", summary: "Roadside outdoor sign with raised letters on a composite panel, shown during installation." },
];
