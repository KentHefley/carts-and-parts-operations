# Version 2 upgrade list

Management plans to collect employee feedback through March 2027 before version 2. This list records future work, not authorization to change production. Urgent bugs and security maintenance are handled separately.

## Order-name search: ignore apostrophes

Added at Kent's request on December 3, 2026. Kent brought this forward from version 2, reviewed the Development mock orders, and authorized production deployment December 5. Released as dpl_Co8LG75Kjy1P4VPEn15PZCr7CHaa. See apostrophe-search-2026-12-05.md. This item is delivered ahead of version 2.

- Make Sales Orders and Completed Sales Orders name searches ignore straight and curly apostrophes in both the search text and saved name.
- Albertsons, Albertson's and Albertson’s should find the same matching names.
- Retain case-insensitive partial matching and preserve saved names exactly as entered.
- Apply consistent matching to result counts and every database page, including Load More.
- Do not introduce typo correction, fuzzy matching or inferred store aliases.
- Verify both boards, apostrophe variants, partial searches and pagination before release.

## Both order boards: division filter

Requested December 3, 2026 for version 2. Add search/filter by Division to both Sales Orders (active/open) and Completed Sales Orders (closed). Combine with existing search controls and apply to all matching database records, result counts and Load More pages. Preserve current permissions and single-line board layout. Not implemented; no live change authorized.

## Both order boards: date-range filter

Requested December 3, 2026 for version 2. Add a start/end date-range search/filter to both active/open and completed/closed order boards, combinable with Division and existing searches. Apply consistently across database pages and counts. Date basis remains unresolved: confirm Date Entered, Scheduled Job Date, or completion/status-change date before implementation; do not infer it from current sorting or Reports. Confirm inclusive endpoints, blank date handling and time-zone behavior as relevant to the chosen field. Not implemented; no live change authorized.

## Specialized Service and Labor reporting


Previously discussed; calculation rules pending Kent/supervisor confirmation. Consider including specialized quantity/price pairs such as WH515PO QTY and Price. Confirm whether Price is per unit or a line total, and how to avoid double-counting charges already entered as item rows. Current reports continue excluding these fields.

## Attachment permissions

Previously discussed; no permission change approved. Users can self-assign and thereby gain attachment upload/delete permission. Consider allowing uploads by all approved users, with deletion limited to the file uploader plus admins. Kent also raised creator-only deletion; clarify file uploader versus order creator before implementing. Preserve private access and actor/filename/time audit history. Current permissions remain unchanged.

## Spreadsheet attachments on sales orders

Requested by Kent on December 4, 2026 for version 2. Allow employees to attach Excel spreadsheets and Google spreadsheets to sales orders; these are not currently supported attachment types. Confirm supported Excel formats (for example .xlsx and whether legacy .xls or macro-enabled files are needed) before implementation. Google Sheets are online documents: clarify whether employees need links to the live Sheet, an uploaded Excel/CSV export, or both; do not assume a .gsheet shortcut contains the spreadsheet data or grants access. If links are supported, define access/ownership and retention behavior separately from private uploaded bytes. Preserve server-side attachment permissions, private storage, file validation/size limits and upload/delete audit history; clarify download versus in-app preview expectations. No new file types or link support are enabled in production by this entry.
