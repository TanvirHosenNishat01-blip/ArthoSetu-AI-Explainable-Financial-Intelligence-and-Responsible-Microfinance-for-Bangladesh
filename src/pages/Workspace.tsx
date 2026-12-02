import {
  entries,
  passbookPayments,
  portfolioCases,
  reminderPresets,
} from "../demo/entries";
import { useState, type CSSProperties } from "react";
import {
  BookOpen,
  ShieldCheck,
  TriangleAlert,
  ContactRound,
  Scale,
  Wallet,
  Search,
  CheckCircle2,
  AlertCircle,
  Info,
  Eye,
  Plus,
  Building2,
  Receipt,
  Bell,
  FileCheck2,
} from "lucide-react";
import {
  AllocationBar,
  Breakdown,
  Chart,
  Metrics,
  Modal,
  f,
  useText,
} from "../components/UI";
import type { Key } from "../i18n/copy";

export function Dashboard() {
  const { t, num, money } = useText();
  const [receiptNo, setReceiptNo] = useState<number | null>(null);
  const [remId, setRemId] = useState<string>(reminderPresets[0].id);

  const selectedReceipt =
    passbookPayments.find((p) => p.no === receiptNo) ?? null;
  const activeReminder =
    reminderPresets.find((r) => r.id === remId) ?? reminderPresets[0];

  return (
    <>
      <Metrics
        items={[
          ["revenue", money(f.revenue)],
          ["expenses", money(f.expenses), "outflowNote", "default"],
          ["cash", money(f.cash), "cashNote", "accent"],
        ]}
      />
      <div className="two">
        <article className="card">
          <Chart showNote />
          <div className="completeRow">
            <span>{t("complete")}</span>
            <b className="num">{num(f.complete)}%</b>
          </div>
          <progress aria-label={t("complete")} max="100" value={f.complete} />
        </article>
        <article className="card">
          <h2>{t("monthly")}</h2>
          <AllocationBar />
          <Breakdown />
        </article>
      </div>

      <article className="card">
        <div className="row">
          <div>
            <h2>{t("passbookTitle")}</h2>
            <p className="subCopy">{t("passbookSub")}</p>
          </div>
          <span className="chip">
            <FileCheck2 size={14} />
            {f.passbook.loanId}
          </span>
        </div>

        <div className="passbookStats">
          <div>
            <small>{t("pbOriginal")}</small>
            <strong className="num">{money(f.passbook.originalAmount)}</strong>
          </div>
          <div>
            <small>{t("pbRemaining")}</small>
            <strong className="num">
              {money(f.passbook.remainingBalance)}
            </strong>
          </div>
          <div>
            <small>{t("pbWeekly")}</small>
            <strong className="num">
              {money(f.passbook.weeklyInstallment)}
            </strong>
          </div>
          <div>
            <small>{t("pbPaid")}</small>
            <strong className="num">
              {num(f.passbook.paidInstallments)} /{" "}
              {num(f.passbook.totalInstallments)}
            </strong>
          </div>
          <div>
            <small>{t("pbNextDue")}</small>
            <strong>{t("pbNextDueVal")}</strong>
          </div>
          <div>
            <small>{t("pbOverdue")}</small>
            <strong className="num posText">
              {num(f.passbook.overdueInstallments)}
            </strong>
          </div>
        </div>

        <div
          className="tableWrap"
          tabIndex={0}
          role="region"
          aria-label={t("pbHistory")}
        >
          <table>
            <thead>
              <tr>
                <th>{t("pbInstallmentNo")}</th>
                <th>{t("date")}</th>
                <th>{t("method")}</th>
                <th>{t("amount")}</th>
                <th>{t("status")}</th>
                <th>{t("pbReceiptCol")}</th>
              </tr>
            </thead>
            <tbody>
              {passbookPayments.map((p) => (
                <tr key={p.no}>
                  <th scope="row" className="num">
                    #{num(p.no)}
                  </th>
                  <td className="nowrap">
                    {num(p.day)} {t("novShort")}
                  </td>
                  <td>
                    <span className="chip">{t(p.method)}</span>
                  </td>
                  <td className="num nowrap">{money(p.amount)}</td>
                  <td>
                    <span className="badge badge-income">
                      {t("pbStatusPaid")}
                    </span>
                  </td>
                  <td>
                    <button
                      className="ghostBtn"
                      onClick={() => setReceiptNo(p.no)}
                    >
                      <Receipt size={14} />
                      {t("pbViewReceipt")}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      <div className="two">
        <article className="card">
          <div className="row">
            <h2>{t("remindersTitle")}</h2>
            <Bell size={18} className="ic-mid" aria-hidden="true" />
          </div>
          <div
            className="remTabs"
            role="tablist"
            aria-label={t("remindersTitle")}
          >
            {reminderPresets.map((r) => (
              <button
                key={r.id}
                role="tab"
                aria-selected={r.id === activeReminder.id}
                className={
                  "remTab " + (r.id === activeReminder.id ? "remActive" : "")
                }
                onClick={() => setRemId(r.id)}
              >
                {t(r.tabKey)}
              </button>
            ))}
          </div>
          <div
            className={"remPreview rem-" + activeReminder.tone}
            role="tabpanel"
            aria-live="polite"
          >
            <strong>{t(activeReminder.titleKey)}</strong>
            <p>{t(activeReminder.bodyKey)}</p>
          </div>
          <small className="cardFootNote">{t("remindersDisclaimer")}</small>
        </article>

        <div className="stackCol">
          <article className="card">
            <h2>{t("examples")}</h2>
            <ul className="insightList">
              <li>
                <CheckCircle2 size={18} className="ic-good" />
                <span>{t("i1")}</span>
              </li>
              <li>
                <Info size={18} className="ic-mid" />
                <span>{t("i2")}</span>
              </li>
              <li>
                <AlertCircle size={18} className="ic-warn" />
                <span>{t("i3")}</span>
              </li>
            </ul>
            <p className="hintLine">{t("nextStepHint")}</p>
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
      </div>

      {selectedReceipt && (
        <Modal
          title={t("receiptModalTitle")}
          onClose={() => setReceiptNo(null)}
        >
          <div className="wireBadge">
            <ShieldCheck size={16} />
            {t("receiptPreviewNote")}
          </div>
          <dl>
            <div>
              <dt>{t("receiptIdLabel")}</dt>
              <dd className="num">{selectedReceipt.receiptId}</dd>
            </div>
            <div>
              <dt>{t("loanIdLabel")}</dt>
              <dd>
                {f.passbook.loanId} · {t("rahima")}
              </dd>
            </div>
            <div>
              <dt>{t("installmentCountLabel")}</dt>
              <dd className="num">
                #{num(selectedReceipt.no)} /{" "}
                {num(f.passbook.totalInstallments)}
              </dd>
            </div>
            <div>
              <dt>{t("date")}</dt>
              <dd>
                {num(selectedReceipt.day)} {t("novShort")} · {t("period")}
              </dd>
            </div>
            <div>
              <dt>{t("method")}</dt>
              <dd>{t(selectedReceipt.method)}</dd>
            </div>
            <div className="dlTotal">
              <dt>{t("amount")}</dt>
              <dd className="num">{money(selectedReceipt.amount)}</dd>
            </div>
          </dl>
          <p className="modalNote">{t("partner")}</p>
        </Modal>
      )}
    </>
  );
}

export function Ledger() {
  const { t, money, num } = useText();
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [openAdd, setOpenAdd] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleEntries = entries.filter((e) => {
    if (filter !== "all" && filter !== e[5]) return false;
    if (!normalizedQuery) return true;
    const haystack = [t(e[1]), t(e[2]), t(e[3])].join(" ").toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const selectedEntry = entries.find((e) => e[0] === selectedDay) ?? null;

  return (
    <>
      <Metrics
        items={[
          ["revenue", money(f.revenue)],
          ["nonLoanExpenses", money(f.nonLoanExpenses)],
          ["existing", money(f.existing)],
          ["cash", money(f.cash), undefined, "accent"],
        ]}
      />
      <article className="card">
        <div className="row">
          <div>
            <h2>{t("transactions")}</h2>
            <p className="subCopy">{t("partial")}</p>
          </div>
          <button className="primary" onClick={() => setOpenAdd(true)}>
            <Plus size={16} />
            {t("add")}
          </button>
        </div>

        <div className="altChips" aria-label={t("altSourcesTitle")}>
          {(
            [
              "altSrcHalkhata",
              "altSrcCash",
              "altSrcMfs",
              "altSrcUtility",
              "altSrcRepay",
            ] as const
          ).map((k) => (
            <span className="chip" key={k}>
              {t(k)}
            </span>
          ))}
        </div>

        <div className="ledgerControls">
          <label className="controlField">
            <span>{t("type")}</span>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label={t("type")}
            >
              {(["all", "income", "expenses"] as const).map((k) => (
                <option value={k} key={k}>
                  {t(k)}
                </option>
              ))}
            </select>
          </label>
          <div className="searchBox">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchPlaceholder")}
            />
          </div>
        </div>

        {visibleEntries.length === 0 ? (
          <div className="emptyState" role="status">
            <p>{t("emptySearch")}</p>
            <button
              className="secondary"
              onClick={() => {
                setFilter("all");
                setQuery("");
              }}
            >
              {t("resetFilter")}
            </button>
          </div>
        ) : (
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
                      "viewEntry",
                    ] as const
                  ).map((k) => (
                    <th key={k}>{t(k)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleEntries.map(([day, desc, cat, method, amount, type]) => (
                  <tr key={day}>
                    <td className="nowrap">
                      {num(day)} {t("novShort")}
                    </td>
                    <th scope="row">{t(desc)}</th>
                    <td>{t(cat)}</td>
                    <td>
                      <span className="chip">{t(method)}</span>
                    </td>
                    <td
                      className={
                        "num nowrap " +
                        (type === "income" ? "amtIn" : "amtOut")
                      }
                    >
                      {type === "income" ? "+" : "−"}
                      {money(amount)}
                    </td>
                    <td>
                      <span className={"badge badge-" + type}>
                        {t(type === "income" ? "income" : "outflowShort")}
                      </span>
                    </td>
                    <td>
                      <button
                        className="ghostBtn"
                        onClick={() => setSelectedDay(day)}
                        aria-label={`${t("viewEntry")} · ${t(desc)}`}
                      >
                        <Eye size={15} />
                        {t("viewEntry")}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </article>

      {openAdd && (
        <Modal title={t("add")} onClose={() => setOpenAdd(false)}>
          <div className="wireBadge">
            <ShieldCheck size={16} />
            {t("only")}
          </div>
          <label className="formLabel">
            {t("description")}
            <input readOnly value={t("sales")} />
          </label>
          <label className="formLabel">
            {t("amount")}
            <input readOnly value={money(3200)} />
          </label>
          <label className="formLabel">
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

      {selectedEntry && (
        <Modal
          title={t("entryDetailTitle")}
          onClose={() => setSelectedDay(null)}
        >
          <div className="wireBadge">
            <Info size={16} />
            {t("only")}
          </div>
          <dl>
            <div>
              <dt>{t("date")}</dt>
              <dd>
                {num(selectedEntry[0])} {t("novShort")} · {t("period")}
              </dd>
            </div>
            <div>
              <dt>{t("description")}</dt>
              <dd>{t(selectedEntry[1])}</dd>
            </div>
            <div>
              <dt>{t("category")}</dt>
              <dd>{t(selectedEntry[2])}</dd>
            </div>
            <div>
              <dt>{t("method")}</dt>
              <dd>{t(selectedEntry[3])}</dd>
            </div>
            <div className="dlTotal">
              <dt>{t("amount")}</dt>
              <dd className="num">{money(selectedEntry[4])}</dd>
            </div>
          </dl>
          <p className="modalNote">{t(selectedEntry[6])}</p>
        </Modal>
      )}
    </>
  );
}

export function Passport() {
  const { t, num, money } = useText();
  const [active, setActive] = useState(true);

  const altSignals: [Key, Key][] = [
    ["altSrcHalkhata", "altValHalkhata"],
    ["altSrcCash", "altValCash"],
    ["altSrcMfs", "altValMfs"],
    ["altSrcUtility", "altValUtility"],
    ["altSrcRegularity", "altValRegularity"],
    ["altSrcRepay", "altValRepay"],
  ];

  return (
    <>
      <article className="passportBanner">
        <div className="passportId">
          <div className="passportTopRow">
            <span className="idPill">
              {t("passport")} · {f.id}
            </span>
            <span className={"statusPill " + (active ? "pillOn" : "pillOff")}>
              {t(active ? "active" : "revoked")}
            </span>
          </div>
          <h2>{t("rahima")}</h2>
          <p className="passportMeta">
            {t("identity")} · {t("period")}
          </p>
          <div className="passportQuickStats">
            <div>
              <small>{t("revenue")}</small>
              <strong className="num">{money(f.revenue)}</strong>
            </div>
            <div>
              <small>{t("existing")}</small>
              <strong className="num">{money(f.existing)}</strong>
            </div>
            <div>
              <small>{t("cash")}</small>
              <strong className="num">{money(f.cash)}</strong>
            </div>
          </div>
        </div>
        <div className="passportGaugeWrap">
          <div
            className="ringGauge"
            style={{ "--pct": f.complete + "%" } as CSSProperties}
            aria-label={`${t("complete")} ${num(f.complete)}%`}
          >
            <div className="ringInner">
              <strong className="num">{num(f.complete)}%</strong>
            </div>
          </div>
          <span className="gaugeLabel">{t("complete")}</span>
          <small>{t("fixed")}</small>
        </div>
      </article>

      <div className="infoStrip">
        <Info size={17} />
        <span>{t("completeNote")}</span>
      </div>

      <article className="card">
        <div className="row">
          <h2>{t("altSourcesTitle")}</h2>
          <span className="conceptBadge">{t("conceptualTag")}</span>
        </div>
        <div className="altGrid">
          {altSignals.map(([labelKey, valKey]) => (
            <div className="altTile" key={labelKey}>
              <small>{t(labelKey)}</small>
              <b>{t(valKey)}</b>
            </div>
          ))}
        </div>
        <p className="subCopy">{t("altSummaryNote")}</p>
      </article>

      <div className="two">
        <article className="card">
          <h2>{t("monthly")}</h2>
          <AllocationBar />
          <Breakdown />
        </article>
        <article className="card">
          <div className="row">
            <h2>{t("factors")}</h2>
          </div>

          <div className="factorGroup">
            <h3 className="fgGood">
              <ShieldCheck size={18} />
              {t("positive")}
            </h3>
            <ul className="factorList goodList">
              <li>{t("pos1")}</li>
              <li>{t("pos2")}</li>
            </ul>
          </div>

          <div className="factorGroup">
            <h3 className="fgWarn">
              <TriangleAlert size={18} />
              {t("concerns")}
            </h3>
            <ul className="factorList warnList">
              <li>{t("con1")}</li>
              <li>{t("con2")}</li>
              <li>{t("con3")}</li>
              <li>{t("con4")}</li>
            </ul>
          </div>

          <div className="wireBadge">
            <AlertCircle size={16} />
            <div>
              <b>{t("uncertaintyTitle")}: </b>
              {t("uncertaintyBody")}
            </div>
          </div>
        </article>
      </div>

      <article className="card consentCard">
        <div className="row">
          <h2>{t("consent")}</h2>
          <button
            className={active ? "secondary" : "primary"}
            onClick={() => setActive(!active)}
          >
            {t(active ? "revoke" : "restore")}
          </button>
        </div>
        <div className="consentGrid">
          <div>
            <small>{t("consentScopeLabel")}</small>
            <b>{t("consentScopeValue")}</b>
          </div>
          <div>
            <small>{t("consentOrgLabel")}</small>
            <b>{t("partner")}</b>
          </div>
          <div>
            <small>{t("consentDurLabel")}</small>
            <b>{t("duration")}</b>
          </div>
          <div>
            <small>{t("consentStatusLabel")}</small>
            <strong
              role="status"
              className={active ? "statusActive" : "statusRevoked"}
            >
              {t(active ? "active" : "revoked")}
            </strong>
          </div>
        </div>
      </article>

      <p className="footNote">{t("guarantee")}</p>
    </>
  );
}

export function Loan() {
  const { t, num, money } = useText();
  const [stress, setStress] = useState(false);
  const s = stress ? f.stress : f.normal;

  const scaleMax = 5500;
  const compareRows: {
    label: Key;
    value: number;
    kind: "normal" | "stress";
  }[] = [
    { label: "before", value: f.normal.before, kind: "normal" },
    { label: "after", value: f.normal.after, kind: "normal" },
    { label: "before", value: f.stress.before, kind: "stress" },
    { label: "after", value: f.stress.after, kind: "stress" },
  ];

  return (
    <>
      <article className="card">
        <div className="row">
          <h2>{t("assumptions")}</h2>
          <span className="sharePill">
            {t("share")}: <b className="num">{num(f.share)}%</b>
          </span>
        </div>
        <Metrics
          items={[
            ["principal", money(f.principal)],
            ["rate", num(f.rate) + "%"],
            ["months", num(f.months) + " " + t("monthUnit")],
            ["payment", money(f.payment), undefined, "accent"],
          ]}
        />
      </article>

      <div className="switch" role="group" aria-label={t("compare")}>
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
          <div className="outcomeTop">
            <Wallet size={22} />
            <span>{t("after")}</span>
          </div>
          <strong className="num">{money(s.after)}</strong>
          <h3>{t(stress ? "stressStatus" : "normalStatus")}</h3>
          {stress && <p className="causeNote">{t("stressCause")}</p>}

          <hr />
          <div className="divChartHeader">
            <small>{t("compare")}</small>
            <small>{t("zeroBaseline")}</small>
          </div>
          <div className="divChart">
            {compareRows.map((row, idx) => {
              const pct = Math.min(48, (Math.abs(row.value) / scaleMax) * 50);
              const isNeg = row.value < 0;
              return (
                <div className="divRow" key={idx}>
                  <div className="divMeta">
                    <span>
                      {t(row.kind)} · {t(row.label)}
                    </span>
                    <b className={"num " + (isNeg ? "negText" : "posText")}>
                      {money(row.value)}
                    </b>
                  </div>
                  <div className="divTrack" aria-hidden="true">
                    <span className="zeroLine" />
                    <i
                      className={isNeg ? "barNeg" : "barPos"}
                      style={
                        isNeg
                          ? { right: "50%", width: pct + "%" }
                          : { left: "50%", width: pct + "%" }
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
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
              <div
                key={k}
                className={
                  k === "before"
                    ? "dlSubtotal"
                    : k === "after"
                      ? "dlTotal"
                      : undefined
                }
              >
                <dt>{t(k)}</dt>
                <dd className={"num " + (v < 0 ? "negText" : "")}>
                  {money(v)}
                </dd>
              </div>
            ))}
          </dl>
          <p className="hintLine">{t("stressAssumpNote")}</p>
        </article>
      </div>
      <p className="footNote">{t("financialNotice")}</p>
    </>
  );
}

export function Institution() {
  const { t, num, money } = useText();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const activeCase = portfolioCases.find((c) => c.id === selectedId) ?? null;

  return (
    <>
      <Metrics
        items={[
          ["consented", num(f.portfolio.consented), undefined, "accent"],
          ["flags", num(f.portfolio.flags), undefined, "warn"],
          ["pending", num(f.portfolio.pending)],
        ]}
      />

      <div className="infoStrip">
        <Info size={17} />
        <span>{t("distinctionBanner")}</span>
      </div>

      <article className="alert">
        <div className="alertIcon">
          <TriangleAlert size={22} />
        </div>
        <div className="alertContent">
          <span className="alertTag">{t("alert")}</span>
          <h2>
            {f.id} · {t("rahimaShort")}
          </h2>
          <p>{t("issue")}</p>
          <p className="alertActionText">{t("response")}</p>
          <button className="primary" onClick={() => setSelectedId(f.id)}>
            {t("details")}
          </button>
        </div>
      </article>

      <article className="card">
        <div className="row">
          <div>
            <h2>{t("portfolio")}</h2>
            <p className="subCopy">{t("sample")}</p>
          </div>
          <span className="chip">
            <Building2 size={14} />
            {t("partner")}
          </span>
        </div>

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
                    "repayCol",
                    "riskBasisCol",
                    "priority",
                    "action",
                  ] as const
                ).map((k) => (
                  <th key={k}>{t(k)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {portfolioCases.map((c) => (
                <tr key={c.id}>
                  <th scope="row" className="nowrap">
                    {c.id} · {t(c.shortNameKey)}
                  </th>
                  <td>{t(c.categoryKey)}</td>
                  <td className="num nowrap">{num(c.complete)}%</td>
                  <td className="num nowrap">
                    {num(c.paidCount)}/{num(c.totalCount)} ·{" "}
                    <span className={c.overdueCount > 0 ? "negText" : "posText"}>
                      {num(c.overdueCount)} {t("pbOverdue")}
                    </span>
                  </td>
                  <td>
                    <span
                      className={
                        "badge " + (c.flagged ? "badge-warn" : "badge-income")
                      }
                    >
                      {t(c.riskBasisKey)}
                    </span>
                  </td>
                  <td>
                    <span
                      className={
                        "badge " + (c.flagged ? "badge-high" : "badge-routine")
                      }
                    >
                      {t(c.priorityKey)}
                    </span>
                  </td>
                  <td>
                    <button
                      className="ghostBtn"
                      onClick={() => setSelectedId(c.id)}
                    >
                      <Eye size={15} />
                      {t("reviewBtn")}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="hintLine">{t("instOpsNote")}</p>
      </article>

      {activeCase && (
        <Modal
          title={`${activeCase.id} · ${t(activeCase.nameKey)}`}
          onClose={() => setSelectedId(null)}
        >
          <div className="modalMetaRow">
            <span className="badge badge-consent">{t("active")}</span>
            <span className="chip">{t(activeCase.identityKey)}</span>
            <span className="chip">
              {t("complete")}: {num(activeCase.complete)}%
            </span>
          </div>

          <div className="collectionBox">
            <div className="row">
              <strong>{t("collectionPreviewTitle")}</strong>
              <span className="chip">
                {activeCase.loanId} · {activeCase.lastReceipt}
              </span>
            </div>
            <div className="collectionGrid">
              <div>
                <small>{t("pbPaid")}</small>
                <b className="num">
                  {num(activeCase.paidCount)} / {num(activeCase.totalCount)}
                </b>
              </div>
              <div>
                <small>{t("pbRemaining")}</small>
                <b className="num">{money(activeCase.remainingBalance)}</b>
              </div>
              <div>
                <small>{t("pbOverdue")}</small>
                <b
                  className={
                    "num " + (activeCase.overdueCount > 0 ? "negText" : "posText")
                  }
                >
                  {num(activeCase.overdueCount)}
                </b>
              </div>
            </div>
          </div>

          <Breakdown data={activeCase} />

          <div className="modalStressBox">
            <small>{t("stress")}</small>
            <strong
              className={
                "num " + (activeCase.stressAfter < 0 ? "negText" : "posText")
              }
            >
              {t("after")}: {money(activeCase.stressAfter)}
            </strong>
          </div>

          {activeCase.id === "AS-104" && (
            <div className="wireBadge">
              <TriangleAlert size={16} />
              {t("missing")}
            </div>
          )}

          <div className="supportBox">
            <h3>{t("supportOptionsTitle")}</h3>
            <p className="modalNote">{t("counselingNote")}</p>
            <ul>
              <li>{t("supportOpt1")}</li>
              <li>{t("supportOpt2")}</li>
              <li>{t("supportOpt3")}</li>
            </ul>
          </div>

          <p className="modalNote">
            {t("partner")} · {t("duration")} · {t("noAutoDecision")}
          </p>
        </Modal>
      )}
    </>
  );
}
