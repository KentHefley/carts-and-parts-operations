# Carts and Parts Operations requirements

December 18 SO email correction: use Freight-Shipping (`freight__1`) from Items and Pricing, labeled Freight-Shipping, in place of the Service and Labor Freight text field (`text772__1`). Preserve its blank label when empty without falling back to the Freight text field. This supersedes the earlier email selection of Freight. Existing saved order values and queued email snapshots remain unchanged; new email requests use the corrected selection.

December 5 board name search correction: treat straight, left/right curly, modifier-letter and fullwidth apostrophes as equivalent to omission in both search and saved-name comparisons. Preserve case-insensitive substring matching and original saved names, consistent counts/pagination on open and completed boards, status/number filters and permissions. No inferred spelling correction or whitespace changes. Prepared locally; production deployment pending.

December 1 notification correction: order edits/assignments alert only current active assignees other than the actor, excluding login deletion pending/completed accounts. Admin/Super Admin status alone grants no notification eligibility. Existing comment assignee/explicit-mention rules remain. Users may Dismiss one notification or confirm Clear all (including older alerts beyond the latest 50) for their own inbox only. These actions remove only Notification rows, never order data/history. Existing alerts are not automatically cleaned up.

November 23 production setup approved: use operations.cartsandparts.com with separate production services; start with zero sales orders/calendar entries and first SO 25000, retaining current settings and three original price books. Keep the Pilot accessible with its own data and accounts. Production uses plain SO numbers. Preserve existing role, ownership and assignment rules for live invitations and email. Daily encrypted backups retain production archives for 30 days, with the recovery key stored separately.

November 2 Job Type ordering: Kent requested `Other` as the final dropdown choice, after Maintenance and Maintenance CM, keeping all other choices in their existing relative order. Applied to current Development/Pilot settings; retain this order in production provisioning.

November 2 Service and Labor change: retire Description of Service (`text_32__1`) and AM Description (`text14__1`) controls while preserving saved values/history. Move Miles (`numbers__1`) to Items and Pricing immediately after Travel Price and before item rows. Remove both descriptions from newly generated SO emails and place Miles immediately before used items. Kent confirmed existing price exclusions remain. Previously queued email snapshots remain unchanged. See `service-labor-layout-2026-11-02.md`.

November 2 Job Type addition: Kent requested active choices `Maintenance` and `Maintenance CM` in Order Overview. Preserve existing choices, their relative order, and saved order values. These are required production dropdown settings as well as Development/Pilot settings; they introduce no automatic calendar, pricing or section-expansion behavior.

October 29 board paging: Kent approved single-line, consistent-height rows with seven data columns, an orders-only scrollbar/sticky headings, and 50-order database pages with Load More. Name, SO Number and Status search all matching saved records. Preserve filters, loaded range, scroll and eligible selections during background updates; clear selections when filters change. Existing bulk permissions remain unchanged. Local implementation/review first; see `order-board-milestone.md`.

October 15 custom-field decisions: Kent approved `custom-fields-milestone.md`, including optional Currency support without converting existing fields. Its placement, type-change, copy, printing, inactive-value and labeled-history rules supersede earlier unresolved custom-field details below. Implemented locally; authenticated review pending.

October 14 user deletion: Super Admin alone can permanently delete another employee's Clerk login. Other admins retain deactivate/reactivate access. Preserve the inactive AppUser historical identity and all company order/file/history associations. Deletion pending/complete cannot be reactivated through access controls or invitations; failed external deletion remains blocked and retryable by Super Admin. Super Admin cannot be deleted. Delegating deletion to other admins is deferred.

October 14 invitation safety: show an already-signed-in message on the invitation signup page, with explicit sign-out to continue using another account. Preserve the invitation link through sign-out; do not accept it as the current user or automatically sign them out.

October 14 employee invitations: admins invite by email from User Management. New employees begin as Users and can be promoted afterward. Clerk sends the signup invitation; app approval is bound to its backend-only metadata and verified primary email. Cancellation/expiry blocks provisioning; existing accounts are never replaced/reactivated by an invitation. Development invitation recipients require a separate exact allowlist.

