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
import { Brand, Language, Notice, useText } from "./components/UI";
import { Home } from "./pages/Home";
import {
  Dashboard,
  Ledger,
  Passport,
  Loan,
  Institution,
} from "./pages/Workspace";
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
  const [hash, setHash] = useState(location.hash.slice(1)),
    [menu, setMenu] = useState(false);
  useEffect(() => {
    const update = () => {
      setHash(location.hash.slice(1));
      setMenu(false);
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const view = views.find((v) => v[0] === hash);
  useEffect(() => {
    document.documentElement.lang = bn ? "bn" : "en";
    document.title = (view ? t(view[1]) : t("headline")) + " | ArthoSetu AI";
  }, [view, bn, t]);
  useEffect(() => {
    const section = document.getElementById(hash);
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);
  const Page = view?.[3];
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
              (k) => (
                <a href={"#" + k} onClick={() => setMenu(false)} key={k}>
                  {t(k)}
                </a>
              ),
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
