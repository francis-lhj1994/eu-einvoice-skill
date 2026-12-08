# European EN 16931 E-Invoicing & PDF/A-3b Agent Skill (`eu-einvoice-skill`)

[![EN 16931 Verified by LevelPDF.com](https://levelpdf.com/api/v1/badge/en16931.svg)](https://levelpdf.com)
[![Glama MCP Quality A](https://glama.ai/mcp/servers/francis-lhj1994/levelpdf-mcp/badges/score.svg)](https://glama.ai/mcp/servers/francis-lhj1994/levelpdf-mcp)
[![Official MCP Registry](https://img.shields.io/badge/MCP_Registry-io.github.francis--lhj1994%2Flevelpdf--mcp_v2.2.0-111827)](https://registry.modelcontextprotocol.io/v0/servers?search=levelpdf)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Official **AI Coding Agent Skill (`SKILL.md`)** for **Claude Code, Cursor, OpenAI Codex, Windsurf, and Google Antigravity** — equipping agents to implement, validate, auto-fix, and test **European `EN 16931` electronic invoicing** (**German `XRechnung 3.0`**, **French `Factur-X 1.07 ISO 19005-3 PDF/A-3b`**, **`ZUGFeRD 2.4`**, **Belgian `Peppol BIS Billing 3.0`**, **Polish `KSeF FA(3)`**, **Italian `FatturaPA 1.2.2`**, and **Spanish `Facturae 3.2.2`**) using **[LevelPDF.com](https://levelpdf.com)**.

---

## 1-Command Install (`npx skills`)

```bash
npx skills add francis-lhj1994/eu-einvoice-skill
```

And connect the zero-install stateless **Remote MCP Server**:

```bash
claude mcp add --transport http levelpdf https://levelpdf.com/mcp
```

---

## Ecosystem Links

- **[LevelPDF.com Global Studio (26 Free Zero-Upload Browser Tools · 708 Localized Pages)](https://levelpdf.com)**
- **[SAP S/4HANA & Dynamics 365 EN 16931 Test Fixture Generator](https://levelpdf.com/en/sap-dynamics-365-en16931-xrechnung-peppol-test-file-generator)**
- **[FatturaPA 1.2 (Italy SdI) & Facturae 3.2 (Spain) → EN 16931 Converters](https://levelpdf.com/en/fatturapa-xml-to-peppol-xrechnung-facturx-converter)**
- **[EU 2026/2027 Mandate & €800k Deadline Checker](https://levelpdf.com/en/eu-einvoicing-mandate-deadline-checker)**
- **[CSV / Excel to Bulk XRechnung & Factur-X PDF/A-3b (.ZIP)](https://levelpdf.com/en/csv-excel-to-xrechnung-facturx)**
- **[Official MCP Server (`io.github.francis-lhj1994/levelpdf-mcp`)](https://github.com/francis-lhj1994/levelpdf-mcp)**
- **[CLI & Node.js SDK (`francis-lhj1994/en16931-cli`)](https://github.com/francis-lhj1994/en16931-cli)**
- **[GitHub Action (`francis-lhj1994/einvoice-validator-action@v1`)](https://github.com/francis-lhj1994/einvoice-validator-action)**

## License

MIT © [LevelPDF.com](https://levelpdf.com)
