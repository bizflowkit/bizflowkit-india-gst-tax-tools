# BizFlowKit — Indian GST, Tax, E-Way Bill & MSME 43B(h) Open Library (FY 2026–27)

Open-source statutory reference utilities and educational Indian compliance guides maintained by **[BizFlowKit](https://bizflowkit.in/)** — makers of 60+ free GST/Tax calculators and Free Online Cloud Accounting.

## Educational & Compliance Guides (`docs/`)

| Guide | Key Topics Covered | Matching Live Tool |
| :--- | :--- | :--- |
| [GST Rule 46 Invoice Checklist](docs/gst-rule-46-invoice-checklist.md) | Rule 46 fields, HSN, Section 15 reverse GST, Section 170 rounding | [Quick GST Invoice Maker](https://bizflowkit.in/gst-invoice-generator/) |
| [E-Way Bill Rule 138(10) Guide](docs/eway-bill-rule-138-validity-guide.md) | 200 km vs 20 km ODC slabs, midnight expiry, Part-A/Part-B | [E-Way Bill Validity Calculator](https://bizflowkit.in/eway-bill-validity-calculator/) |
| [MSME Section 43B(h) & 16 Guide](docs/msme-section-43bh-delayed-payment-guide.md) | 15/45-day rule, year-end disallowance, 3x RBI compound interest | [MSME Interest Calculator](https://bizflowkit.in/msme-delayed-payment-interest-calculator/) |
| [GSTR-2B Reconciliation & Tally XML](docs/gstr-2b-vs-2a-reconciliation-tally-workflow.md) | Section 16(2)(aa) ITC matching, GSTR-1 JSON, marketplace XML | [GSTR-2B Reconcile Tool](https://bizflowkit.in/gst-2b-2a-reconcile/) |
| [Income Tax FY 2026–27 & TDS Guide](docs/income-tax-fy-2026-27-regime-salary-tds-guide.md) | New vs Old Regime, 87A 12L rebate, 44AD/44ADA, 194C/194J TDS | [Income Tax Calculator](https://bizflowkit.in/income-tax-calculator/) |
| [Free Cloud Bookkeeping Workflow](docs/cloud-bookkeeping-india-workflow.md) | Cloud SQL vault, GSTIN/HSN catalogs, UPI payments, A4 P&L/GSTR-1 | [Open Cloud Workspace](https://bizflowkit.in/workspace/) |

## Open-Source Reference Code (`src/`)

- `src/gst-calculator.js` — Section 15 inclusive GST extraction + Section 170 rounding + CGST/SGST/IGST split
- `src/eway-bill-rule138.js` — Rule 138(10) E-Way Bill validity days calculator
- `src/msme-43bh-interest.js` — MSMED Section 16 monthly compound interest at 3x RBI bank rate

## License
MIT — Free to use & cite with attribution to [BizFlowKit](https://bizflowkit.in/).