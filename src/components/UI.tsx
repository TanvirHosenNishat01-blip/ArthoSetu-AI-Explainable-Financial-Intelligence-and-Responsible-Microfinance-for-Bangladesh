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
      <img src="./bridge.svg" width="42" height="42" alt="" />
      ArthoSetu <span>AI</span>
    </a>
  );
}
export function Metrics({ items }: { items: [Key, string][] }) {
  const { t } = useText();
  return (
    <div className="metrics">
      {items.map(([key, value]) => (
        <div key={key}>
          <small>{t(key)}</small>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  );
}
export function Breakdown() {
  const { t, money } = useText();
  return (
    <dl>
      {(["revenue", "business", "household", "existing", "cash"] as const).map(
        (k) => (
          <div key={k}>
            <dt>{t(k)}</dt>
            <dd>{money(f[k])}</dd>
          </div>
        ),
      )}
    </dl>
  );
}
export function Chart() {
  const { t, num, money } = useText();
  return (
    <figure className="chart">
      <figcaption>
        <strong>{t("flow")}</strong>
        <span>
          <i />
          {t("income")} <i />
          {t("expenses")}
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
              <b style={{ height: a / 150 + "%" }} />
              <b style={{ height: b / 150 + "%" }} />
            </div>
            <small>
              {t("week")} {num(i + 1)}
            </small>
          </div>
        ))}
      </div>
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
          <strong>{money(f.cash)}</strong>
        </div>
        <div className="miniMetrics">
          <span>
            <ArrowDownLeft />
            {t("income")}
            <b>{money(f.revenue)}</b>
          </span>
          <span>
            <ArrowUpRight />
            {t("expenses")}
            <b>{money(f.expenses)}</b>
          </span>
        </div>
        <Chart />
        <div className="completion">
          <BookOpen size={16} />
          {t("complete")}
          <b>{num(f.complete)}%</b>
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
    <dialog ref={ref} aria-labelledby="modal-title" onCancel={onClose}>
      <div className="row">
        <h2 id="modal-title">{title}</h2>
        <button onClick={onClose} aria-label={t("close")}>
          <X />
        </button>
      </div>
      {children}
      <button className="primary" onClick={onClose}>
        {t("close")}
      </button>
    </dialog>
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
