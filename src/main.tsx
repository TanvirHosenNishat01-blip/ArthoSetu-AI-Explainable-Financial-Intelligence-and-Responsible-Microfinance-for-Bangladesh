import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Menu,
  Languages,
  LayoutDashboard,
  BookOpen,
  ContactRound,
  Scale,
  Landmark,
} from "lucide-react";
import { Brand, GuidedNav, Language, Notice, useText } from "./components/UI";
import { Home } from "./pages/Home";
import {
  Dashboard,
  Ledger,
  Passport,
  Loan,
  Institution,
} from "./pages/Workspace";
import type { Key } from "./i18n/copy";
import "./styles.css";

const views = [
  ["borrower", "overview", LayoutDashboard, Dashboard],
  ["ledger", "ledger", BookOpen, Ledger],
  ["passport", "passport", ContactRound, Passport],
  ["loan", "loan", Scale, Loan],
  ["institution", "institution", Landmark, Institution],
] as const;

function App() {
  const [bn, setBn] = useState(false);
  return (
    <Language.Provider value={bn}>
      <Shell toggle={() => setBn(!bn)} />
    </Language.Provider>
  );
}

function Shell({ toggle }: { toggle: () => void }) {
  const { bn, t } = useText();
  const [hash, setHash] = useState(location.hash.slice(1));
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const update = () => {
      setHash(location.hash.slice(1));
      setMenu(false);
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  const viewIndex = views.findIndex((v) => v[0] === hash);
  const view = viewIndex >= 0 ? views[viewIndex] : undefined;

  useEffect(() => {
    document.documentElement.lang = bn ? "bn" : "en";
    document.title = (view ? t(view[1]) : t("headline")) + " | ArthoSetu AI";
  }, [view, bn, t]);

  useEffect(() => {
    if (view || !hash || hash === "home") {
      window.scrollTo(0, 0);
      return;
    }
    const section = document.getElementById(hash);
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash, view]);

  const Page = view?.[3];
  const prevStep: [string, Key] =
    viewIndex > 0
      ? [views[viewIndex - 1][0], views[viewIndex - 1][1]]
      : ["home", "home"];
  const nextStep: [string, Key] =
    viewIndex >= 0 && viewIndex < views.length - 1
      ? [views[viewIndex + 1][0], views[viewIndex + 1][1]]
      : ["home", "backHome"];

  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        {t("skip")}
      </a>
      <header>
        <div className="headInner">
          <Brand />
          <nav className={menu ? "open" : ""} aria-label={t("menu")}>
            {(["home", "how", "features", "impact", "about"] as const).map(
              (k) => {
                const isCurrent =
                  !view && (hash === k || (!hash && k === "home"));
                return (
                  <a
                    href={"#" + k}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => setMenu(false)}
                    key={k}
                  >
                    {t(k)}
                  </a>
                );
              },
            )}
          </nav>
          <button className="language" onClick={toggle}>
            <Languages size={17} />
            {bn ? "English" : "বাংলা"}
          </button>
          <a className="primary explore" href="#borrower">
            {t("explore")}
          </a>
          <button
            className="hamb"
            aria-expanded={menu}
            aria-label={t("menu")}
            onClick={() => setMenu(!menu)}
          >
            <Menu />
          </button>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {view && Page ? (
          <div className="workspace">
            <nav className="tabs" aria-label={t("workspace")}>
              {views.map(([id, k, Icon]) => (
                <a
                  href={"#" + id}
                  aria-current={hash === id ? "page" : undefined}
                  key={id}
                >
                  <Icon size={17} />
                  {t(k)}
                </a>
              ))}
            </nav>
            <div className="workTitle">
              <div className="overline">
                {t(view[0] === "institution" ? "instFiction" : "fiction")}
              </div>
              <h1>{t(view[1])}</h1>
              <p>
                {view[0] === "institution"
                  ? t("partner")
                  : t("rahima") + " · " + t("identity")}{" "}
                <span> / </span> {t("period")}
              </p>
            </div>
            <Page key={hash} />
            <GuidedNav
              step={viewIndex + 1}
              total={views.length}
              prev={prevStep}
              next={nextStep}
            />
          </div>
        ) : (
          <Home />
        )}
      </main>
      <Notice />
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
