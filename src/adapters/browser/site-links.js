import { projectPath } from "../../domain/projects.js";

const staticRoutes = new Map([
  ["home", ""],
  ["contact", ""],
  ["about", "about/"],
  ["experience", "experience/"],
  ["education", "education/"],
  ["projects", "projects/"],
  ["medallion", "demos/medallion-architecture/"],
]);

export function updateSiteLinks(locale, root = document.body.dataset.root || "./") {
  for (const link of document.querySelectorAll("[data-route]")) {
    const route = link.dataset.route;
    const path = staticRoutes.get(route) ?? projectPath(route);
    if (path === null) continue;
    const url = new URL(`${root}${path}`, document.baseURI);
    if (locale !== "en") url.searchParams.set("lang", locale);
    link.href = route === "contact" ? `${url.href}#${route}` : url.href;
  }

  for (const link of document.querySelectorAll("[data-resume-download]")) {
    link.href = new URL(`${root}assets/resumes/carlos-dutra-${locale}.pdf`, document.baseURI).href;
  }
}
