# ArthoSetu AI · অর্থসেতু

**Explainable Financial Intelligence and Responsible Microfinance for Bangladesh**
AIUB-Finovators · AETHERMIND 2026 · BRAC University Computer Club
Round 1 preliminary prototype · Microfinance and Financial Inclusion

Bridging Financial Gaps, Empowering Bangladesh.

A retailer may record sales in a paper *halkhata*, pay a supplier on a phone and cover household expenses from the same cash drawer. ArthoSetu proposes bringing these records into a financial passport so a borrower and a field officer can understand what remains after existing commitments.

**This repository contains the AETHERMIND 2026 Round 1 static frontend prototype and documentation only. All financial values, risk indicators, and demonstration outputs are illustrative. Backend, database, API, and AI/ML implementation are reserved for the officially permitted finalist development window.**

## Explore the prototype

| Route | What visitors can do |
| --- | --- |
| `/#home` | Explore the problem, proposed service, business model, SDG targets and team. |
| `/#borrower` | Read Rahima Begum’s November overview, weekly chart and three predefined insights. |
| `/#ledger` | Filter selected fictional entries and open the unsaved transaction preview. |
| `/#passport` | Inspect monthly records, explainable factors and the temporary consent/revocation preview. |
| `/#loan` | Compare a normal month with a fixed 15% revenue decline. |
| `/#institution` | View demonstration counts, selected borrower IDs and a case for officer review. |

The language control switches between English and Bangla across all routes. Hash links support direct entry on static hosting. Browser refresh resets demo interactions. All payment brands are example labels.

![ArthoSetu homepage](screenshots/home.png)

![Financial passport with consent preview](screenshots/passport.png)

[All nine browser captures](screenshots/) · [Three images for the pitch deck](screenshots/pitch-deck/)

## Financial example

Rahima is a fictional micro-retailer in Savar. All amounts are in Bangladeshi taka. November 2026 is an illustrative reporting period. The weekly chart reconciles to the monthly totals. The ledger displays a labeled subset.

| Monthly position | Normal | Sales down 15% |
| --- | ---: | ---: |
| Revenue | 45,000 | 38,250 |
| Business expenses | 28,000 | 28,000 |
| Household expenses | 9,000 | 9,000 |
| Existing installments | 3,000 | 3,000 |
| Cash before new installment | 5,000 | −1,750 |
| Sample new installment | 2,708 | 2,708 |
| Remaining cash | 2,292 | −4,458 |

The pitch deck assumes BDT 30,000 principal, 15% annual reducing-balance interest and 12 months. The installment uses approximately 54.2% of normal available cash. Both outcomes and the 86% completeness indicator are predefined fixtures. Portfolio counts are illustrative institution-wide totals. The three displayed profiles are a sample.

## Evidence, business model and intended impact

The supplied seven-slide team deck informed the product identity, financial example, proposed pricing and architecture. National figures describe the financial sector. They do not establish customer demand.

- The 2025 survey reports formal financial inclusion for 64.5% of adults. [Bangladesh Bank, Financial Inclusion Report 2025](https://www.bb.org.bd/pub/annual/finreport/finreport_2025.pdf#page=13)
- MRA reports 41.55 million members across 724 licensed microfinance institutions in FY 2023–24. [MRA, Microfinance in Bangladesh 2024](https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-mra/2024/12/57f08a5472ac4d818047f96b5f22552b.pdf#page=12)
- Borrower access is proposed as free. The deck assumes BDT 30,000 per month per subscribing institution, with optional onboarding and future authorized integrations. A pilot with 50 entrepreneurs and one MFI would require a partner agreement.
- The project targets broader access to financial services and improved access to finance for small enterprises. Impact remains a proposal pending evaluation. [SDG 8.10](https://sdgs.un.org/goals/goal8) · [SDG 9.3](https://sdgs.un.org/goals/goal9)

## Local development

Use Node.js 24 LTS and npm. Run from the directory containing `package.json`.

```sh
npm ci
npm run dev
```

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

With the production preview running, use a second terminal for the browser checks.

```sh
npx playwright install chromium
npm run test:browser
```

Alternatively set `BROWSER_PATH` to an installed Chromium executable. Set `PREVIEW_URL` to change the test origin. The browser suite checks all six routes at 320, 375, 430, 768, 1024, 1440 and 1920 pixels in both languages, checks horizontal overflow, exercises navigation, keyboard focus, dialogs, filters, consent and scenario switching, and writes nine screenshots plus three deck selections. Financial reconciliation tests use Node’s built-in test runner.

## Vercel deployment

1. Once authorized, push the local commit to the team’s public GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository. Set the project name to `arthosetu-ai` and use the repository root.
3. Select **Vite**, install with `npm ci`, build with `npm run build`, and publish `dist`. No environment variables are required.
4. Deploy and open the production URL in a signed-out browser. Verify direct entry to `/#passport` and `/#institution`, switch languages, and confirm the prototype notice on mobile before submitting the URL.

## Competition scope and future architecture

Round 1 permits a static mockup or interactive wireframe. The finalist engineering window runs from December 11, 2026 at noon to December 20 at 11:59 PM. Eligibility also depends on a public repository created on or after November 25. Verify the creation timestamp on GitHub. Local commit dates do not establish repository creation. [Official rulebook, sections 3.2, 5.1–5.3 and 7.2](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf)

The proposed finalist architecture would begin with explicit consent, validate authorized records, prepare financial features, and compare a deterministic approach with a logistic baseline and an XGBoost candidate. Explanations and missing-data notices would support an officer’s review. Any implementation would require partner authorization, privacy safeguards, validation and the permitted development window.

The prototype reads static fixtures bundled with the UI. It has no accounts, persistence, customer data collection, backend, API integrations, trained models, credit scores or lending decisions. Record sharing and revocation change only the current preview. No financial records leave the browser.

## Team

| Name | Role |
| --- | --- |
| TANVIR HOSEN NISHAT | Team Leader |
| MAHFUZ AHMED | Team Member |
| ISHTIAQUE MAHMUD SAKIF | Team Member |
| MANSURA JANNAT MONIMA | Team Member |

Department of Computer Science and Engineering
American International University-Bangladesh

## Tools, assets and license

OpenAI Codex assisted with code, bilingual copy, illustrative weekly values and sample entries, interface design, tests and documentation. The interface uses React, TypeScript, Vite, CSS, Lucide React and locally bundled Inter and Noto Sans Bengali fonts. Development tooling includes Playwright, ESLint, Prettier and Node's test runner. Locked versions are in `package-lock.json`.

The bridge mark and chart were drawn in code with Codex assistance. Team portraits are initials. Screenshots are genuine browser captures. No generated photographs, videos, audio, remote AI services or purchased assets were used.

The project retains the existing [MIT license](LICENSE). Font license texts accompany the static output in `licenses/`.
