# Backup capacity review — December 17, 2026

Kent authorized investigation, backup improvements, a fresh verified production copy and an isolated restoration drill. Implementation plan: reproduce capture/transfer limits; use bounded-memory encrypted archive records and Dropbox chunked upload sessions; preserve legacy archive restoration and guarded 30-day retention. Test corruption/wrong-key rejection, archive compatibility, multi-chunk offsets/conflicts/checksum failures and retention guards before live verification. No application deployment or order mutations are needed. Preserve all existing archives during this maintenance verification.

Initial read-only inspection requested by Kent. At the inspection stage, no files were deleted, workflow runs triggered, production records changed or backup configuration modified. Authorized maintenance results follow below.

Dropbox's signed-in subscription page reports Plus, 2 TB total, 84.8 GB used and approximately 1.9 TB unused. Account storage capacity is ample.

Complete connector listing of `/Apps/Carts and Parts Operations Backups` returned 82 archives with no remaining page: production 23 files / 1,214,586,960 bytes; pilot 30 / 468,112,383 bytes; development 29 / 417,438,939 bytes. Total 2,100,138,282 bytes.

Latest production archive is `production-3f98b318940b17c2de48d48d.cnpbackup`, 148,457,829 bytes (141.58 MiB), uploaded December 16 at 05:04:41 UTC (December 15 at 11:04 PM Central). Matching successful workflow run: https://github.com/KentHefley/carts-and-parts-operations/actions/runs/49723140541 . The next run, https://github.com/KentHefley/carts-and-parts-operations/actions/runs/49895283847 , started December 16 at 20:18:46 UTC and failed. Its log only reports the generic daily backup failure; underlying child stderr is suppressed by the runner. Exact failure cause remains unproven.

Current uploader rejects archives at 150 MiB (157,286,400 bytes), leaving the last successful archive only 8,828,571 bytes below the threshold. Current backup capture rejects raw file totals over 250 MiB. A production read-only aggregate found 238 READY attachments / 206,722,244 bytes plus three READY price book files / 181,476 bytes: total 206,903,720 bytes (197.32 MiB), below the raw cap. Increased archive size is a likely failure cause, but the generic log does not prove it.

Existing daily workflows use `--cleanup`, which deletes matching archives older than 30 elapsed days for that environment only after a newly uploaded copy is downloaded and identity/revision/checksum verified. Failure prevents cleanup. Production archives are not yet 30 days old. Deleting older archives frees account storage but does not resolve per-archive upload or capture limits.

Recommended urgent maintenance: diagnose the failed capture/transfer without exposing credentials or modifying production data; support larger archives with appropriate bounded/streaming capture and Dropbox upload sessions; retain encryption, separate recovery key, download verification and guarded retention. Verify a fresh production backup and recovery compatibility after the reviewed repair. This review does not authorize a code release or deletion.

## Authorized maintenance completed

Fresh capture reproduced the upload-size rejection: a 172,118,759-byte legacy archive exceeded the old 150 MiB guard. Implemented streamed format-2 capture/restoration with legacy compatibility and sequential Dropbox upload sessions. Fourteen focused tests, targeted lint, TypeScript and the production build passed. Uploaded/download-verified a new format-2 production copy, then verified an isolated restore of all 25 tables, 241 files and 238 attachment/order associations. Temporary recovery database, R2 objects and decoded local records were removed; independent read-only cleanup check passed.

Backup-only fix committed/pushed as `c32962b`. Production hosted verification run https://github.com/KentHefley/carts-and-parts-operations/actions/runs/50071501294 succeeded on that commit, creating/download-verifying `production-cf3083bf7dc1ad457a0edb62.cnpbackup` (172,123,894 bytes) with zero expired archives deleted. Daily schedules use the updated code. Production orders and application release were not changed. Existing recovery key and 30-day retention policy remain. See `backup-restoration.md` for new explicit capacity bounds and recovery procedure.
