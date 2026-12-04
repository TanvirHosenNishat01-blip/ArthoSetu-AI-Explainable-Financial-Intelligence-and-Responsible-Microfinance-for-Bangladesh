# ArthoSetu AI · অর্থসেতু

**Explainable Financial Intelligence and Responsible Microfinance for Bangladesh**

`AIUB-Finovators` · `AETHERMIND 2026` · `BRAC University Computer Club` · `FinTech & Financial Inclusion` · `UN SDG 8.10 & 9.3`

**Live Prototype:** https://arthosetu-ai.vercel.app/ *(public access, no login required)*

*Bridging Financial Gaps, Empowering Bangladesh.*

A micro-retailer in Bangladesh often records sales in a paper *halkhata*, pays suppliers over mobile financial services, and covers household costs from the same cash drawer. ArthoSetu AI proposes bringing these everyday records into a borrower-owned, consent-based Financial Passport so borrowers and field officers can understand real cash capacity before borrowing and spot potential strain early.

**Round 1 Concept Prototype — Demonstration data only. No live financial services or AI predictions. Backend, database, API, and AI/ML implementation are reserved for the officially permitted finalist development window.**

### Homepage Hero & National Inclusion Context (`/#home`)

![Homepage Hero and National Financial Inclusion Context](screenshots/home.png)
*Live Round 1 landing screen featuring Rahima Begum’s fictional cash-flow preview and Bangladesh Bank (2025) / MRA (FY 2023–24) national sector context.*

## Explore the prototype

| Route | What visitors can do |
| --- | --- |
| `/#home` | Review Bangladesh market evidence, explicit FinTech Track Problem 01 & 02 alignment (SDG 8.10), 5-stage consent journey, market positioning table, unit-economics assumptions, and team. |
| `/#borrower` | Inspect Rahima Begum’s November summary, stacked allocation bar, reconciling weekly chart, **Digital Microfinance Passbook** (`ML-204`, digital receipt previews), and interactive **Smart Repayment Reminder Preview**. |
| `/#ledger` | Review non-loan expenses vs. existing installments separately, inspect alternative financial data sources (Digital Halkhata, Cash, bKash/Nagad, DESCO utility bill, repayments), filter/search 6 sample entries, and open previews. |
| `/#passport` | Explore flagship profile `AS-104` with 86% record completeness gauge, 6 alternative financial data readiness indicators, insufficient-data/uncertainty warning, conceptual explainable factors, and interactive consent/revocation preview. |
| `/#loan` | Compare a normal month against a fixed 15% revenue stress scenario with a diverging `৳0`-baseline cash flow chart and clear human-review guidance. |
| `/#institution` | View demonstration portfolio counts (`14` consented, `3` early distress flags, `5` awaiting review), clearly separating observed repayment records (`AS-104`: `0` overdue; `AS-112`: `1` overdue) from hypothetical stress scenarios, with digital collection previews in each case modal. |

A lightweight **Guided Demo** bar at the bottom of each workspace page lets judges step cleanly through all routes in 60–90 seconds. The language toggle switches between English and Bangla across every route, chart, and modal. Hash links support direct entry on static hosting, and browser refresh resets demo interactions.

## Prototype Screenshots