October 14 Super Admin: Kent's approved `kent@cartsandparts.com` account is protected against role demotion and deactivation through User Management, including self changes. Display Super Admin and omit access-edit controls for it. Other admins retain existing administration powers. This designation does not grant authentication or replace the stored Admin role.

October 14 User Management: admins can change existing approved employees' User/Admin role and active access, subject to Super Admin and pending/deleted account protections above. Keep at least one active admin, preserve authorship/assignments/history, and record access changes. Invitations are now available as described above.

October 11 attachment decision: allow PDF, JPG/JPEG, PNG and WebP files up to 20 MB each, preserving original bytes/quality. Kent configured private development R2 credentials and localhost upload CORS; synthetic storage checks passed. Public-access settings still require his confirmation.

October 11 Trash clarification: creator/admin deletion retains the order and its files for 30 elapsed days. Only admins restore, preserving previous status and assignments and flagging inactive assignees. At expiry restoration stops; the next successful cleanup permanently removes all tracked R2 objects and detailed order data, retaining minimal identity/deletion/purge audit metadata. Storage failures must remain tracked and retryable. No early permanent-delete control is provided. See trash-milestone.md.

Agreed with Kent on October 5, 2026. These are requirements, not claims of implemented features. Unresolved details are in decisions.md. Preserve every existing Monday sales-order field; inventory and map them before implementing the form.

The reference-based inventory is in `field-inventory.md`. It distinguishes verified labels from plan-only fields and lists remaining board checks. Kent's latest clarification supersedes the earlier AM/time interpretation: AM Description is a manually entered text field in the labor inputs; its abbreviation need not be resolved to preserve it. Focus field review on source types, input controls and confirmed calculations, without assigning new behavior from labels. NTE means Not to Exceed; no enforcement rule is agreed. Do not infer freight/NTE calculations.

## Access and permissions

October 7 clarification: field-definition add/edit/reorder/deactivation and calendar category configuration are admin-only, enforced server-side. This restriction does not change approved users' permission to edit order values. Calendar categories belong specifically to the Time Off/Birthday Calendar, not the management Calendar. Field-definition editing may adjust permitted labels and placement; core business behavior is protected and saved-data type changes require compatibility handling.

Access is invitation-only through Clerk using approved employee emails, email/password and password recovery. Disable public registration and social sign-in. MFA is deferred.

| Action | Approved User | Admin |
| --- | --- | --- |
| View, create, edit, assign, change status, and copy any order across divisions | Yes | Yes |
| Edit Complete or Voided orders without reopening | Yes | Yes |
| Read Activity Log, print orders, view/download attachments | Yes | Yes |
| Upload/delete order attachments | When assigned | Any order |
| Send SO Email or delete an order | Original creator only | Any order |
| Read/post comments | Yes | Yes |
| Edit/delete comments | Own comments | Anyone's comments |
| View/download price books; view both calendars | Yes | Yes |
| Replace price books; manage calendar entries and categories | No | Yes |
| Generate/download reports | No | Yes |
| Invite/deactivate users, change roles, manage dropdown choices and restore orders | No | Yes |

Use User and Admin roles. Deactivation preserves authorship and history. Employee records are separate from login accounts so calendar entries can include employees without access.

## Initial dropdown choices — confirmed October 6, 2026

Use these starting choices in the listed order. They are available options, not automatically selected field values. Admins can add choices and remove/deactivate them from future selections while preserving existing order values and history.

| Field | Initial choices |
| --- | --- |
| Division | Oklahoma City; Dallas/Fort Worth; Houston; San Antonio; Phoenix; Cleveland; Corporate |
| Terms | COD; Credit Card; Net 30; No Charge |
| Freight-Shipping | CPU; FOB Delivered; Freight Collect; Prepaid + Add; NA |
| Job Type | CartWipes; CartWorks; CNP; Hand Baskets; Online Order; Parts; Unarco; Used Carts; Other |

The supplied Job Type list has no Service or Maint/Service choice. Do not silently add one or infer a replacement trigger for automatically expanding Service and Labor; that trigger remains to be clarified. The section can still be expanded manually.

