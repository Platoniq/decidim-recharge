// Page tweaks that used to live in the organization's "header snippets" field.
// Decidim removes any JavaScript from that field since 0.30.9 and 0.31.5
// (GHSA security release), so they are part of the application now.

const path = () => window.location.pathname.replace(/\/$/, "");

// Meetings of the final event: shows the speakers instead of the venue
const FINAL_EVENT_VENUE = "Museo del Tessuto di Prato";
const FINAL_EVENT_SPEAKERS = [
  "",
  "Filippo Guarini (Museo del Tessuto di Prato)",
  "Trilce Navarrete (Erasmus University Rotterdam)",
  "Nine rapid-fire presentations",
  "",
  "Úna Hussey (The Hunt Museum), Nadia Nadesan (Platoniq), Gabrielle Aguilar van Gend, and Kelly Hazejager ",
  "",
  "Ragnar Siil (Creativity Lab)",
  "Luis Cesar Herrero Prieto (Universidad de Valladolid)",
  "Isabel Berigo, Johan Oomen, and Carlotta Scioldo",
  "",
  "Pier Luigi Sacco (University of Chieti-Pescara)",
  "Roundtable moderated by Carlotta Scioldo (Erasmus University Rotterdam)",
  "Filippo Guarini (Museo del Tessuto di Prato)"
];

const CONTACTS = [
  { name: "Trilce Navarrete Hernandez", affiliation: "Erasmus University Rotterdam", link: "https://www.linkedin.com/in/trilcenavarrete" },
  { name: "Marco Rendina", affiliation: "European Fashion Heritage Association", link: "https://www.linkedin.com/in/marcorendina" },
  { name: "Filippo Guarini", affiliation: "Textile Museum of Prato", link: "https://www.linkedin.com/in/filippo-guarini-13247743" },
  { name: "Natalia Cetera", affiliation: "Centrum Cyfrowe Foundation", link: "https://www.linkedin.com/in/natalia-c-961a1b7b" },
  { name: "Ragnar Siil", affiliation: "Creativity Lab", link: "https://www.linkedin.com/in/ragnarsiil" },
  { name: "Teele Siig", affiliation: "Estonian Maritime Museum", link: "https://ee.linkedin.com/in/teele-siig-6830a4209" },
  { name: "Úna Hussey", affiliation: "Hunt Museum", link: "https://www.linkedin.com/in/una-hussey-04971a83" },
  { name: "Kelly Hazejager", affiliation: "Netherlands Institute for Sound & Vision", link: "https://www.linkedin.com/in/kelly-hazejager-227219135" },
  { name: "Luis Cesar Herrero Prieto", affiliation: "University of Valladolid", link: "https://www.researchgate.net/profile/Luis-Herrero-4" },
  { name: "Olivier Schulbaum", affiliation: "Platoniq Foundation", link: "https://www.linkedin.com/in/olivier-schulbaum-82718129" },
  { name: "Simon Tanner", affiliation: "Advisory Panel / King's College London", link: "https://www.linkedin.com/in/simontanner" },
  { name: "Tere Badia", affiliation: "Advisory Panel", link: "https://www.linkedin.com/in/tere-badia-7b633224" },
  { name: "Monika Hagendorn-Saupe", affiliation: "Advisory Panel", link: "https://www.linkedin.com/in/monika-hagedorn-saupe-9029124" },
  { name: "Lars Ebert", affiliation: "Advisory Panel / Culture Action Europe", link: "https://www.linkedin.com/in/larsebert" }
];

const finalEventAddresses = () => {
  if (path().startsWith("/conferences/rechargefinalevent/program/75")) {
    Array.from(document.querySelectorAll(".address__address")).
      filter((div) => div.textContent.trim() === FINAL_EVENT_VENUE).
      slice(0, FINAL_EVENT_SPEAKERS.length).
      forEach((div, index) => {
        div.textContent = FINAL_EVENT_SPEAKERS[index];
      });
  }

  if (path().endsWith("/conferences/rechargefinalevent") || path().includes("/conferences/rechargefinalevent/f/75/meetings/")) {
    const address = document.querySelector(".address__address");
    if (address && address.textContent.includes(FINAL_EVENT_VENUE)) {
      address.textContent = "Via Puccetti, 3, 59100 Prato PO, Italy";
    }
  }
};

const breadcrumbLink = (href, text) => {
  const link = document.createElement("a");
  link.className = "menu-bar__breadcrumb-desktop__dropdown-wrapper menu-bar__breadcrumb-desktop__dropdown-trigger";
  link.href = href;
  link.textContent = text;
  return link;
};

