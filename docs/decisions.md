# Decisions and unresolved details

December 5: Kent authorized moving the apostrophe-insensitive board name search improvement forward from version 2. Prepare and verify a comparison-only SQL change for both boards, counts and pagination; preserve saved names and all production data. No typo matching or other new filters. Production deployment remains separate. See apostrophe-search-2026-12-05.md.

December 3: Kent requested apostrophe-insensitive order-name search be added to the version 2 list, not changed in production now. Record straight/curly apostrophe equivalence while preserving original names and existing case-insensitive partial matching. See version-2-backlog.md, which also tracks pending specialized reporting and attachment permission proposals. Management plans feedback collection through March 2027 before version 2.

December 1: Kent authorized the assignee-only edit notification fix and user-owned notification dismissal/confirmed Clear all. No migration or automatic cleanup of historical alerts is required. Prepare/test against Development only; production orders/files/comments/history must remain untouched. Mention notifications continue even for unassigned recipients. See notification-update-2026-12-01.md.

November 2 approved Service and Labor revision: retire/hide the two controls rather than deleting historical order data; move the existing Miles key to Items and Pricing. Kent explicitly confirmed retaining email price exclusions, with Miles immediately before the items. Core activation state is protected in both directions: preserving an inactive retired core definition is allowed during other layout saves; ordinary settings cannot reactivate it. Coordinate Pilot saved-layout application with the matching email-code release after local review.

November 2: Kent authorized adding Maintenance and Maintenance CM to Job Type. Apply as audited Super Admin configuration, retaining existing entries and their ordering; append missing entries. This does not define special workflow/calculation behavior. Production provisioning must include these choices when transferring approved settings; do not rely solely on historical initial-choice migrations.

October 29 board-release follow-up: Kent reviewed the local implementation and authorized pilot promotion. Release `dpl_Erjauvd89H84kTdBaq8soicXbbRD` is verified/promoted; index migration applied to Pilot. Development test orders remain local. This supersedes the pending-authorization wording in the earlier implementation decision below; initial live launch is still separate.

October 29 approved board paging: 50 records per database request on Sales Orders and Completed Sales Orders; Load More rather than fetching the entire board. Preserve Date Entered/status-change date sorting with creation-time/UUID ties. Full-database Name/SO Number/Status filtering; existing permissions unchanged. Background refresh rebuilds only the loaded page count through bounded cursor requests, commits the result together, and preserves table scroll. Changed filters clear selections; moved/trashed rows cannot leave hidden selections. No production/pilot deployment authorized for this work yet.

October 16 latest Hours Worked display correction: Kent requires exact hours and minutes, replacing the earlier two-decimal display. 7:20 AM–3:30 PM shows 8h 10m; 9:30 PM–3:24 AM shows 5h 54m. Blank/overnight/equal-zero behavior remains unchanged. No minute rounding or price calculation is introduced.

October 16 Hours Worked resolved: Kent approved blank until both times are entered, ordinary subtraction, overnight when Time Out is earlier, zero for equal times, and two decimal places. Implemented as a read-only derived field in Service and Labor, including existing saved layouts. This supersedes older unresolved Hours Worked edge-case notes below; manual labor/travel pricing remains separate.

October 15 custom-field review resolved: Kent approved `custom-fields-milestone.md`. Currency remains available for future fields with flexible input normalization; existing price fields stay unchanged. Approved placement, type-change, copy, print, deactivation, deletion/history and employee-selection rules supersede earlier unresolved custom-field details. Implemented locally; authenticated review pending.

October 14 user deletion now authorized: Super Admin-only permanent login deletion; other admins retain deactivate/reactivate. Company identities and references remain as inactive historical records. Use Clerk deleteUser, with durable local access block before the provider request and retry for uncertain/failed provider deletion. Already-absent Clerk identities count as completed deletion. No ordinary reactivation/reinvite for deleted records; rehiring and permission delegation require later reviewed features. No company orders/files are deleted by user deletion.

October 14 invitations implemented with Clerk's existing application-invitation service, not SO email delivery. New invites grant User access only. Pending intent and audit are persisted before sending; uncertain sends require status review/cancellation rather than automatic retries. `INVITATION_ALLOWED_RECIPIENTS` controls all development invitation sends; Kent supplied augustforum@gmail.com as the test address. No live invitation path is enabled. Existing unapproved Clerk accounts require separate account review rather than invitation-based approval. Hosted APP_URL/live delivery and real invite acceptance still require pilot verification.