Status uses a color-coded box like Monday.com rather than a native select dropdown in the order form. Clicking the box exposes the five agreed status choices. Pair colors with readable status labels. The initial wireframe colors are proposals pending styling review. List filter controls are separate from the form's status editor.

## Orders and persistence

Admin-only custom field deletion is available in addition to deactivation. Deactivation preserves saved values/history. Deletion permanently removes the custom field and its current saved values; show the affected-order count and obtain explicit confirmation before deletion, particularly when values exist. Core fields necessary for app behavior cannot be deleted. Preserve immutable audit history; precise historical rendering and deletion mechanics must be specified before implementation. Field deletion is separate from 30-day order Trash.

October 7 scope addition approved by Kent: admins can add optional custom sales-order fields, select their input type, choose a form section and arrange their position/order, preview and save the layout, and deactivate fields while preserving saved values/history. Initial types: text, long text, number, currency, date, time, dropdown, checkbox and employee selection. Core fields retain required business behavior. Custom fields do not automatically change calculations, reports or the fixed SO email template. Precise placement controls, schema/version handling, type changes, validation, copy behavior and print/export inclusion need definition before implementation. This is a configurable-form extension, not authorization for a general report builder.

- Name is free text and the only required field for ordinary saving. The bottom Mark Complete/Mark Voided buttons require entered Closed Out By and Closed Out Date; choosing Complete/Voided in Status supplies the signed-in employee and today's America/Chicago date automatically. Whitespace-only required text does not satisfy manual validation. Store number and SO number are separate fields.
- Default status: In Progress. Statuses: Pending, In Progress, Expedite, Complete, Voided.
- Sales Orders shows Pending, In Progress and Expedite. Completed Sales Orders shows Complete and Voided. Changing status changes view membership without copying the order record.
- All approved users may edit terminal-status orders without reopening them. Editing alone does not alter status.
- Autosave after a brief pause or field exit, with Saving/Saved/Couldn't save feedback. First persistence requires Name. Keep unsaved input on failure.
- Different-field concurrent edits can save independently. Same-field competing edits show a conflict rather than silently overwriting. Apply equivalent protection to repeatable item data.
- Date Entered defaults automatically on first save, remains editable and is the report date basis. Keep immutable creation timestamp separately.
- October 8: clicking an editable date field opens an in-app calendar to choose the date. Use shared behavior across supported browsers, including employees who do not use Chrome. Automatically recorded completion/void timestamps remain read-only.
- Use America/Chicago for Date Entered defaults, today on copies, and inclusive report date boundaries. Audit-display time zone remains undecided; timed calendar events continue to use event-location time zones.
- Submitted By is the immutable original creator. Salesperson and technician fields remain free text. Assigned To selects active app users and supports multiple people.
- Each employee can be assigned only once per order. Assigned employees are removed from the available employee dropdown; removing an assignment makes that employee available again if still active. Enforce uniqueness server-side as well as in the interface.
- Monday Item ID has no company-facing function and is omitted from the form. The application still needs its own stable internal order ID, separate from SO Number. Keep an external Monday item reference only if needed for an explicitly approved migration/integration; no such import is authorized now.
- Division starts blank on new and copied orders.
- Start with three item rows; users can add more. Preserve quantity, description and unit price for each row.
- Order total is the sum of quantity times unit price, plus labor, travel and other applicable charges. Do not equate order value with money received.
- Labor Price and Travel Price are manually entered amounts, not automatically derived from technician hours or miles. Their existing Monday source type is text; this does not establish a final application money-input format.
- Hours Worked is automatically calculated from Time In and Time Out, separately from manual Labor Price and Travel Price. October 16 rules approved by Kent: blank until both valid times are present; subtract Time In from Time Out; an earlier Time Out means overnight; equal times mean zero hours. Latest display correction: show exact hours and minutes (for example, 8h 10m), superseding decimal hours. It is a read-only derived value and does not calculate prices or combine Multiple Day Hours.
- Preserve blank optional amounts in form/email; use zero for missing optional amounts only when calculating totals. Use decimal arithmetic, round each calculated charge to cents, then sum rounded charges. The decimal tie-breaking mode still needs definition.
- Complete automatically fills Completed By/Completion Date. Returning to an active status clears current completion fields but preserves history.
- Voided automatically fills Voided By/Voided Date, with optional reason. Returning to an active status clears current void details but preserves history.
- Complete to Voided clears current completion details and records void details. Voided to Complete clears current void details and records completion details. Both events remain in history.
- Put Mark Complete and Mark Voided below all fields in Completion. These buttons require entered Closed Out By and Closed Out Date. The Status menu is a quick-close path: the server records the authenticated employee name and today's America/Chicago date into those fields, then closes the same order. Both paths move it into Completed Sales Orders and retain notes. Quick voiding preserves an entered optional void reason. Automatic completion/void actor/time metadata remains separate; quick-close requests use the same conflict and repeat-submission protection as order saves. This latest clarification supersedes requiring manually entered closeout details from the Status menu.
- Omit the legacy Voided checkbox from the new form and application workflow. Status supplies Complete/Voided view membership. Preserve the original checkbox in the source inventory only for any later approved historical mapping.
- One company-wide sequence, generated safely with uniqueness enforced. Deleted numbers are never reused. Reserve a higher live range than Monday; choose exact start later. Test numbering is separate.
- Clicking New Order immediately allocates and populates a new SO Number, before Name is entered. This supersedes the earlier first-save numbering timing. Name remains required to save the order details. Allocate/reserve the number safely on the server; do not reuse abandoned allocations or promise gapless numbering.

