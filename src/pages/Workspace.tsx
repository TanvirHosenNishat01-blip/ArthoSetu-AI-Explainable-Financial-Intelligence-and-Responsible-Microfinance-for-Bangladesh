import { entries } from "../demo/entries";
import { useState } from "react";
import {
  BookOpen,
  ShieldCheck,
  TriangleAlert,
  ContactRound,
  Scale,
  Wallet,
} from "lucide-react";
import { Breakdown, Chart, Metrics, Modal, f, useText } from "../components/UI";
import type { Key } from "../i18n/copy";
export function Dashboard() {
  const { t, num, money } = useText();
  return (
    <>
      <Metrics
        items={(["revenue", "expenses", "cash"] as const).map((k) => [
          k,
          money(f[k]),
        ])}
      />
      <div className="two">
        <article className="card">
          <Chart />
          <p>
            {t("complete")} · <b>{num(f.complete)}%</b>
          </p>
          <progress aria-label={t("complete")} max="100" value={f.complete} />
        </article>
        <article className="card">
          <h2>{t("monthly")}</h2>
          <Breakdown />
        </article>
      </div>
      <div className="two">
        <article className="card">
          <h2>{t("examples")}</h2>
          <ul>
            {(["i1", "i2", "i3"] as const).map((k) => (
              <li key={k}>{t(k)}</li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h2>{t("quick")}</h2>
          <div className="quick">
            <a href="#ledger">
              <BookOpen />
              {t("viewLedger")}
            </a>
            <a href="#passport">
              <ContactRound />
              {t("openPassport")}
            </a>
            <a href="#loan">
              <Scale />
              {t("openLoan")}
            </a>
          </div>
        </article>
      </div>
    </>
  );
}
export function Ledger() {
  const { t, money, num } = useText();
  const [filter, setFilter] = useState("all"),
    [open, setOpen] = useState(false);
  return (
    <>
      <Metrics
        items={(["revenue", "expenses", "existing", "cash"] as const).map(
          (k) => [k, money(f[k])],
        )}
      />
      <article className="card">
        <div className="row">
          <h2>{t("transactions")}</h2>
          <button className="primary" onClick={() => setOpen(true)}>
            {t("add")}
          </button>
        </div>
        <p>{t("partial")}</p>
        <label>
          {t("type")}{" "}
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {(["all", "income", "expenses"] as const).map((k) => (
              <option value={k} key={k}>
                {t(k)}
              </option>
            ))}
          </select>
        </label>
        <div
          className="tableWrap"
          tabIndex={0}
          role="region"
          aria-label={t("transactions")}
        >
          <table>
            <thead>
              <tr>
                {(
                  [
                    "date",
                    "description",
                    "category",
                    "method",
                    "amount",
                    "type",
                  ] as const
                ).map((k) => (
                  <th key={k}>{t(k)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {entries
                .filter((e) => filter === "all" || filter === e[5])
                .map(([day, desc, cat, method, amount, type]) => (
                  <tr key={day}>
                    <td>
                      {num(day)} {t("novShort")}
                    </td>
                    <th scope="row">{t(desc)}</th>
                    <td>{t(cat)}</td>
                    <td>{t(method)}</td>
                    <td>{money(amount)}</td>
                    <td>{t(type)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </article>
      {open && (
        <Modal title={t("add")} onClose={() => setOpen(false)}>
          <p>{t("only")}</p>
          <label>
            {t("description")}
            <input readOnly value={t("sales")} />
          </label>
          <label>
            {t("amount")}
            <input readOnly value={money(3200)} />
          </label>
          <label>
            {t("method")}
            <select defaultValue="bkash">
              {(["cashMethod", "bkash", "nagad", "bank"] as const).map((k) => (
                <option key={k} value={k}>
                  {t(k)}
                </option>
              ))}
            </select>
          </label>
        </Modal>
      )}
    </>
  );
}
export function Passport() {
  const { t, num } = useText();
  const [active, setActive] = useState(true);
  return (
    <>
      <article className="passportBanner">
        <div>
          <small>
            {t("passport")} · {f.id}
          </small>
          <h2>{t("rahima")}</h2>
          {t("identity")}
        </div>
        <div>
          <ContactRound size={36} />
          <strong>{num(f.complete)}%</strong>
          {t("complete")}
          <small>{t("fixed")}</small>
        </div>
      </article>
      <div className="two">
        <article className="card">
          <h2>{t("monthly")}</h2>
          <Breakdown />
        </article>
        <article className="card">
          <h2>{t("factors")}</h2>
          <h3>
            <ShieldCheck />
            {t("positive")}
          </h3>
          <p>{t("positives")}</p>
          <h3>
            <TriangleAlert />
            {t("concerns")}
          </h3>
          <p>{t("negatives")}</p>
        </article>
      </div>
      <article className="card">
        <h2>{t("consent")}</h2>
        <p>
          {t("partner")} · {t("duration")}
        </p>
        <p>
          {t("revenue")} · {t("expenses")} · {t("existing")}
        </p>
        <div className="row">
          <strong role="status">{t(active ? "active" : "revoked")}</strong>
          <button onClick={() => setActive(!active)}>
            {t(active ? "revoke" : "restore")}
          </button>
        </div>
      </article>
      <p>{t("guarantee")}</p>
    </>
  );
}
export function Loan() {
  const { t, num, money } = useText();
  const [stress, setStress] = useState(false);
  const s = stress ? f.stress : f.normal;
  return (
    <>
      <article className="card">
        <h2>{t("assumptions")}</h2>
        <Metrics
          items={[
            ["principal", money(f.principal)],
            ["rate", num(f.rate) + "%"],
            ["months", num(f.months) + " " + t("monthUnit")],
            ["payment", money(f.payment)],
          ]}
        />
        <small>
          {t("share")} · {num(f.share)}%
        </small>
      </article>
      <div className="switch">
        {(["normal", "stress"] as const).map((k) => (
          <button
            aria-pressed={stress === (k === "stress")}
            onClick={() => setStress(k === "stress")}
            key={k}
          >
            {t(k)}
          </button>
        ))}
      </div>
      <div className="two">
        <article
          className={"outcome " + (stress ? "shortfall" : "")}
          aria-live="polite"
        >
          <Wallet />
          <p>{t("after")}</p>
          <strong>{money(s.after)}</strong>
          <h3>{t(stress ? "stressStatus" : "normalStatus")}</h3>
          <hr />
          <small>{t("compare")}</small>
          {(["normal", "stress"] as const).map((k) => (
            <div className="compare" key={k}>
              <span>{t(k)}</span>
              <b>{money(f[k].after)}</b>
              <i className={k} />
            </div>
          ))}
        </article>
        <article className="card">
          <h2>{t("monthly")}</h2>
          <dl>
            {(
              [
                ["revenue", s.revenue],
                ["business", f.business],
                ["household", f.household],
                ["existing", f.existing],
                ["before", s.before],
                ["payment", f.payment],
                ["after", s.after],
              ] as [Key, number][]
            ).map(([k, v]) => (
              <div key={k}>
                <dt>{t(k)}</dt>
                <dd>{money(v)}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
      <p>{t("financialNotice")}</p>
    </>
  );
}
export function Institution() {
  const { t, num, money } = useText();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Metrics
        items={(
          [
            ["consented", f.portfolio.consented],
            ["flags", f.portfolio.flags],
            ["pending", f.portfolio.pending],
          ] as [Key, number][]
        ).map(([k, n]) => [k, num(n)])}
      />
      <article className="alert">
        <TriangleAlert />
        <div>
          <small>{t("alert")}</small>
          <h2>
            {f.id} · {t("rahimaShort")}
          </h2>
          <p>
            {t("issue")} {t("response")}
          </p>
          <button onClick={() => setOpen(true)}>{t("details")}</button>
        </div>
      </article>
      <article className="card">
        <h2>{t("portfolio")}</h2>
        <p>{t("sample")}</p>
        <div
          className="tableWrap"
          tabIndex={0}
          role="region"
          aria-label={t("portfolio")}
        >
          <table>
            <thead>
              <tr>
                {(
                  [
                    "id",
                    "category",
                    "complete",
                    "status",
                    "consent",
                    "priority",
                  ] as const
                ).map((k) => (
                  <th key={k}>{t(k)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(
                [
                  [f.id, "retail", f.complete, "pressure", "high"],
                  ["AS-108", "tailor", 93, "stable", "routine"],
                  ["AS-112", "vendor", 88, "stable", "routine"],
                ] as const
              ).map(([id, cat, n, status, priority]) => (
                <tr key={id}>
                  <th scope="row">{id}</th>
                  <td>{t(cat)}</td>
                  <td>{num(n)}%</td>
                  <td>{t(status)}</td>
                  <td>{t("active")}</td>
                  <td>{t(priority)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
      {open && (
        <Modal
          title={f.id + " · " + t("rahima")}
          onClose={() => setOpen(false)}
        >
          <small>
            {t("pending")} · {t("active")}
          </small>
          <p>
            {t("identity")} · {t("complete")} {num(f.complete)}%
          </p>
          <Breakdown />
          <p>
            {t("positives")} {t("negatives")}
          </p>
          <p>
            {t("stress")} · {t("after")} <b>{money(f.stress.after)}</b>
          </p>
          <p>{t("missing")}</p>
          <small>
            {t("partner")} · {t("duration")}
          </small>
        </Modal>
      )}
    </>
  );
}