October 14: Kent requested a protected Super Admin account so other admins cannot remove his role. User Management protects the existing approved `kent@cartsandparts.com` account from demotion and deactivation, including accidental self changes. The exact approved email identifies this designation; no UI can change it or transfer the designation. A future ownership/email transfer requires a deliberate maintainer change. Other permission rules remain unchanged.

October 11: Kent configured Cloudflare and private development R2 storage, restricted object read/write credentials, and localhost PUT CORS. The approved attachment types are PDF, JPG/JPEG, PNG and WebP, up to 20 MB per file with original quality retained. Public Development URL and Custom Domains still require confirmation as disabled.

October 11 Trash: Kent approved implementing the previously agreed 30-day admin restoration and subsequent whole-order/R2 cleanup. Minimal tombstones retain stable identity/number, creator reference and deletion/purge timestamps; detailed fields, items, email snapshots, files, notifications and history are removed after storage cleanup succeeds. Retention duration for minimal tombstones remains undecided. Deleted-order notification policy remains unresolved; deletion/restoration create history events but no new bell alerts. Existing notifications are hidden during Trash and resume after restoration. Daily hosted cleanup is configured in source but is not running locally and requires CRON_SECRET plus an authorized Vercel deployment. No live database/storage target is enabled.

## Agreed decisions — October 5, 2026

| Decision | Reason / effect |
| --- | --- |
| Plan workflows, permissions, screens and styling before application code | Build a coherent system and review mockups first |
| Next.js App Router, TypeScript, Tailwind, shadcn/ui, Vercel | Confirmed framework/UI/hosting direction |
| Clerk, invitation-only email/password, no social sign-in, MFA later | Reduce authentication maintenance; keep password recovery |
| User and Admin; all approved users manage orders across divisions | Match company-wide collaboration |
| Creator/admin-only email send and order deletion | Keep these actions controlled without limiting ordinary edits |
| Assigned-user/admin file upload/deletion; all-user file viewing | Explicit attachment permission exception |
| Complete/Voided are filtered views of the same records | Keep identity, attachments and audit through status changes |
| Only Name required; autosave and conflict protection | Allow interrupted entry without losing work |
| Immutable creator separate from editable Date Entered | Preserve responsibility while supporting backdated reports |
| Three default item rows with more available | Retain familiar starting form and allow larger orders |
| Bell notifications for changes/assignments; only button sends SO email | Avoid automatic assignment emails and notification flooding |
| Fixed email field selection, blanks retained, no attachments | Managers see omitted entries; email deliberately differs from full form |
| 30-day admin Trash for orders; permanent individual file/comment deletion | Recovery for orders without adding individual restore features |
| Manual admin-maintained calendars visible to everyone | Scheduling visibility, not PTO approval or automatic order scheduling |
| Current-only price books, tab selection and in-app PDF viewing | Kent's latest review replaces the cards/new-tab proposal; Download remains separate |
| Admin reports use Date Entered, exclude Voided and Trash | Agreed reporting scope |
| Case-insensitive contains matching on free-text product/customer fields | Support existing entry habits without requiring a catalog |
| Dashboard cards plus active assigned orders; no calendar widgets | Keep landing screen focused |
| Responsive sidebar, light/dark, company logo, blue/orange-yellow accents | Agreed visual direction |

Neon PostgreSQL, Prisma, Resend, Cloudflare R2 and FullCalendar Standard remain proposed integrations pending version/terms/compatibility checks. Planning allowance remains approximately $100/month including contingency when Clerk's free tier suffices; this is not a price guarantee or purchase approval. Historical import/archive/fresh-start decision remains open.

## Required work before implementation

October 7 setup: Kent identified kent@cartsandparts.com as the initial administrator account. Provision this explicit account after verifying its Clerk identity; never promote the first arbitrary login. Recommended bootstrap is a one-time development provisioning command, with ordinary signed-in accounts denied data access until an active approved-user record exists. Prevent demoting/deactivating the last active admin when account administration is implemented. Bootstrap mechanics remain a recommendation pending implementation review.