## Copies and deletion

Latest October 12 list-action correction: on Completed Sales Orders, selection/deletion is admin-only and bulk copying is unavailable, including for admins. Active Sales Orders retains approved-user copy and creator/admin deletion. Result panels use Dismiss. This changes list controls only; controls and permissions inside an opened order remain unchanged. Server checks use current status, so a newly closed order cannot bypass completed-list restrictions.

October 12 approved addition: both Sales Orders and Completed Sales Orders support row selection, select-all-displayed, Copy Selected, Move Selected to Trash and Clear Selection, retaining the in-order controls. Copy permissions and resets are unchanged. Deletion remains creator/admin-only and uses one in-app confirmation before the same 30-day Trash operation. Filters clear selection; hidden orders are never included. Show per-order outcomes and preserve failed copy attempts for safe retries. List copying uses latest saved source values, excluding unsaved edits in other tabs.

Copies get a new number, current Date Entered, copying user as creator, In Progress status and reset completion/void details. Assigned To, Division, Purchase Order and Scheduled Job Date start blank. Other form details and items carry over. Files, comments and history stay with the original; the copy has its own creation history. No assignment email is generated.

Only original creator/admin may delete an order. It moves to admin-only Trash for 30 days, hidden from regular views and reports. Admins can restore during retention. Cleanup permanently removes expired records and files while retaining a minimal audit entry: order number, creator, deleter, deletion time and purge time. Exact restoration and cleanup mechanics must be documented before implementation.

Restoration retains the order's previous status and assignments. Flag assigned users who are now inactive. Do not silently remove or reactivate those users. Restored-file availability, notification behavior, and cleanup retry mechanics still need definition.

## Notifications, comments and audit

- Assignment generates a bell notification, never an email.
- Order field changes and file uploads/deletions notify all other active users; exclude the actor.
- New comments notify active assignees and explicitly mentioned active users only; exclude the actor. Mentioned users receive one mention alert instead of a duplicate general comment alert.
- Group nearby edits into one bell notification while logging each saved change.
- October 8: use rolling 60-second grouping for unread edits to the same order by the same actor. Newly assigned users receive a distinct assignment alert. Retain notifications until an explicit cleanup policy is agreed; reading an alert starts a fresh group for later edits.
- Comments support mentions of active users. Mention recipients get targeted bell notifications without email and without duplicate general comment alerts.
- Bell has unread count and mark-all-as-read.
- All approved users can view read-only order history; admins cannot alter it. Record actor, time, changed fields and previous/new values, status and assignment changes, file actions, comment actions and email sends.
- Comments show author/time and edited indicator. Users edit/delete their own; admins may act on others. Preserve original authorship, text and revisions in audit.
- Deleting an attachment/comment is permanent and cannot be restored. Keep file name and deletion metadata, not deleted file bytes; deleted comment text remains in audit. The 30-day Trash is for whole orders only.

