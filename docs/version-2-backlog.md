# Version 2 upgrade list

## Order field editor: change field type

Requested by Kent on December 10, 2026 for the next version. In the Add/Edit Order Field section, the Field Type control displays a dropdown arrow but does not open/change when editing a field. Investigate whether this is an intentional compatibility restriction, a disabled-control presentation issue or a defect before implementing.

- Requested editable types: Text, Paragraph, Date (calendar picker) and Dropdown.
- Review scope with Kent: custom versus core fields, which existing fields may change type, and appropriate permissions under the current Super Admin field-configuration rule.
- Review conversion rules for existing saved values before allowing changes. Preserve historical order data; do not silently discard text, invalid dates or choices no longer in the dropdown. Define handling for incompatible values and active/inactive fields.
- Define dropdown choice management and any effects on reports, email, printing and audit history.
- Make permitted type changes work and clearly explain any protected/restricted types rather than displaying an apparently usable dropdown that does nothing.
- Discussion and approval required before implementation. No live field definitions or saved values changed by this backlog entry.

Kent subsequently suggested an alternative: allow selecting a type when creating a new field, then prevent editing after creation. This is tentative, not a confirmed rule. Clarify whether the lock applies only to field type or also label, dropdown choices and other settings. If type is locked, clearly explain that in the editor and discuss creating a replacement field/deactivating the old field while retaining historical values. Review this alternative alongside editable-type conversion before choosing an implementation.

Management plans to collect employee feedback through March 2027 before version 2. This list records future work, not authorization to change production. Urgent bugs and security maintenance are handled separately.

December 7 review rule: Kent and the implementation agent will review every proposed change together before implementation when planning the update. Confirm whether each item is still wanted, its business rules, permissions, data/reporting effects, priority and acceptance criteria. Inclusion in this backlog alone is not approval to implement. The apostrophe-search improvement already delivered with separate approval remains historical completed work.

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

## Tech 1 and Tech 2 in reporting

Requested by Kent on December 15, 2026 for the upcoming version 2 release. Include the existing Tech 1 and Tech 2 order fields in reporting. Review the specifics with Kent before implementation, including whether these should appear as report/export columns, filters, grouping options or a combination. If reporting totals by technician is wanted, agree on how orders with both technicians are counted so totals are not inadvertently duplicated. Preserve existing report permissions and calculation rules until reviewed and approved. This backlog entry makes no production changes.

## Attachment permissions

Previously discussed; no permission change approved. Users can self-assign and thereby gain attachment upload/delete permission. Consider allowing uploads by all approved users, with deletion limited to the file uploader plus admins. Kent also raised creator-only deletion; clarify file uploader versus order creator before implementing. Preserve private access and actor/filename/time audit history. Current permissions remain unchanged.

## Additional SO email recipients and order-close emails

Requested by Kent on December 7, 2026 for version 2. **Discussion required before implementation.** No production behavior change authorized.

- Include designated email addresses when Send SO Email is clicked, regardless of assignment to the order.
- Automatically email a designated account/address when an order is closed.
- Discuss exact addresses, whether fixed recipients supplement current assignee delivery, who manages recipient settings, and whether routing varies by division.
- Define whether closing means Complete, Voided or both; decide how reopening/re-completing affects notifications.
- Agree on email content, price visibility and recipient access expectations.
- Preserve recipient deduplication, durable delivery/retries, duplicate-trigger protection, delivery history and non-production allowlists.
- Addresses, settings permissions and trigger rules remain unresolved. Current SO email and bell behavior stays unchanged.

## Spreadsheet attachments on sales orders

Requested by Kent on December 4, 2026 for version 2. Allow employees to attach Excel spreadsheets and Google spreadsheets to sales orders; these are not currently supported attachment types. Confirm supported Excel formats (for example .xlsx and whether legacy .xls or macro-enabled files are needed) before implementation. Google Sheets are online documents: clarify whether employees need links to the live Sheet, an uploaded Excel/CSV export, or both; do not assume a .gsheet shortcut contains the spreadsheet data or grants access. If links are supported, define access/ownership and retention behavior separately from private uploaded bytes. Preserve server-side attachment permissions, private storage, file validation/size limits and upload/delete audit history; clarify download versus in-app preview expectations. No new file types or link support are enabled in production by this entry.