October 7 database compatibility review: Prisma's current supported-databases documentation confirms Neon PostgreSQL support and describes Prisma 8 PostgreSQL as a release candidate. Stable Prisma 7 is recommended for this business application; Kent is being asked to select the major before installation. No ORM packages or database schema changes have been made. Source: https://www.prisma.io/docs/orm/supported-databases

Kent subsequently selected Prisma 7 stable. Prisma CLI/client/PostgreSQL adapter 7.10.0 are installed and the development connection passed a read-only query. The local schema is prepared but not migrated. This confirms Neon/Prisma choices; Resend, R2 and FullCalendar remain proposed.

October 7 implementation update: the initial-access migration is now applied to the verified development database. Controlled bootstrap matched Kent's verified primary email in Clerk and created the first active Admin record. Subsequent identical bootstrap is a no-op; it cannot change existing permissions or approve another account. Server resources require database approval in addition to authentication. Last-admin removal protection remains required before administration controls are implemented.

Latest October 6 completion correction: Closed Out By and Closed Out Date are required for Complete and Voided, superseding Name-only closeout. Keep ordinary draft saving Name-only. Both bottom-positioned completion buttons move the record into Completed Sales Orders; the status-box path must enforce the same validation. Remove the legacy Voided checkbox from the new workflow. Automatic Completed By/Completion Date and Voided By/Voided Date still record the actor/event independently of these closeout inputs.

October 6 clarification: Monday Item ID is not a company-facing field. Omit it from the order form; retain the application's independent stable internal ID. An external Monday item reference is conditional on a later approved migration/integration. Assigned To must be unique per employee/order, remove selected employees from the available dropdown, and return removed active employees to it. Enforce this on the server as well as in the UI.

October 6, 2026: Kent likes the initial wireframe and confirmed initial Terms, Freight-Shipping and Job Type choices recorded in requirements.md. Admins can add/remove available choices, using the already agreed deactivation rule to preserve old values/history. These option lists supersede sample wireframe choices and source choices for new selections. They do not select a default value automatically. No Service/Maint/Service option appears in the supplied Job Type list, so the automatic Service and Labor expansion trigger needs clarification; manual expansion remains available.

Reference-based inventory: `field-inventory.md` covers the supplied screenshots/email. `monday-field-verification.md` records every column returned for the five relevant boards through read-only metadata access, including dropdown values and formulas. Focus review on field types and controls, not inferred meanings. Kent's latest clarification: AM Description is manual text in the labor inputs; its abbreviation is unknown and the earlier time interpretation is superseded. Labor Price and Travel Price are manually entered. Hours Worked automatically calculates from Time In/Out. Freight-Shipping and Freight are separate columns; calculations must not be inferred.

Kent approved all six supplied recommendations on October 5, 2026: terminal-status transitions clear the opposite current metadata and preserve both historical events; restoration retains prior status/assignments and flags inactive assignees; Date Entered/report boundaries use America/Chicago; optional blank amounts remain blank but contribute zero to totals; decimal charges are rounded to cents before summing. These are confirmed requirements in requirements.md and field-inventory.md, not pending proposals.