## Sales-order email and printing

Only creator/admin can click Send SO Email. Send immediately without preview/confirmation to every current assignee. Disable if no recipients. Wait for pending autosaves before capturing sent values. Record sender, time, recipients, send outcome; distinguish provider acceptance from delivery and safely retry failures without duplicating successful sends. Show acceptance/success toast or failure/partial-failure feedback.

Kent requested a brief confetti effect with the success toast. Celebrate only confirmed provider acceptance, never an attempted or failed request; honor reduced-motion preferences. During initial Resend testing, development delivery is restricted to kent@cartsandparts.com. A retry sends the original saved snapshot/recipients and rechecks actor approval, recipient approval and allowlist; it does not silently capture newer form changes.

Use an explicit field selection; adding form fields must not expand email content automatically. Preserve blank labels and all item rows, including additional/unused rows. Do not attach uploaded files or include item/labor/travel prices.

October 8, latest correction: NTE is free text, superseding the earlier numeric-input request; do not enforce number or decimal formatting. Its business calculation/enforcement remains undefined. Email uses compact, consecutive label/value lines without per-field padding, based on the supplied current order-email PDF. Aim for one US Letter page for ordinary three-item orders; preserve content and allow overflow for long notes or additional items rather than truncating or shrinking it excessively.

Subject: SALES ORDER: [SO number].
Body fields, in current grouping:
- Date Entered, Division, Purchase Order, Scheduled Job Date.
- Salesman, Job Type, Priority, Terms, NTE, Price Level, Freight-Shipping, Miles.
- Invoice To, invoice address/city/state/ZIP, Invoice Contact, Invoice Phone.
- Store Name, Store Number, Store Address/City/State/ZIP, Store Contact, Store Phone, Email.
- Description of Service; each item's quantity and description.
- Labor Description, Travel Description, AM Description.
- SO Additional Info, Submitted By.

Reference: user-provided SALES ORDER_email PDF reviewed October 5, 2026. The Gmail print header/footer is not part of the application template.

All users can print a clean layout with the same selected fields and blanks, or use browser Save as PDF. This single-order print feature is distinct from admin-only reports.

## Calendars

Both calendars are visible to every approved user across locations. Only admins add/edit/delete entries; changes are audited. Calendar is for manually entered management schedules; Scheduled Job Date never generates an event. Time off is informational, with no request/approval, accrual or balances.

Support Month (default), Week and Day, timed and all-day entries, multiple-day events and recurrence. Admins can change/delete one occurrence or entire series. Timed events display in event location's time zone with clear label; all-day dates do not shift by viewer time zone.

Time Off/Birthday Calendar categories: Time Off, Birthday, Work Anniversary, Holiday. Distinct colors and labels. Admins can add/rename/deactivate categories, preserving existing entries.

October 12 approved calendar refinement: both calendars have a People filter supporting one or multiple employees, removable selected-person chips and Clear Filters (returns to all people). Management bars use a consistent admin-editable color per person; multiple-person events use the primary person's color while showing everyone in details. Events without a person use a neutral color. Employee calendar bars use category colors: teal Time Off, purple Birthday, orange Work Anniversary, and a distinct Holiday color. Keep names/titles visible so color is never the only identifier. These colors do not introduce management-calendar categories. Location filtering remains undecided.

## Price books and reports

Yellow, Blue and White retain only the current PDF. Admin replacements remove old bytes after new upload succeeds; log actor/time. Use Yellow/Blue/White tabs with one selected book displayed inside the app, including page navigation and zoom. Viewing does not automatically download a file or open a separate browser tab. Download remains a separate option for all approved users. This supersedes the earlier new-tab/card design.

View Book opens an in-app viewer overlay with a page selector and previous/next controls. Only admins see Replace PDF; enforce administrator authorization on replacement requests regardless of UI visibility.

Each book has an admin-editable edition date, displayed as month/year beside the page count (for example, September 2026). This is separate from the automatic upload/replacement timestamp; changing the edition date does not replace or modify the PDF. Audit edition-date changes and enforce admin permissions server-side.

