import en from "./content/en.js";
import es from "./content/es.js";
import fr from "./content/fr.js";
import ptBR from "./content/pt-BR.js";
import { medallionCopy } from "./content/medallion.js";
import { createMedallionDemo } from "./presentation/medallion.js";
import { selectLocale } from "./application/select-locale.js";
import { selectProject } from "./application/select-project.js";
import { readLocaleFromUrl, writeLocaleToUrl } from "./adapters/browser/locale-url.js";
import { updateSiteLinks } from "./adapters/browser/site-links.js";
import { renderPage } from "./presentation/render-page.js";

const contentByLocale = { en, "pt-BR": ptBR, es, fr };
const page = document.body.dataset.page || "home";
const projectId = document.body.dataset.projectId;
const medallion = page === "medallion" ? createMedallionDemo() : null;
let activeLocale = selectLocale(readLocaleFromUrl(window.location.search), contentByLocale);

function showLocale(locale) {
  activeLocale = selectLocale(locale, contentByLocale);
  const localized = contentByLocale[activeLocale];
  const demoCopy = medallionCopy[activeLocale];
  const content = { ...localized, medallion: demoCopy, pages: { ...localized.pages, medallion: demoCopy } };
  renderPage(content, activeLocale, page, selectProject(projectId, content));
  updateSiteLinks(activeLocale);
  medallion?.setLanguage(demoCopy, activeLocale);
}

document.querySelectorAll("[data-locale]").forEach((button) => {
  button.addEventListener("click", () => {
    const requestedLocale = button.dataset.locale;
    showLocale(requestedLocale);
    writeLocaleToUrl(activeLocale);
  });
});

showLocale(activeLocale);