- Review the complete returned Monday column inventory and map newly discovered service/part/time/closeout fields, duplicate Miles/WO Additional Info, distinct Freight fields, and legacy dropdown values. Confirm Maint/Service behavior for automatic expansion. Do not drop source fields or silently reinterpret them; fixed email selection remains unchanged.
- Preserve manual Labor Price and Travel Price; do not add rate-based calculation. Resolve remaining total inputs when implementing pricing, without inventing NTE enforcement, tax/discount behavior or AM calculations. Optional blank handling and charge-before-total rounding are agreed; decimal tie-breaking mode remains undefined. Hours Worked edge cases remain to be defined.
- Review wireframes for screens in screens.md and styled light/dark mockups.
- October 27: activity logs display America/Chicago with automatic CST/CDT adjustment. Stored audit instants stay unchanged; calendar timed events retain event-location time zones.
- Define restored-file availability, notification behavior, and inactive-assignee flag presentation for orders restored from Trash. Previous status/assignments are retained.
- Resolve whether extra item rows may be removed and whether default blank three rows must always remain.
- Confirm other copied job-specific fields/notes beyond the explicitly agreed reset list.
- Define first-admin provisioning and protect against accidentally removing the last administrator.
- Define upload types/sizes/storage limits, preview behavior and cleanup retry handling.
- October 8: Kent approved rolling 60-second same-order/same-actor edit grouping, distinct new-assignee alerts and retention until a cleanup policy is agreed. Deletion/restoration notifications and treatment of comment edits/deletions remain unresolved.
- Confirm recurrence patterns, exceptions and daylight-saving behavior; People filters were approved October 12. Location filtering remains undecided.
- Specify report columns, totals/blank-data presentation, sorting and download layouts.
- Confirm sender/reply-to/domain for email and failure/retry handling; no provider purchases authorized.
- Define search punctuation/spacing treatment and assignment-column sorting where multiple users exist.
- Define list pagination and direct-link behavior for order panels.
- Decide company ownership/administrator access for repository and service accounts; verify current repository visibility before putting company data in it.

## Before pilot/live launch

- Pick higher production SO starting number with headroom above Monday; use independent test numbering.
- Decide official system of record during concurrent pilot and Monday operation.
- Decide historical migration and retention/export strategy; preserve actual files and associations if required.
- Confirm deployment environments, backups/restore procedures and audit retention beyond order Trash.
- Complete permission, workflow, concurrency, email, reporting and restoration verification.
- Obtain explicit live-launch authorization.

October 8: Kent approved Resend as the email provider. Setup is next; sender, reply-to and development recipient allowlist remain undecided. For now Kent requested only a disabled Send SO Email placeholder beside employee assignment.

These unresolved details are not reasons to revisit already confirmed requirements. Record later decisions here and update requirements/screens consistently.

Final October 8 clarification: Kent wants two closeout paths. Status → Complete/Voided is a quick close, generating the signed-in employee's name and today's closeout date on the server. The bottom Mark Complete/Mark Voided buttons require entered name/date and allow notes or optional void reason to be entered first. This supersedes the immediately preceding requirement that the status-menu path also require manual inputs. Notes stay with the order; quick void preserves the entered reason. Existing return-to-active/terminal-transition rules for current automatic metadata and history remain unchanged. NTE remains free text.

Latest October 8 closeout/NTE correction: Kent reversed the numeric NTE request; restore free text. Closed Out By and Closed Out Date remain editable required inputs for both terminal statuses through either entry point. Neither is auto-filled by changing status. Automatic Completed By/Completion Date and Voided By/Voided Date remain independent records in a clearly separated section. Missing-closeout feedback belongs beside the required fields with a dismiss X and must not block further typing as a save conflict.

October 8 email-format/NTE correction: Kent confirmed NTE should be a numeric field without mandatory two-decimal formatting. Use compact consecutive label/value lines in SO emails, matching the provided current-email reference and targeting US Letter printing. Preserve blanks/all item rows; long content may overflow rather than being truncated. No NTE calculation or cap-enforcement rule is inferred.

October 8 Resend setup update: Kent supplied RESEND_API_KEY locally and confirmed his Resend account email as kent@cartsandparts.com. Development uses onboarding@resend.dev and a server-enforced exact recipient allowlist for that address. Other assignees are rejected rather than redirected. The disabled placeholder is superseded by functional development sending. Company-domain sender, reply-to and signed delivery callbacks remain unresolved before broader pilot/live delivery. Durable retries reuse the immutable email and provider idempotency key within a conservative 23-hour window; older uncertain attempts require provider review.

Deferred management-calendar roster (October 12): Kent confirmed the main Calendar is primarily for management schedules and should use only a selected subset of employees, with no color legend for every app user. The roster is not yet known. Defer implementation until Kent supplies the people; confirm how this subset applies to event selection and filtering then. Do not alter the employee calendar or existing events as part of this deferred request.

October 13 reports decisions resolved: Kent approved grouping full saved descriptions ignoring case/extra spaces and decimal half-up charge rounding. Kent approved the initial clearly labeled subtotal using repeatable items plus Labor Price and Travel Price; freight/NTE/AM/specialized prices remain excluded pending definitions. Remaining report work: review on-screen columns/layout, implement and verify Excel/CSV/PDF exports, and confirm any future catalog aliases. A read-only sample of 30 Monday Sales Orders item-description columns showed both short product codes and varied service narratives. No source records imported or changed; no automatic equivalence was inferred from descriptive variants.

