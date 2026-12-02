import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import {
  Wallet,
  CalendarDays,
  X,
  BookOpen,
  ShieldCheck,
  ArrowDownLeft,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { copy, type Key } from "../i18n/copy";
import f from "../demo/finance.json";

export { f };
export const Language = createContext(false);

export function useText() {
  const bn = useContext(Language);
  const num = (n: number) =>
    new Intl.NumberFormat(bn ? "bn-BD" : "en-US").format(n);
  return {
    bn,
    t: (key: Key) => copy[key][bn ? 1 : 0],
    num,
    money: (n: number) => (n < 0 ? "−" : "") + "৳" + num(Math.abs(n)),
  };
}

export function Brand() {
  return (
    <a className="brand" href="#home">
      <img src="./bridge.svg" width="40" height="40" alt="" />
      ArthoSetu <span>AI</span>
    </a>
  );
}

export type MetricItem =
  | [Key, string]
  | [Key, string, Key | undefined]
  | [Key, string, Key | undefined, "accent" | "warn" | "default"];

export function Metrics({ items }: { items: MetricItem[] }) {
  const { t } = useText();
  return (
    <div className="metrics">
      {items.map((item) => {
        const [key, value, sub, tone] = item;
        return (
          <div key={key} className={tone ? "metric-" + tone : undefined}>
            <small>{t(key)}</small>
            <strong className="num">{value}</strong>
            {sub && <span className="metricSub">{t(sub)}</span>}
          </div>
        );
      })}
    </div>
  );
}

export function Breakdown({
  data = f,
}: {
  data?: {
    revenue: number;
    business: number;
    household: number;
    existing: number;
    cash: number;
  };
}) {
  const { t, money } = useText();
  return (
    <dl>
      {(["revenue", "business", "household", "existing", "cash"] as const).map(
        (k) => (
          <div key={k} className={k === "cash" ? "dlTotal" : undefined}>
            <dt>{t(k)}</dt>
            <dd className="num">{money(data[k])}</dd>
          </div>
        ),
      )}
    </dl>
  );
}

export function AllocationBar() {
  const { t, num } = useText();
  const segments = [
    { key: "business" as Key, pct: 62.2, cls: "seg-biz" },
    { key: "household" as Key, pct: 20.0, cls: "seg-house" },
    { key: "existing" as Key, pct: 6.7, cls: "seg-inst" },
    { key: "cash" as Key, pct: 11.1, cls: "seg-cash" },
  ];
  return (
    <div className="allocWrap" aria-label={t("allocationTitle")}>
      <small className="allocTitle">{t("allocationTitle")}</small>
      <div className="allocBar" role="img" aria-label={t("allocationTitle")}>
        {segments.map((s) => (
          <span
            key={s.key}
            className={s.cls}
            style={{ width: s.pct + "%" }}
            title={`${t(s.key)}: ${num(s.pct)}%`}
          />
        ))}
      </div>
      <div className="allocLegend">
        {segments.map((s) => (
          <span key={s.key}>
            <i className={s.cls} />
            {t(s.key)} <b>{num(s.pct)}%</b>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Chart({ showNote = false }: { showNote?: boolean }) {
  const { t, num, money } = useText();
  return (
    <figure className="chart">
      <figcaption>
        <strong>{t("flow")}</strong>
        <span>
          <i />
          {t("income")} <i />
          {t("outflowShort")}
        </span>
      </figcaption>
      <div className="plot">
        {f.weeks.map(([a, b], i) => (
          <div className="group" key={i}>
            <div
              className="bars"
              aria-label={
                t("income") +
                " " +
                money(a) +
                ", " +
                t("expenses") +
                " " +
                money(b)
              }
            >
              <b
                style={{ height: a / 150 + "%" }}
                title={`${t("week")} ${num(i + 1)} · ${t("income")}: ${money(a)}`}
              />
              <b
                style={{ height: b / 150 + "%" }}
                title={`${t("week")} ${num(i + 1)} · ${t("expenses")}: ${money(b)}`}
              />
            </div>
            <small>
              {t("week")} {num(i + 1)}
            </small>
          </div>
        ))}
      </div>
      {showNote && <span className="chartNote">{t("flowNote")}</span>}
    </figure>
  );
}

export function Preview() {
  const { t, money, num } = useText();
  return (
    <div className="preview">
      <div className="previewHead">
        <div className="initial">{t("rahima").slice(0, 1)}</div>
        <div>
          <b>{t("rahima")}</b>
          <small>{t("identity")}</small>
        </div>
        <span className="date">
          <CalendarDays size={15} />
          {t("period")}
        </span>
      </div>
      <div className="previewBody">
        <div className="balance">
          <span>
            <Wallet size={16} />
            {t("cash")}
          </span>
          <strong className="num">{money(f.cash)}</strong>
        </div>
        <div className="miniMetrics">
          <span>
            <ArrowDownLeft />
            {t("income")}
            <b className="num">{money(f.revenue)}</b>
          </span>
          <span>
            <ArrowUpRight />
            {t("expenses")}
            <b className="num">{money(f.expenses)}</b>
          </span>
        </div>
        <Chart />
        <div className="completion">
          <BookOpen size={16} />
          {t("complete")}
          <b className="num">{num(f.complete)}%</b>
        </div>
        <progress max="100" value={f.complete} aria-label={t("complete")} />
      </div>
    </div>
  );
}

export function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useText();
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="modalHead row">
        <h2 id="modal-title">{title}</h2>
        <button className="iconBtn" onClick={onClose} aria-label={t("close")}>
          <X size={18} />
        </button>
      </div>
      <div className="modalBody">{children}</div>
      <div className="modalFoot">
        <button className="primary" onClick={onClose}>
          {t("close")}
        </button>
      </div>
    </dialog>
  );
}

export function GuidedNav({
  step,
  total,
  prev,
  next,
}: {
  step: number;
  total: number;
  prev: [string, Key];
  next: [string, Key];
}) {
  const { t, num } = useText();
  return (
    <nav className="guidedNav" aria-label={t("stepOf")}>
      <a className="secondary" href={"#" + prev[0]}>
        <ArrowLeft size={16} />
        <span>
          <small>{t("prevStep")}</small>
          {t(prev[1])}
        </span>
      </a>
      <div className="guidedProgress">
        <small>{t("stepOf")}</small>
        <strong className="num">
          {num(step)} / {num(total)}
        </strong>
      </div>
      <a className="primary" href={"#" + next[0]}>
        <span>
          <small>{t("nextStep")}</small>
          {t(next[1])}
        </span>
        <ArrowRight size={16} />
      </a>
    </nav>
  );
}

export function Notice() {
  const { t } = useText();
  return (
    <aside className="notice">
      <ShieldCheck size={16} />
      {t("notice")}
    </aside>
  );
}