Retain original uploaded PDF bytes without compression or conversion into low-resolution page images. The production viewer renders the original PDF at a resolution suitable for screen and zoom; Download returns the original file. Compressed page images in the planning mockup are previews only, not the production storage/viewing approach.

Admin-only reports:
1. Sales by date range.
2. Orders containing selected products within date range.
3. Orders by invoiced customer within date range.

October 7 report correction: Product reports search product numbers or words in product titles and aggregate quantity sold and item sales by matching product. The primary product summary excludes unrelated items and labor/travel. Any whole-order value remains separately labeled supporting detail. Customer reports show a customer sales total for the selected date range plus the matching orders. Preserve Date Entered and status exclusions. Before implementation, define stable product-number mapping and grouping for free-text item descriptions without silently adding a required catalog or a new entry field.

October 7 search references supplied by Kent: CW2 is the cartWipes CLEAN Refill Kit product number. The webstore screenshot displays cartWipes CLEAN Refill Kit with a longer descriptive identifier rather than CW2. WH515PO is shown as 5 x 1.25 Poly Shopping Cart Wheel, with a displayed identifier containing a leading # and trailing asterisk. Treat screenshots as examples of product wording, not pricing rules or imported orders. When implementing product search, review actual item wording in the Monday.com Sales Orders board through read-only access to understand employee queries. Review code/title variants, spacing and punctuation before defining matching and grouping. Possible queries to verify include CW2, cartWipes, refill kit, WH515PO, 5 inch and shopping cart wheel. Do not assume synonym matching or map all 5-inch wheels to WH515PO without verification. This future read-only review does not authorize migration or changes to Monday.

Use inclusive selected Date Entered dates. Order Status defaults to All Orders (Pending, In Progress, Expedite and Complete); Open Orders includes Pending, In Progress and Expedite; Completed Orders includes Complete only. Always exclude Voided from results and totals, and exclude Trash. Apply this filter to every report type and Excel/CSV/PDF download, and state the selected scope in results and exports. Product Description and Invoice To are free text with case-insensitive contains filters. Product report labels Matching Product Total and Full Order Total separately; count each order once in full-order aggregation even with several matching items. Matching Product Total is the matching items' quantity times unit price, not unrelated labor/travel/charges. Provide Excel, CSV and PDF exports, protect spreadsheet exports from formula injection.

## Validation before release

Verify permissions server-side, autosave/failure/conflicts, numbering concurrency, copies/resets, status metadata, notification grouping/mentions, email snapshots/retries, file retention/deletion, Trash expiry/restore, recurrence/time zones, printing and known report totals. Agree on field mapping and unresolved definitions before application implementation. No production launch, purchases, Monday changes or historical migration are authorized by this document.
# Employee names — October 8 clarification

Collect employee first and last names during invited signup and display their combined name in assignment choices and selected assignees. Existing accounts without names need their profile completed; do not infer names from email addresses. Authentication and approved-user access remain separate. Current implementation copies a Clerk profile name into the application's empty display name on approved access; Clerk signup name configuration still needs verification.

October 8: Submitted By displays the original creator's employee name (email fallback only when no name is available); editing by another employee does not change creator identity. Approved users can read dashboard activity across saved orders and separate history for each order. Both are read-only views of the same audit records.

October 8 refinement: dashboard activity is behind a View All Activity link in the top navigation; it is not displayed on login. Autosave waits for a three-second pause in changes. Moving between fields does not force a save; Save now stays immediate. Related consecutive ordinary edits by one actor to one order within one minute display as a summary from original to final values. Status and assignment events stay distinct; immutable audit records are retained.

October 8: Resend is now the chosen email provider; configuration and end-to-end delivery are next. Until setup, show creator/admin a disabled Send SO Email placeholder beside employee assignment with Email setup pending. Preserve the selected-field, recipient and permission rules above.

October 10: Billing and Store Information includes a Same as Invoice checkbox. Checking copies Invoice To, Address, City, State, ZIP and Phone into the corresponding Store fields, including blanks and replacing prior values. It is a one-time copy; both sets remain editable. Editing a mapped field clears the checkmark; unchecking preserves values. Contact names and Store Number are excluded. Checkbox state is not persisted; copied values use normal autosave and conflict protection.

