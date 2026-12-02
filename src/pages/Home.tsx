import {
  BookOpen,
  ContactRound,
  ChartNoAxesCombined,
  Scale,
  HeartHandshake,
  Landmark,
  ScanLine,
  ShieldCheck,
  Store,
} from "lucide-react";
import { Preview, useText, Brand } from "../components/UI";
import type { Key } from "../i18n/copy";
const features = [
  ["ledger", "f1", BookOpen],
  ["passport", "f2", ContactRound],
  ["insights", "f3", ChartNoAxesCombined],
  ["loan", "f4", Scale],
  ["alerts", "f5", HeartHandshake],
  ["institution", "f6", Landmark],
] as const;
export function Home() {
  const { t, num, money } = useText();
  return (
    <>
      <section className="hero">
        <div className="heroInner">
          <div>
            <div className="eyebrow">
              <span className="flag" />
              {t("eyebrow")}
            </div>
            <h1>
              {t("headline")} <em>{t("headline2")}</em>
            </h1>
            <p>{t("intro")}</p>
            <div className="actions">
              <a className="primary" href="#borrower">
                <Store />
                {t("borrow")}
              </a>
              <a className="secondary" href="#institution">
                <Landmark />
                {t("institutionDemo")}
              </a>
            </div>
            <div className="heroNote">
              <ShieldCheck size={16} />
              {t("fiction")}
            </div>
          </div>
          <div className="previewStage">
            <Preview />
          </div>
        </div>
      </section>
      <div className="contextBand">
        <div>
          <strong>{num(64.5)}%</strong>
          <span>
            {t("inclusionLabel")}
            <a href="https://www.bb.org.bd/pub/annual/finreport/finreport_2025.pdf#page=13">
              {t("bankSource")}
            </a>
          </span>
        </div>
        <div>
          <strong>{t("membersValue")}</strong>
          <span>
            {t("membersLabel")}
            <a href="https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-mra/2024/12/57f08a5472ac4d818047f96b5f22552b.pdf#page=12">
              {t("mraSource")}
            </a>
          </span>
        </div>
      </div>
      <div className="content">
        <section>
          <h2>{t("problem")}</h2>
          <div className="three">
            {(["p1", "p2", "p3"] as const).map((k) => (
              <p key={k}>{t(k)}</p>
            ))}
          </div>
        </section>
        <section id="how">
          <div className="overline">{t("how")}</div>
          <h2>{t("path")}</h2>
          <ol className="journey">
            {(["step1", "step2", "step3", "step4", "step5"] as Key[]).map(
              (k, i) => {
                const Icon = [
                  BookOpen,
                  ContactRound,
                  ChartNoAxesCombined,
                  Scale,
                  HeartHandshake,
                ][i];
                return (
                  <li key={k}>
                    <Icon />
                    {t(k)}
                  </li>
                );
              },
            )}
          </ol>
        </section>
        <section id="features">
          <h2>{t("features")}</h2>
          <div className="three">
            {features.map(([k, d, Icon]) => (
              <article className="card" key={k}>
                <Icon />
                <h3>{t(k)}</h3>
                <p>{t(d)}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="two" id="impact">
          <article className="card">
            <HeartHandshake />
            <h2>{t("impact")}</h2>
            <p>{t("impactText")}</p>
            <a href="https://sdgs.un.org/goals/goal8">
              SDG {num(8) + "." + num(10)}
            </a>{" "}
            · <a href="https://sdgs.un.org/goals/goal9">SDG {num(9.3)}</a>
          </article>
          <article className="card">
            <ScanLine />
            <h2>{t("model")}</h2>
            <p>{t("modelText")}</p>
            <b>
              {t("proposedPrice")} · {money(30000)}
            </b>
          </article>
        </section>
        <section id="about">
          <h2>{t("team")}</h2>
          <p>
            {t("dept")}
            <br />
            {t("uni")}
          </p>
          <div className="team">
            {[
              "TANVIR HOSEN NISHAT",
              "MAHFUZ AHMED",
              "ISHTIAQUE MAHMUD SAKIF",
              "MANSURA JANNAT MONIMA",
            ].map((name, i) => (
              <div key={name}>
                <span className="initial">{["TN", "MA", "IS", "MM"][i]}</span>
                <b>{name}</b>
                <small>{t(i ? "member" : "leader")}</small>
              </div>
            ))}
          </div>
        </section>
      </div>
      <footer>
        <Brand />
        <p>{t("tagline")}</p>
        <b>{t("responsible")}</b>
        <p>{t("principles")}</p>
        <p>AIUB-Finovators · AETHERMIND 2026 · {t("organizer")}</p>
        <a href="https://sdgs.un.org/goals/goal8">SDG 8.10</a> ·{" "}
        <a href="https://sdgs.un.org/goals/goal9">SDG 9.3</a>
      </footer>
    </>
  );
}
