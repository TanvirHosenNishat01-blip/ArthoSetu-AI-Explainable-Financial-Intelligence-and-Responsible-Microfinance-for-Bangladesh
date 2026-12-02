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
  FileSpreadsheet,
  Wallet,
  TriangleAlert,
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
} from "lucide-react";
import { Preview, useText, Brand, f } from "../components/UI";
import type { Key } from "../i18n/copy";

const features = [
  ["ledger", "f1", BookOpen, "ledger"],
  ["passport", "f2", ContactRound, "passport"],
  ["insights", "f3", ChartNoAxesCombined, "passport"],
  ["loan", "f4", Scale, "loan"],
  ["alerts", "f5", HeartHandshake, "institution"],
  ["institution", "f6", Landmark, "institution"],
] as const;

const comparisonRows: [Key, Key, Key, Key, Key][] = [
  ["capDaily", "cellCommon", "cellLimited", "cellLimited", "cellProposed"],
  ["capPassport", "cellUnverified", "cellUnverified", "cellLimited", "cellProposed"],
  ["capStress", "cellUnverified", "cellLimited", "cellUnverified", "cellProposed"],
  ["capHuman", "cellUnverified", "cellUnverified", "cellLimited", "cellProposed"],
];

export function Home() {
  const { t, num, money } = useText();
  return (
    <>
      <section className="hero" id="home">
        <div className="heroInner">
          <div>
            <div className="eyebrowRow">
              <div className="eyebrow">
                <span className="flag" />
                {t("eyebrow")}
              </div>
              <span className="compBadge">{t("compTag")}</span>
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

      <section className="contextBand" id="evidence" aria-label={t("problemOverline")}>
        <div className="contextGrid">
          <div>
            <strong className="num">{num(64.5)}%</strong>
            <span>
              {t("inclusionLabel")}
              <a
                href="https://www.bb.org.bd/pub/annual/finreport/finreport_2025.pdf#page=13"
                target="_blank"
                rel="noreferrer"
              >
                {t("bankSource")}
              </a>
            </span>
          </div>
          <div>
            <strong className="num">{t("membersValue")}</strong>
            <span>
              {t("membersLabel")}
              <a
                href="https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-mra/2024/12/57f08a5472ac4d818047f96b5f22552b.pdf#page=12"
                target="_blank"
                rel="noreferrer"
              >
                {t("mraSource")}
              </a>
            </span>
          </div>
          <div>
            <strong className="num">{t("mfiCountValue")}</strong>
            <span>
              {t("mfiCountLabel")}
              <a
                href="https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-mra/2024/12/57f08a5472ac4d818047f96b5f22552b.pdf#page=12"
                target="_blank"
                rel="noreferrer"
              >
                {t("mraSource")}
              </a>
            </span>
          </div>
        </div>
        <p className="evidenceFootnote">{t("evidenceNote")}</p>
      </section>

      <div className="content">
        <section id="challenges">
          <div className="overline">{t("alignOverline")}</div>
          <h2>{t("alignTitle")}</h2>
          <div className="two">
            <article className="card alignCard">
              <div className="row">
                <span className="badge badge-income">{t("prob1Badge")}</span>
                <a
                  className="sdgMini"
                  href="https://sdgs.un.org/goals/goal8"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("sdgAlignLink")}
                </a>
              </div>
              <h3>{t("prob1Title")}</h3>
              <p>{t("prob1Desc")}</p>
              <div className="solBox">
                <CheckCircle2 size={16} />
                <span>{t("sol1Items")}</span>
              </div>
              <a className="cardLink" href="#passport">
                {t("openPassport")} <ArrowRight size={14} />
              </a>
            </article>

            <article className="card alignCard">
              <div className="row">
                <span className="badge badge-warn">{t("prob2Badge")}</span>
                <a
                  className="sdgMini"
                  href="https://sdgs.un.org/goals/goal8"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("sdgAlignLink")}
                </a>
              </div>
              <h3>{t("prob2Title")}</h3>
              <p>{t("prob2Desc")}</p>
              <div className="solBox">
                <CheckCircle2 size={16} />
                <span>{t("sol2Items")}</span>
              </div>
              <a className="cardLink" href="#institution">
                {t("institutionDemo")} <ArrowRight size={14} />
              </a>
            </article>
          </div>
        </section>

        <section>
          <div className="overline">{t("problemOverline")}</div>
          <h2>{t("problem")}</h2>
          <div className="three">
            {(
              [
                ["p1Title", "p1", FileSpreadsheet],
                ["p2Title", "p2", Wallet],
                ["p3Title", "p3", TriangleAlert],
              ] as const
            ).map(([titleKey, bodyKey, Icon]) => (
              <article className="card problemCard" key={titleKey}>
                <div className="iconBox">
                  <Icon size={20} />
                </div>
                <h3>{t(titleKey)}</h3>
                <p>{t(bodyKey)}</p>
              </article>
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
                    <div className="stepHead">
                      <span className="stepNum num">0{num(i + 1)}</span>
                      <Icon size={20} />
                    </div>
                    <span>{t(k)}</span>
                    {i < 4 && (
                      <ArrowRight
                        size={16}
                        className="stepArrow"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              },
            )}
          </ol>
          <div className="bridgeBanner">
            <LockKeyhole size={18} />
            <span>{t("journeyBridge")}</span>
          </div>
        </section>

        <section id="features">
          <div className="overline">{t("features")}</div>
          <h2>{t("features")}</h2>
          <div className="three">
            {features.map(([k, d, Icon, route]) => (
              <article className="card featureCard" key={k}>
                <div className="iconBox">
                  <Icon size={20} />
                </div>
                <h3>{t(k)}</h3>
                <p>{t(d)}</p>
                <a className="cardLink" href={"#" + route}>
                  {t("explore")} <ArrowRight size={14} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="positioning">
          <div className="overline">{t("compareOverline")}</div>
          <h2>{t("compareTitle")}</h2>
          <p className="sectionLead">{t("compareNote")}</p>
          <div
            className="tableWrap card tableCard"
            tabIndex={0}
            role="region"
            aria-label={t("compareTitle")}
          >
            <table className="compareTable">
              <thead>
                <tr>
                  <th>{t("colCapability")}</th>
                  <th>{t("colLedgers")}</th>
                  <th>{t("colLending")}</th>
                  <th>{t("colMfi")}</th>
                  <th className="colHighlight">{t("colArtho")}</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map(([cap, c1, c2, c3, c4]) => (
                  <tr key={cap}>
                    <th scope="row">{t(cap)}</th>
                    <td>{t(c1)}</td>
                    <td>{t(c2)}</td>
                    <td>{t(c3)}</td>
                    <td className="colHighlight">
                      <span className="badge badge-income">{t(c4)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="two" id="impact">
          <article className="card">
            <div className="overline">{t("impactOverline")}</div>
            <h2>{t("impact")}</h2>
            <p>{t("impactText")}</p>
            <div className="sdgRow">
              <a
                className="sdgPill"
                href="https://sdgs.un.org/goals/goal8"
                target="_blank"
                rel="noreferrer"
              >
                {t("sdg8Title")}
              </a>
              <a
                className="sdgPill"
                href="https://sdgs.un.org/goals/goal9"
                target="_blank"
                rel="noreferrer"
              >
                {t("sdg9Title")}
              </a>
            </div>
            <ul className="outcomeList">
              {(["outcome1", "outcome2", "outcome3", "outcome4"] as const).map(
                (k) => (
                  <li key={k}>
                    <CheckCircle2 size={16} />
                    <span>{t(k)}</span>
                  </li>
                ),
              )}
            </ul>
            <small className="cardFootNote">{t("impactDisclaimer")}</small>
          </article>

          <article className="card">
            <div className="overline">{t("modelOverline")}</div>
            <h2>{t("model")}</h2>
            <p>{t("modelText")}</p>
            <div className="tierList">
              <div>
                <b>{t("tierFreeTitle")}</b>
                <small>{t("tierFreeDesc")}</small>
              </div>
              <div>
                <b>{t("tierSaasTitle")}</b>
                <small>{t("tierSaasDesc")}</small>
              </div>
              <div>
                <b>{t("tierFutureTitle")}</b>
                <small>{t("tierFutureDesc")}</small>
              </div>
            </div>
            <div className="econBox">
              <div className="econTitle">
                <ScanLine size={16} />
                {t("econTitle")}
              </div>
              <div className="econGrid">
                <div>
                  <small>{t("econSub")}</small>
                  <strong className="num">
                    {money(f.economics.subscription)}
                  </strong>
                </div>
                <div>
                  <small>{t("econCost")}</small>
                  <strong className="num">
                    {money(f.economics.servingCost)}
                  </strong>
                </div>
                <div>
                  <small>{t("econContrib")}</small>
                  <strong className="num">
                    {money(f.economics.contribution)}
                  </strong>
                </div>
                <div>
                  <small>{t("econBreakEven")}</small>
                  <strong className="num">{t("econCustomers")}</strong>
                </div>
              </div>
              <small className="cardFootNote">{t("econDisclaimer")}</small>
            </div>
          </article>
        </section>

        <section id="about">
          <h2>{t("team")}</h2>
          <p className="teamSub">
            {t("dept")} · {t("uni")}
          </p>
          <div className="team">
            {[
              "TANVIR HOSEN NISHAT",
              "MAHFUZ AHMED",
              "ISHTIAQUE MAHMUD SAKIF",
              "MANSURA JANNAT MONIMA",
            ].map((name, i) => (
              <div className="teamCard" key={name}>
                <span className="initial">{["TN", "MA", "IS", "MM"][i]}</span>
                <b>{name}</b>
                <small>{t(i ? "member" : "leader")}</small>
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer>
        <div className="footInner">
          <Brand />
          <p>{t("tagline")}</p>
          <b>{t("responsible")}</b>
          <p>{t("principles")}</p>
          <p className="footMeta">
            AIUB-Finovators · AETHERMIND 2026 · {t("organizer")} ·{" "}
            <a
              href="https://sdgs.un.org/goals/goal8"
              target="_blank"
              rel="noreferrer"
            >
              SDG 8.10
            </a>{" "}
            ·{" "}
            <a
              href="https://sdgs.un.org/goals/goal9"
              target="_blank"
              rel="noreferrer"
            >
              SDG 9.3
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