October 10 email formatting: insert one blank line before Invoice To, Store Name and Description of Service. Omit only completely unused product item rows (quantity, description and unit price all blank/whitespace). Keep all other selected blank fields. Include partially entered product rows and zero quantities, preserving original item numbers; prices remain excluded from email.

Price Books implementation note (October 12): initial/replacement files are PDF only with the existing 20 MB storage limit. Invalid, encrypted or unreadable PDFs are rejected before publication. Current validation permits 1–2000 pages. Existing books remain current until verified replacement; only current files are exposed. Edition month/year is independently admin-editable; uploader/time and edition/replacement events are audited. Local cleanup retries are admin-only; hosted cleanup scheduling remains a release prerequisite.

October 12 filter refinement: both calendars show selected people as visible chips outside the dropdown, with a named remove button for each. Clear Filters removes all selections and returns to all people. Removing the final chip also returns to all people. The separate All People button is removed.

October 13 report calculation decisions: Kent approved grouping product rows by their full saved description, ignoring capitalization and extra spaces, with no inferred aliases/catalog. Use decimal round-half-up on each calculated charge before summing. For this first report milestone, Order Subtotal = repeatable item quantities × unit prices + manually entered Labor Price + Travel Price. Exclude Freight, NTE, AM and specialized price fields until their calculation roles are clarified. This is a subtotal, not final invoiced revenue or payment received. Invalid nonblank numeric prices must be flagged and affected totals withheld.

October 13 product-search refinement: Kent approved comma-separated OR matching (either term). Product reports match any nonempty comma-separated term; whitespace/capitalization are ignored during matching so handbaskets and hand baskets both work. Each matching item and each matching order subtotal is counted once even if multiple terms match. Grouping still uses full saved descriptions; no product-code aliases are inferred. Customer contains searches retain literal commas. Screen and export metadata explain the matching rule.

October 13 calendar people refinement approved: event editors provide Select or add person with saved-name suggestions and selected-person chips. Admins can add arbitrary calendar names without provisioning login accounts. New names receive an automatic persistent color, editable in Calendar Settings. Normalize case/repeated spaces to reuse names; serialize concurrent name creation and prevent duplicate names through settings. Inactive names must be reactivated explicitly. Existing people/events remain; new login accounts no longer create calendar people automatically. Management bars use primary-person colors and the legend shows people represented in the displayed events. Employee bars retain category colors. All approved users may still view; admins alone maintain calendars.

October 14 calendar person deletion approved and implemented: admins can permanently delete a saved name from Calendar Settings → Edit Person on either calendar, retaining Active/Inactive. The shared directory removal affects both calendars. Sole-person events/series are deleted; shared events remain with other people and the next remaining primary person. Recurring exceptions follow the same rule; surviving shared exceptions of a deleted sole-person series are retained as independent events. Existing deleted events remain deleted. Immutable audit retains original name/color and before/after event data; login accounts are unaffected. App confirmation shows affected saved event/series counts and requires renewed review if any referenced record changes.

October 15 background order-list updates: Sales Orders and Completed Sales Orders check for fresh saved data approximately every 15 seconds while visible and online, and when returning to the tab or reconnecting. Merge data without a full browser reload, preserving filters, selections and scroll. Pause during bulk actions and delete confirmation. This does not poll or replace an open order editor's unsaved values.

October 15 dropdown settings implemented: admins manage Terms, Freight-Shipping, Job Type and Division through add/deactivate/reactivate. Choices are stored in PostgreSQL; labels remain immutable and new choices append. Duplicate comparison ignores capitalization and repeated whitespace. Deactivation never rewrites saved orders, copies, reports or history. An existing unavailable value remains displayed and can be retained; newly selecting an inactive/unknown value is rejected server-side, including stale forms. Priority, Price Level, Status and custom field definitions are separate work.

October 15 dropdown ordering: admins can move active choices up/down within each supported field. The persisted order applies to all users' dropdowns when opened/reloaded. Skip inactive choices when moving, disable first/last boundary controls, preserve labels and existing order values, and audit movements. Reject stale/repeated requests rather than applying a second unintended movement.

