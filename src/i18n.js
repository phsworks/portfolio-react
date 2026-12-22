import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";

i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng;
});

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: ["nl", "en"],
    // maps browser codes like "en-US" to "en" so translations[lang] lookups work
    supportedLngs: ["nl", "en"],
    debug: true,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ["localStorage", "navigator", "htmlTag", "cookie"],
      caches: ["localStorage"],
    },
    resources: {
      nl: {
        translation: {
          About: "Over",
          services: "Diensten",
          projects: "Projecten",
          mainNav: "Hoofdnavigatie",
          openMenu: "Menu openen",
          closeMenu: "Menu sluiten",
          scrollToTop: "Terug naar boven",
          logoAlt: "PHS Development, naar de homepage",
          heroLabel: "Full-stack development en AI uit Amsterdam",
          heroTitle: "Slimme websites en apps, met AI ingebouwd",
          heroText:
            "PHS Development bouwt websites, webapps en mobiele apps waarin AI werk uit handen neemt, zoals sorteren, zoeken en vragen beantwoorden.",
          startProject: "Start een project",
          viewProjects: "Bekijk projecten",
          technologies: "Technologieën",
          ai: "AI-toepassingen",
          aiText: "AI in je website, app of werkproces, zoals een chatbot of slim zoeken.",
          websites: "Websites",
          websitesText: "Snelle, responsive websites die goed vindbaar zijn.",
          webApps: "Webapps",
          webAppsText: "Complete applicaties met accounts, database en API's.",
          mobileApps: "Mobiele apps",
          mobileAppsText: "Apps in React Native, van prototype tot App Store.",
          moreProjects: "Meer projecten",
          projectImageAlt: "Voorbeeld van het project {{title}}",
          projectVideo: "Video van het project {{title}}",
          aboutTitle: "Over PHS Development",
          aboutIntro:
            "PHS Development bouwt websites, webapps en mobiele apps, met een focus op slimme toepassingen van AI. Ontwerp, frontend, backend, database en lancering komen uit één hand.",
          aboutBackground:
            "Elk project begint met de vraag wat de website of app moet doen en voor wie. Daaruit volgt een oplossing die snel is, op elk scherm goed werkt en later uit te breiden is. AI komt erin als het echt werk scheelt.",
          aboutWork:
            "Achter PHS Development staat Piet-Hein Schouten, full-stack webdeveloper in Amsterdam. Je hebt dus direct contact met degene die je project bouwt.",
          portraitAlt: "Portret van Piet-Hein Schouten",
          experience: "Ervaring",
          hboict: "HBO-ICT",
          hboictYear: "2026 - heden",
          hboictDescription:
            "Eerste jaar HBO-ICT aan de Hogeschool van Amsterdam, met projecten in JavaScript, Python, Flask, Docker en React.",
          entrepeneurship: "Ondernemerschap & Marketing",
          propaedeuticDiploma:
            "Propedeuse Ondernemerschap & Retail Management aan Avans Hogeschool. Een basis in ondernemerschap, marketing en bedrijfsvoering.",
          diplomaAlt: "Ondertekening van het propedeusediploma",
          wordpress: "WordPress & Webdesign",
          solvware:
            "WordPress-websites bouwen en optimaliseren bij Solvware B.V., gecombineerd met online marketing.",
          solvwareAlt: "Twee mensen aan het werk achter computers op kantoor",
          bootcamp: "Web Development Bootcamp",
          ironhack:
            "Intensieve bootcamp van 9 weken bij Ironhack in Barcelona, met focus op front-end (HTML, CSS, React) en back-end (Node.js, MongoDB).",
          ironhackGroupAlt: "Groepsfoto van de bootcamp voor een scherm met de tekst Web Development",
          ironhackPresentationAlt: "Presentatie van een project met code op een groot scherm",
          create: "Creative Technology",
          creativeTech:
            "Korte periode bij de gezamenlijke opleiding van de VU en Universiteit Twente, over de combinatie van technologie, design en creativiteit.",
          downloadCv: "Download CV",
          backToHome: "Terug naar home",
          livePreview: "Live bekijken",
          description: "Beschrijving",
          notFoundTitle: "Pagina niet gevonden",
          notFoundText:
            "Deze pagina bestaat niet meer, heeft een andere naam gekregen of is tijdelijk niet bereikbaar.",
          toolsFrontend: "Frontend",
          toolsBackend: "Backend & data",
          toolsMobile: "Mobile & games",
          toolsOther: "Overig",
          contactText:
            "Een idee voor een website, app of AI-toepassing? Vertel kort wat je wilt bouwen.",
          formSending: "Versturen...",
          formSuccess: "Bericht verstuurd. Je krijgt snel een reactie.",
          formError:
            "Het bericht is niet verstuurd. Probeer het opnieuw of mail naar piethein@phsdevelopment.nl.",
          address: "Adres",
          countryCity: "Nederland - Amsterdam",
          fullName: "Volledige naam",
          email: "E-mail",
          companyOptional: "Bedrijf (optioneel)",
          phoneOptional: "Telefoonnummer (optioneel)",
          message: "Bericht",
          sendMessage: "Verstuur bericht",
        },
      },
      en: {
        translation: {
          About: "About",
          services: "Services",
          projects: "Projects",
          mainNav: "Main navigation",
          openMenu: "Open menu",
          closeMenu: "Close menu",
          scrollToTop: "Back to top",
          logoAlt: "PHS Development, to the homepage",
          heroLabel: "Full-stack development and AI from Amsterdam",
          heroTitle: "Smart websites and apps, with AI built in",
          heroText:
            "PHS Development builds websites, web apps and mobile apps where AI takes work off your hands, such as sorting, searching and answering questions.",
          startProject: "Start a project",
          viewProjects: "View projects",
          technologies: "Technologies",
          ai: "AI solutions",
          aiText: "AI in your website, app or workflow, such as a chatbot or smart search.",
          websites: "Websites",
          websitesText: "Fast, responsive websites that are easy to find.",
          webApps: "Web apps",
          webAppsText: "Complete applications with accounts, a database and APIs.",
          mobileApps: "Mobile apps",
          mobileAppsText: "React Native apps, from prototype to App Store.",
          moreProjects: "More projects",
          projectImageAlt: "Preview of the {{title}} project",
          projectVideo: "Video of the {{title}} project",
          aboutTitle: "About PHS Development",
          aboutIntro:
            "PHS Development builds websites, web apps and mobile apps, with a focus on smart uses of AI. Design, frontend, backend, database and launch all come from one place.",
          aboutBackground:
            "Every project starts with what the website or app needs to do, and for whom. From there it becomes a solution that is fast, works well on every screen and can be extended later. AI goes in when it genuinely saves work.",
          aboutWork:
            "PHS Development is run by Piet-Hein Schouten, a full-stack web developer in Amsterdam. That means direct contact with the person who builds your project.",
          portraitAlt: "Portrait of Piet-Hein Schouten",
          experience: "Experience",
          hboict: "HBO-ICT",
          hboictYear: "2026 - present",
          hboictDescription:
            "First year of HBO-ICT at the Amsterdam University of Applied Sciences, with projects in JavaScript, Python, Flask, Docker and React.",
          entrepeneurship: "Entrepreneurship & Marketing",
          propaedeuticDiploma:
            "Propaedeutic diploma in Entrepreneurship & Retail Management at Avans University of Applied Sciences. A foundation in entrepreneurship, marketing and business management.",
          diplomaAlt: "Signing the propaedeutic diploma",
          wordpress: "WordPress & Web Design",
          solvware:
            "Building and optimising WordPress websites at Solvware B.V., combined with online marketing.",
          solvwareAlt: "Two people working at computers in an office",
          bootcamp: "Web Development Bootcamp",
          ironhack:
            "Intensive 9-week bootcamp at Ironhack in Barcelona, focusing on front-end (HTML, CSS, React) and back-end (Node.js, MongoDB).",
          ironhackGroupAlt: "Group photo of the bootcamp in front of a screen reading Web Development",
          ironhackPresentationAlt: "Project presentation with code on a large screen",
          create: "Creative Technology",
          creativeTech:
            "A short period at the joint programme of VU Amsterdam and University of Twente, combining technology, design and creativity.",
          downloadCv: "Download CV",
          backToHome: "Back to home",
          livePreview: "Live preview",
          description: "Description",
          notFoundTitle: "Page not found",
          notFoundText:
            "This page no longer exists, has been renamed or is temporarily unavailable.",
          toolsFrontend: "Frontend",
          toolsBackend: "Backend & data",
          toolsMobile: "Mobile & games",
          toolsOther: "Other",
          contactText:
            "Have an idea for a website, app or AI solution? Briefly describe what you want to build.",
          formSending: "Sending...",
          formSuccess: "Message sent. You will get a reply soon.",
          formError:
            "The message was not sent. Try again or email piethein@phsdevelopment.nl.",
          address: "Address",
          countryCity: "The Netherlands - Amsterdam",
          fullName: "Full name",
          email: "Email",
          companyOptional: "Company (optional)",
          phoneOptional: "Phone number (optional)",
          message: "Message",
          sendMessage: "Send message",
        },
      },
    },
  });

export default i18n;
