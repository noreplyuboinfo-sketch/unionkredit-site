# Union-Kredit — Project Context

Multilingual private lending landing page for **Deutschland (`de`, EUR)**, **Schweiz (`ch`, CHF)**, and **Nederland (`nl`, EUR)**.

## Routes & Locales

- `/de` — German (`de-DE`, `€` / `EUR`)
- `/ch` — Swiss German (`de-CH`, `CHF`)
- `/nl` — Dutch (`nl-NL`, `€` / `EUR`)

Locale configuration, currency formatting, and HTML language mapping live in `lib/locales.ts`, `i18n/routing.ts`, `i18n/request.ts`, and `proxy.ts`.

## Page Structure

`app/[locale]/page.tsx` wraps the minimalist landing flow in `LoanProvider` (`components/providers/LoanContext.tsx`), keeping simulator amounts/durations synchronized with `ApplicationForm`:

1. `Header` — Sticky navigation, `DE · CH · NL` switcher (`LangSwitcher`), primary CTA
2. `Hero` + `Simulator` — Editorial overview + live monthly payment calculator
3. `TrustBar` — Key commitments (`2,00 %`, `24 Std. / 24 uur`, zero upfront fees, data privacy)
4. `Offers` — 3 financing categories with click-to-prefill into the contact form
5. `HowItWorks` — 3-step transparent process
6. `ApplicationForm` — Validated lead/contact form (`react-hook-form` + `zod`) sending via `app/actions/sendEmail.ts` (Resend) to `unionkkredit@gmail.com`
7. `Faq` — 5-item accordion
8. `Footer` — Navigation, legal modals (`LegalModal`), contact email, responsible lending notice