October 15 User Management: group Admins above Users. Alphabetize by surname where available using the last word of the stored display name, with email fallback. Preserve existing permission, active/inactive, invitation and deletion behavior.

October 15 comments implemented: Updates tab supports plain-text comments and explicit active-user mentions. Only new comments generate bell alerts: mentioned users receive a distinct mention alert instead of a duplicate general alert; active assignees except the actor receive the general comment alert. Unassigned employees receive no general comment alert; explicit mentions retain their targeted alert. Kent approved audit-only edits/deletions with no additional bell alerts. Authors/admins edit/delete; immutable order history retains original authorship, text and revisions. Individual deletion has no restore. Comments are retained through order Trash/restore, removed during expired whole-order purge, and excluded from copies.

October 17 Unit Price correction: Kent approved retaining decimal storage for reporting while accepting plain amounts, optional leading dollar signs and correctly grouped thousands commas (126, 126.00, $126.00, $1,260.00). Normalize exactly before persistence, conflict comparison and history; reject words, malformed separators, excessive precision and out-of-range values without rounding/guessing. Quantity keeps its existing six-decimal validation. Show item validation next to the field and keep save-failure feedback in the sticky toolbar, with a Review item errors control. No schema migration or report-calculation change.

October 27 activity time display: show dashboard and individual-order activity in America/Chicago with automatic CST/CDT labels. Preserve stored audit instants and ISO datetime attributes; never apply a fixed offset or rewrite timestamps to match a recalled local time.

October 28 Terms styling approved: selected Terms values in Items and Pricing use a soft yellow background with dark navy text in both themes. Empty selection retains board-blue styling and the dash. Field mapping, choices and persistence stay unchanged.

October 28 status display rename: Pending is displayed as Pending Credit in the order picker, order lists/filters, dashboard, activity history, Trash and report output. Keep canonical saved value Pending and its active/open behavior; no migration or automatic credit approval rule.

October 28 Freight-Shipping choices: remove NA and Freight Collect from new selections (deactivate, retaining historical values), add In-House Delivery, and alphabetize currently active choices. Approved default order: CPU; FOB Delivered; In-House Delivery; Prepaid + Add. Existing admin ordering controls remain available.

October 28 Store Name report approved: fourth report option searches saved Store Name (text_21__1) independently of Invoice To, with case-insensitive contains matching and a required search. Reuse Date Entered, All/Open/Completed, exclusions and subtotal rules. Show matching order details with Store Name and Invoice To, combined Store Order Subtotal, and Excel/CSV/PDF downloads with identical filters.

October 28 Vacation Blackout notices approved and implemented locally: protected Super Admin alone adds/edits/deletes inclusive date ranges with required reasons on the employee calendar. All approved users see labeled shading and reasons regardless of People filters. Notice only: time off remains allowed; birthdays, anniversaries, holidays and management schedules are unchanged. Enforcement remains a possible later feature requiring a separate decision.

October 28 permissions update: only the protected Super Admin may access Dropdown Choices and Add Sales Order Field settings, including adding, reordering, activating/deactivating, editing layout/labels and deleting fields. Ordinary admins retain Trash/User Management and normal order editing, but cannot alter sales order configuration. Existing values and choices remain usable on orders.

October 28 saved-name matching: Invoice Customer and Store Name report searches ignore straight/curly apostrophes, capitalization and repeated whitespace. Do not infer misspellings or aliases, merge customers or change saved labels. Invoice To/Store Name inputs offer optional suggestions from their respective saved names after two characters; free text stays allowed and addresses are not copied automatically. Exclude Trash, Voided and unnamed drafts from suggestions.

October 28 personal suggestions: item Description and Description of Service offer optional suggestions drawn only from the signed-in employee's recorded description changes, including saves on another creator's order. Quantity/price-only edits do not adopt unchanged descriptions. Suggest text still present on saved non-Trash/non-Voided orders; preserve manual entry, exact text, prices and quantities. Invoice To and Store Name remain shared across approved users; Job Type is unchanged.

October 29 Freight text field text772__1 belongs in Service and Labor immediately after In House Refurbs (text5__1). Freight-Shipping dropdown freight__1 remains unchanged. Preserve keys, types and saved order values.
