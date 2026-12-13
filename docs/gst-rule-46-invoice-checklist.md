# GST Rule 46 Tax Invoice Checklist & Inclusive GST Extraction (FY 2026–27)

Every B2B tax invoice issued in India must satisfy **Rule 46 of the CGST Rules, 2017** and **Section 31 of the CGST Act** so buyers can claim Input Tax Credit (ITC) cleanly under Section 16.

## Mandatory Invoice Particulars
- **Supplier & Recipient GSTINs (Rule 46(a), 46(d)):** 15-character GSTINs plus Place of Supply state code (`Rule 46(n)`). Matching state codes -> `CGST + SGST`; differing state codes -> `IGST`.
- **Consecutive Serial Number (`Rule 46(b)`):** Unique per financial year, max 16 characters.
- **HSN / SAC Codes (`Rule 46(g)`):** 4-digit HSN up to Rs. 5 crore turnover (B2B); 6-digit HSN above Rs. 5 crore.
- **Taxable Value & Section 15(3) Discounts:** Pre-supply trade discounts shown on the invoice reduce taxable value.
- **Section 170 Rupee Rounding:** Tax payable rounds to the nearest rupee (`>= 50 paise` up).

## Reverse GST Formula (Inclusive -> Taxable Base)
```text
Taxable Base = (Gross Inclusive Amount * 100) / (100 + GST_Rate)
GST Amount   = Gross Inclusive Amount - Taxable Base
```

## Live Free Tools
- [Quick GST Tax Invoice Maker (A4 PDF + UPI QR)](https://bizflowkit.in/gst-invoice-generator/)
- [GST Invoice Generator Pro](https://bizflowkit.in/invoice-generator/)
- [Online Multi-Slab GST Calculator](https://bizflowkit.in/gst-calculator-online/)