October 13 update to deferred management roster: Kent approved adding arbitrary saved calendar names directly from event editing instead of maintaining an employee list first. Calendar people remain a separate directory with colors and filters. New app logins no longer auto-populate this directory; preserve existing records and events. Main-calendar legend now follows people represented by displayed occurrences. No roster-based access restrictions are introduced.

October 15 dropdown implementation: immutable labels and additive choices preserve text-valued historical mappings. Admin deactivation/reactivation controls future selection; no hard delete or bulk relabeling. Order save validation serializes with settings changes and permits unchanged historical choices. No defaults are automatically selected.

October 15 approved dropdown ordering: provide Move Up/Move Down controls for active choices in all four supported fields. Ordering is persisted for everyone and audited; no labels or saved order values change. Inactive entries are skipped by the controls.

October 15 comments notification decision resolved: Kent approved new-comment bell alerts only; edits/deletions generate audit records but no new bell alert. Mention recipients receive a distinct alert without a duplicate general comment alert. No comment emails.
October 15 comment-recipient correction: general new-comment bell alerts go only to active order assignees, excluding the actor. Explicit active-user mentions retain targeted alerts even when unassigned. No duplicate general/mention alerts. No change to field/file notification rules.

October 17 Unit Price correction: Kent approved retaining decimal storage for reporting while accepting plain amounts, optional leading dollar signs and correctly grouped thousands commas (126, 126.00, $126.00, $1,260.00). Normalize exactly before persistence, conflict comparison and history; reject words, malformed separators, excessive precision and out-of-range values without rounding/guessing. Quantity keeps its existing six-decimal validation. Show item validation next to the field and keep save-failure feedback in the sticky toolbar, with a Review item errors control. No schema migration or report-calculation change.

October 20: Kent authorized Daryl's report status filter. All Orders includes Pending/In Progress/Expedite/Complete; Open Orders includes Pending/In Progress/Expedite; Completed Orders includes Complete only. Voided and Trash remain excluded in every scope.

October 28: Kent requested Pending Credit as the shorter display label for Pending Credit Check. Preserve Pending as the underlying status so orders/filtering/report eligibility/closeout rules require no migration.

October 28 Freight-Shipping configuration is a database setting update, not a schema migration: deactivate NA/Freight Collect; add or reactivate In-House Delivery; alphabetize active choices without altering saved order fields. Other active administrator-added choices are retained and sorted.

October 28: Kent confirmed Store Name should behave like Invoice Customer reporting, using saved text_21__1 rather than invoice identity. No inferred customer/store aliases, grouping catalog or schema changes.

October 28: Start with notice-only vacation blackouts, not request enforcement. Store separate vacation-blackout CalendarEntry records and immutable CalendarAudit actions; use date-only inclusive bounds and optimistic revisions. No schema migration or automatic Thanksgiving dates. Future enforcement can reuse ranges after explicit approval.

October 28: Kent/team requested Super Admin-only sales order dropdown and field administration for the time being. This supersedes earlier Admin permissions for those two configuration areas; no delegation controls added. Calendar settings and other administrative permissions are unchanged.

October 28 Kent approved apostrophe-insensitive customer/store reports and existing-name entry suggestions without a supplied store list. Keep actual saved spelling and free-text entry. Suggest up to ten names from saved non-Trash/non-Voided orders; no fuzzy matches or catalog introduced. No schema migration.

October 28 Kent approved personal suggestions for item descriptions and Description of Service only. Reuse immutable actor-scoped order save history instead of browser storage or a new personal-history table. Creator/assignee identity is not a substitute for actual recorded text changes. Exclude superseded text no longer present on its source order. Existing Invoice To/Store Name suggestions stay shared. No schema migration.

October 29 field placement correction: core-field sections remain protected in ordinary Administration. Use narrowly scoped, explicitly targeted scripts/move-freight-field.ts for the approved Freight relocation, with current Super Admin authorization, layout lock/version check and audit. No order/schema changes.