const breadcrumbSeparator = () => {
  const separator = document.createElement("span");
  separator.textContent = "/";
  separator.style.cssText = "display: inline !important; margin: 0 5px !important;";
  return separator;
};

const breadcrumbs = () => {
  const breadcrumb = document.querySelector(".menu-bar__breadcrumb-desktop");
  if (!breadcrumb) {
    return;
  }

  if (path().startsWith("/pages")) {
    breadcrumb.append(breadcrumbSeparator(), breadcrumbLink("/pages/what", "About"));
  }

  if (path().endsWith("processes_groups/1")) {
    const processes = breadcrumb.querySelector('a[href$="/processes"]');
    if (processes) {
      processes.textContent = "Living Labs";
    }
  }

  if (path().startsWith("/conferences")) {
    breadcrumb.querySelectorAll("span:not(.sr-only)").forEach((span) => {
      if (["/", "RECHARGE Events"].includes(span.textContent.trim())) {
        span.remove();
      }
    });

    const events = breadcrumbLink("/conferences", "RECHARGE Events");
    events.setAttribute("aria-current", "page");
    const home = Array.from(breadcrumb.querySelectorAll("a")).find((link) => new URL(link.href).pathname === "/");
    if (home) {
      home.after(breadcrumbSeparator(), events);
    } else {
      breadcrumb.append(breadcrumbSeparator(), events);
    }
  }
};

const texts = () => {
  const footerTitle = document.querySelector('nav[aria-label="Decidim"] h2');
  if (footerTitle) {
    footerTitle.textContent = "Recharge";
  }

  if (path().includes("/conferences")) {
    const title = document.querySelector("#conferences-grid h2");
    if (title) {
      title.textContent = title.textContent.replace("5 conferences", "5 events");
    }
  }
};

const knowledgeBase = () => {
  if (path().includes("knowledge-base/f/58")) {
    document.querySelectorAll(".vp-center").forEach((element) => element.style.setProperty("align-items", "start", "important"));
  }

  const toolbox = document.getElementById("knowledge-base-toolbox");
  if (toolbox) {
    Object.assign(toolbox.parentElement.style, { backgroundColor: "#f0f0f0", paddingTop: "1.5rem", paddingBottom: "1.5rem" });
  }
};

const contactParagraph = (content) => {
  const paragraph = document.createElement("p");
  Object.assign(paragraph.style, { fontSize: "0.8em", margin: "0", textAlign: "center" });
  paragraph.append(content);
  return paragraph;
};

const contactGrid = (images, contacts) => {
  if (!images.length) {
    return;
  }

  const grid = document.createElement("div");
  Object.assign(grid.style, { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(165px, 1fr))", gap: "5px", padding: "5px" });
  images[0].before(grid);

  images.forEach((image, index) => {
    grid.append(image);
    image.style.marginBottom = "0.5rem";
    const picture = image.querySelector("img");
    if (picture) {
      picture.style.margin = "auto";
    }

    const contact = contacts[index];
    if (!contact) {
      return;
    }
    const name = document.createElement("strong");
    name.textContent = contact.name;
    const link = document.createElement("a");
    Object.assign(link, { href: contact.link, textContent: "LinkedIn", target: "_blank", rel: "noopener noreferrer" });
    image.append(contactParagraph(name), contactParagraph(contact.affiliation), contactParagraph(link));
  });
};

const contactPage = () => {
  const container = path() === "/pages/contact" && document.querySelector(".rich-text-display");
  if (!container) {
    return;
  }

  const advisoryBoard = Array.from(document.querySelectorAll("p")).find((paragraph) => paragraph.textContent.includes("Advisory Board"));
  if (advisoryBoard) {
    Object.assign(advisoryBoard.style, { fontSize: "2rem", marginTop: "1.5rem", marginBottom: "1.5rem" });
  }

  const images = Array.from(container.querySelectorAll(".editor-content-image"));
  contactGrid(images.slice(0, 10), CONTACTS.slice(0, 10));
  contactGrid(images.slice(10, 14), CONTACTS.slice(10, 14));
};

const homePage = () => {
  const button = path() === "" && document.querySelector(".stack .stack-item:first-child .stack-link a.button__primary");
  if (button) {
    button.setAttribute("target", "_blank");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  [finalEventAddresses, breadcrumbs, texts, knowledgeBase, contactPage, homePage].forEach((tweak) => tweak());
});