All screenshots below are genuine browser captures of the Round 1 static prototype using fictional demonstration fixtures (`AS-104 · Rahima Begum`).

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>1. Bangladesh Evidence &amp; FinTech Track Alignment (<code>/#home</code>)</strong><br />
      <img src="screenshots/home-evidence.png" alt="Bangladesh Evidence and FinTech Track Alignment" width="100%" /><br />
      <sub>Maps directly to Aethermind 2026 Track 2.4 Problem 01 (No Credit History) &amp; Problem 02 (Paper Collection &amp; High Default Risk) under UN SDG 8.10.</sub>
    </td>
    <td width="50%" valign="top">
      <strong>2. Borrower Dashboard &amp; Digital Passbook (<code>/#borrower</code>)</strong><br />
      <img src="screenshots/borrower.png" alt="Borrower Dashboard and Digital Microfinance Passbook" width="100%" /><br />
      <sub>Monthly cash summary (<code>৳45,000</code> sales, <code>৳40,000</code> outflow, <code>৳5,000</code> net cash), reconciling weekly bars, and Digital Microfinance Passbook (<code>ML-204</code>).</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>3. Smart Financial Ledger — Digital Halkhata (<code>/#ledger</code>)</strong><br />
      <img src="screenshots/ledger.png" alt="Smart Financial Ledger and Alternative Data Entries" width="100%" /><br />
      <sub>Separates business &amp; household expenses (<code>৳37,000</code>) from existing installments (<code>৳3,000</code>) across cash, bKash/Nagad, DESCO utility, and repayments.</sub>
    </td>
    <td width="50%" valign="top">
      <strong>4. Consented Financial Passport — <code>AS-104</code> (<code>/#passport</code>)</strong><br />
      <img src="screenshots/passport.png" alt="Consented Financial Passport with 86% Record Completeness" width="100%" /><br />
      <sub>Displays <code>86%</code> record completeness (availability of records, not a credit score), 6 alternative financial signals, and revocable consent controls.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>5. Loan Affordability — Normal Month (<code>/#loan</code>)</strong><br />
      <img src="screenshots/loan-normal.png" alt="Loan Affordability Normal Month Scenario" width="100%" /><br />
      <sub>Illustrative <code>৳30,000</code> loan (<code>15%</code> p.a., 12 mo, <code>৳2,708/mo</code> EMI) leaving <code>+৳2,292</code> positive buffer in a normal month.</sub>
    </td>
    <td width="50%" valign="top">
      <strong>6. Loan Affordability — 15% Revenue Stress Test (<code>/#loan</code>)</strong><br />
      <img src="screenshots/loan-stress.png" alt="Loan Affordability 15% Revenue Stress Scenario" width="100%" /><br />
      <sub>Under a hypothetical 15% sales dip, monthly cash drops to <code>−৳4,458</code>—triggering human officer review rather than automatic rejection.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>7. MFI Institution Dashboard &amp; Officer Triage (<code>/#institution</code>)</strong><br />
      <img src="screenshots/institution.png" alt="MFI Institution Dashboard and Early Distress Triage" width="100%" /><br />
      <sub>Portfolio triage (<code>14</code> consented, <code>3</code> flags, <code>5</code> pending) separating observed repayment status from hypothetical stress alerts.</sub>
    </td>
    <td width="50%" valign="top">
      <strong>8. Bilingual Bangla Interface — আর্থিক প্রোফাইল (<code>/#passport</code>)</strong><br />
      <img src="screenshots/bangla-passport.png" alt="Bangla Interface of the Financial Passport" width="100%" /><br />
      <sub>Full English / বাংলা toggle across navigation, Financial Passport, charts, and disclaimers using locally bundled Noto Sans Bengali fonts.</sub>
    </td>
  </tr>
</table>

<p align="center">
  <strong>9. Mobile-First Responsive Borrower View (<code>375px</code> Viewport)</strong><br /><br />
  <img src="screenshots/mobile-borrower.png" alt="Mobile Responsive Borrower Dashboard View" width="300" /><br />
  <sub>Designed for everyday Android smartphone use by micro-retailers with zero horizontal overflow verified down to <code>320px</code>.</sub>
</p>

[Browse all ten raw captures](screenshots/) · [Curated Pitch Deck selections](screenshots/pitch-deck/) (`borrower.png`, `passport.png`, `loan-stress.png`)

## Financial example

Rahima Begum is a fictional micro-retailer in Savar (`AS-104`). All amounts are in Bangladeshi taka (BDT). November 2026 is an illustrative reporting period. The weekly chart reconciles exactly to `৳45,000` revenue and `৳40,000` total cash outflow (`৳37,000` business + household expenses plus `৳3,000` existing installments). Her Digital Microfinance Passbook (`ML-204`) reconciles directly to the existing `৳3,000`/month obligation (`৳750`/week × `4` weeks; `৳27,000` original loan across `36` weekly installments; `20` paid = `৳15,000`; `৳12,000` remaining; `0` overdue). The ledger displays a labeled 6-entry subset.

| Monthly position | Normal | Sales down 15% |
| --- | ---: | ---: |
| Business revenue | 45,000 | 38,250 |
| Business expenses | 28,000 | 28,000 |
| Household expenses | 9,000 | 9,000 |
| Existing installments | 3,000 | 3,000 |
| **Total cash outflow** | **40,000** | **40,000** |
| Cash before new installment | 5,000 | −1,750 |
| Sample new installment | 2,708 | 2,708 |
| **Remaining cash** | **2,292** | **−4,458** |

The demonstration loan assumes `৳30,000` principal, `15%` annual reducing-balance interest, and `12` months (`৳2,708`/month, or `54.2%` of normal available cash). All outputs and the `86%` completeness indicator are predefined static fixtures — not a live EMI engine, credit score, or automated lending decision. Portfolio counts (`14` consented, `3` flags, `5` pending) are illustrative totals; the 3 displayed rows (`AS-104`, `AS-108`, `AS-112`) are a labeled sample view.

## Evidence, business model, and intended impact

National figures describe Bangladesh’s financial sector context and do not imply verified customer loan demand.

- **64.5%** of adults are formally financially included ([Bangladesh Bank, Financial Inclusion Report 2025](https://www.bb.org.bd/pub/annual/finreport/finreport_2025.pdf#page=13)).
- **41.55 million** members across **724** licensed microfinance institutions in FY 2023–24 ([MRA, Microfinance in Bangladesh 2024](https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-mra/2024/12/57f08a5472ac4d818047f96b5f22552b.pdf#page=12)).
- **Proposed business model (unvalidated planning assumptions):** Free for borrowers; `BDT 30,000`/month institutional SaaS subscription, `BDT 7,500` estimated direct serving cost, `BDT 22,500` monthly contribution (`75%` margin), and an illustrative operating break-even of `14` institutions against `BDT 315,000` monthly fixed costs, plus future onboarding and authorized MIS integration services.
- **UN SDG Alignment:** [SDG 8.10](https://sdgs.un.org/goals/goal8) (responsible access to financial services) and [SDG 9.3](https://sdgs.un.org/goals/goal9) (small-enterprise access to finance). Proposed pilot outcomes remain proposals pending field validation.

## Local development

Use Node.js 24 LTS and npm. Run from the directory containing `package.json`.

```sh
npm ci
npm run dev
```

Verification commands:

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

With the production preview running, execute the Playwright browser verification suite in a second terminal:

```sh
npx playwright install chromium
npm run test:browser
```

Alternatively set `BROWSER_PATH` to an installed Chromium/Edge executable and `PREVIEW_URL` to change the test origin. Unit verification (`npm test`) runs **6 financial reconciliation tests** (monthly cash flow, non-loan expenses, weekly chart totals, reducing-balance installment math, 15% stress shortfall, unit economics, and Digital Passbook reconciliation). The browser suite runs **96 route/language/width checks** across all six routes at `320, 375, 430, 768, 1024, 1366, 1440, and 1920` pixels in both English and Bangla, verifies zero horizontal overflow and zero console errors, exercises guided navigation, keyboard entry, receipt previews, reminder presets, search/filters, empty states, modals, consent toggling, and scenario switching, and writes ten screenshots plus three pitch-deck selections.

## Live deployment (Vercel)

- **Verified Public URL:** https://arthosetu-ai.vercel.app/
- **Direct Demo Routes:** [Home](https://arthosetu-ai.vercel.app/#home) · [Borrower Dashboard & Passbook](https://arthosetu-ai.vercel.app/#borrower) · [Smart Financial Ledger](https://arthosetu-ai.vercel.app/#ledger) · [Financial Passport](https://arthosetu-ai.vercel.app/#passport) · [Loan Affordability](https://arthosetu-ai.vercel.app/#loan) · [Institution Dashboard](https://arthosetu-ai.vercel.app/#institution)
- **Build Configuration:** Framework `Vite` · Install `npm ci` · Build `npm run build` · Output Directory `dist` · Environment Variables: none required.

## Competition scope and proposed future architecture

Round 1 permits a static frontend mockup or interactive wireframe. The finalist engineering window runs from December 11, 2026 at noon to December 20, 2026 at 11:59 PM. Verify public repository creation eligibility on GitHub directly ([Official rulebook](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf)).

The proposed finalist architecture would begin with explicit consent, validate authorized records, engineer cash-flow features, and benchmark deterministic rules against interpretable ML baselines (logistic regression and XGBoost with explainable reason codes and missing-data warnings) strictly as human decision-support for MFI officers.

This Round 1 prototype reads bundled static JSON/TS fixtures only. It contains no backend, database, API endpoints, authentication, live financial integrations, trained ML models, credit scoring, or lending decisions. Consent revocation and transaction previews operate strictly in browser memory.

## Team

| Name | Role |
| --- | --- |
| TANVIR HOSEN NISHAT | Team Leader |
| MAHFUZ AHMED | Team Member |
| ISHTIAQUE MAHMUD SAKIF | Team Member |
| MANSURA JANNAT MONIMA | Team Member |

Department of Computer Science and Engineering
American International University-Bangladesh

## Tools, AI-assisted disclosure, and license

- **AI-assisted development:** OpenAI Codex assisted with the initial static prototype, bilingual copy, fixtures, tests, and documentation. Google Antigravity assisted with the Round 1 enhancement and FinTech rulebook alignment pass (financial label corrections, Bangladesh evidence and market positioning sections, Problem 01 & 02 alignment, unit-economics display, Digital Microfinance Passbook and Smart Repayment Reminder previews, alternative financial data indicators, flagship Financial Passport and diverging Loan Affordability visuals, guided walkthrough navigation, responsive polish, and expanded automated checks).
- **Stack:** React, TypeScript, Vite, CSS, Lucide React, and locally bundled Inter and Noto Sans Bengali variable fonts. Testing and QA use Node’s built-in test runner, Playwright, ESLint, and TypeScript.
- **Assets:** The bridge mark and charts are drawn in code; team avatars are initials-based; screenshots are genuine browser captures. No fabricated photographs, external AI APIs, or live banking integrations were used.
- **License:** [MIT License](LICENSE). Font license texts accompany the static build in `public/licenses/`.
