# European EN 16931 E-Invoicing, DATEV/FEC & PDF/A-3b Agent Skill (`eu-einvoice-skill`)

[![EN 16931 Verified by LevelPDF.com](https://levelpdf.com/api/v1/badge/en16931.svg)](https://levelpdf.com)
[![Glama MCP Quality A](https://glama.ai/mcp/servers/francis-lhj1994/levelpdf-mcp/badges/score.svg)](https://glama.ai/mcp/servers/francis-lhj1994/levelpdf-mcp)
[![Official MCP Registry](https://img.shields.io/badge/MCP_Registry-io.github.francis--lhj1994%2Flevelpdf--mcp_v2.9.0-111827)](https://registry.modelcontextprotocol.io/v0/servers?search=levelpdf)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

> [!TIP]
> **Prefer a Zero-Install Visual Browser UI (0 Bytes Uploaded · 100% Local Browser RAM · No Login)?**
> - **[Open All 39 Free Browser PDF & EU EN 16931 Tools on LevelPDF.com →](https://levelpdf.com)**
> - **[Bulk 1–500 Peppol & XRechnung XML to Printable A4 PDF (.ZIP) →](https://levelpdf.com/en/bulk-peppol-xrechnung-xml-to-pdf-batch-validator)** · **[Download 18 Free Sample XML & PDF/A-3b Test Files →](https://levelpdf.com/en/xrechnung-zugferd-peppol-sample-xml-pdf-download)**
> - **1-Click Live Demos:** [🇩🇪 XRechnung 3.0 + `#SKONTO#`](https://levelpdf.com/de/xrechnung-zugferd-anzeigen?sample=xrechnung-3-skonto-ubl) · [🇧🇪 Peppol `0208` → PDF](https://levelpdf.com/nl/peppol-ubl-naar-pdf?sample=peppol-be-0208-ubl)

Official **AI Coding Agent Skill (`SKILL.md`)** for **Claude Code, Cursor, OpenAI Codex, Windsurf, and Google Antigravity** — equipping agents to implement, validate, auto-fix, audit for PDF-vs-XML IBAN fraud, verify 9-country EU VAT & Peppol EAS check digits offline, and export **European `EN 16931` electronic invoices** (**German `XRechnung 3.0`**, **French `Factur-X 1.07 ISO 19005-3 PDF/A-3b`**, **`ZUGFeRD 2.4`**, **Belgian `Peppol BIS Billing 3.0`**, **Polish `KSeF FA(3)`**, **Italian `FatturaPA 1.2.2`**, and **Spanish `Facturae 3.2.2`**) to **DATEV EXTF v700 (`SKR03`/`SKR04`)**, **French DGFiP `FEC`**, and **Excel `.CSV`** using **[LevelPDF.com](https://levelpdf.com)**.

---

## 1-Command Install (`npx skills` or Claude Code `/plugin`)

```bash
npx skills add francis-lhj1994/eu-einvoice-skill
```

Or install as a native **Claude Code Plugin** (bundles `SKILL.md` + keyless 13-tool `https://levelpdf.com/mcp` Remote MCP):

```bash
/plugin marketplace add francis-lhj1994/eu-einvoice-skill
/plugin install eu-einvoice-skill@levelpdf-eu-einvoice
```

Or connect the zero-install stateless **Remote MCP Server (`v2.9.0`, 13 Tools)** directly:

```bash
claude mcp add --transport http levelpdf https://levelpdf.com/mcp
```

---

## Ecosystem Links

- **[LevelPDF.com Global Studio (37 Free Zero-Upload Browser Tools · 1,457 Localized Pages)](https://levelpdf.com)**
- **[EU 2011/7/EU Statutory B2B Late-Payment Interest (§ 288 BGB / L441-10 + €40) & 3-Stage Dunning PDF + SEPA QR](https://levelpdf.com/en/eu-late-payment-interest-dunning-notice-pdf-sepa-qr-generator)**
- **[ISO 20022 SEPA Direct Debit pain.008 (CORE & B2B) Batch XML, Creditor ID Verifier & Mandate PDF](https://levelpdf.com/en/sepa-direct-debit-pain008-xml-mandate-generator)**
- **[EU VAT Return Calculator (UStVA / CA3 / BTW / ZM) & GoBD GDPdU SHA-256 Audit ZIP Packager](https://levelpdf.com/en/eu-vat-return-ustva-ca3-gobd-audit-zip-archive)**
- **[1-Click EN 16931 Credit Note (381) / Stornorechnung / Facture d’Avoir Generator](https://levelpdf.com/en/einvoice-credit-note-381-cancellation-generator)**
- **[ISO 20022 camt.053 Bank Statement XML → Excel/DATEV CSV & E-Invoice Reconciler](https://levelpdf.com/en/camt053-bank-statement-xml-to-excel-csv-einvoice-reconciler)**
- **[Bulk E-Invoice XML → ISO 20022 SEPA pain.001 Bank Batch XML](https://levelpdf.com/en/einvoice-xml-to-sepa-pain001-bank-batch-xml)**
- **[E-Invoice XML & ZUGFeRD PDF → DATEV EXTF v700 (SKR03/SKR04) & French FEC Converter](https://levelpdf.com/en/einvoice-xml-to-datev-extf-fec-accounting-csv)**
- **[Multi-Format E-Invoice XML & Hybrid PDF → Excel (.CSV Line-Items) & JSON Converter](https://levelpdf.com/en/convert-einvoice-xml-to-excel-csv-json)**
- **[Hybrid PDF vs. Embedded XML Discrepancy & IBAN-Phishing Detector](https://levelpdf.com/en/hybrid-pdf-xml-discrepancy-iban-fraud-checker)**
- **[Offline 9-Country EU VAT, SIRET, KBO 0208, NIP & Peppol EAS Verifier](https://levelpdf.com/en/eu-vat-peppol-endpoint-checksum-verifier)**
- **[Jan 1, 2027 EU Mandate & €800k Deadline Checker + Free Tax-Advisor Embed Widget](https://levelpdf.com/en/eu-einvoicing-mandate-deadline-checker)**
- **[Official MCP Server (`io.github.francis-lhj1994/levelpdf-mcp` · GHCR Multi-Arch Docker)](https://github.com/francis-lhj1994/levelpdf-mcp)**
- **[CLI & Node.js SDK (`francis-lhj1994/en16931-cli`)](https://github.com/francis-lhj1994/en16931-cli)**
- **[GitHub Action (`francis-lhj1994/einvoice-validator-action@v1`)](https://github.com/francis-lhj1994/einvoice-validator-action)**

## License

MIT © [LevelPDF.com](https://levelpdf.com)
