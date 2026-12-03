# Production setup command security

Fix SonarCloud typescript:S4036 in configure-production-vercel.ts by removing cmd.exe, npx and shell execution. Run the current Node executable with an absolute, realpath-resolved Vercel CLI entry and separate argument array; explicitly disable shell processing. The operator must set VERCEL_CLI_DIRECTORY to a trusted installed vercel 64.5.0 package directory. Validate name/version/bin metadata and ensure the resolved entry stays inside that package. This validates package selection, not package authenticity; install from the approved npm source and protect the selected directory from untrusted modification.

Future setup use only (do not rerun against an already configured production project merely to verify this fix):

```powershell
npm install --prefix .recovery-tools/vercel-cli --no-save --ignore-scripts vercel@64.5.0
$env:VERCEL_CLI_DIRECTORY = (Resolve-Path .recovery-tools/vercel-cli/node_modules/vercel).Path
npx --offline tsx scripts/configure-production-vercel.ts
```

The ignored .recovery-tools directory keeps this maintenance CLI out of application dependencies and deploy uploads. Existing production-target/account/variable guards and secret stdin handling are unchanged. Tests use temporary synthetic CLI files and an empty PATH, never import/execute the production setup routine or read production credentials. No production deployment, migration or configuration update is needed. SonarCloud verification requires publishing the source change.

Verification: all 72 unit tests, targeted ESLint, TypeScript and Next 16.4.6 production build passed. A read-only --version probe of the already-installed Vercel 64.5.0 package passed with an empty PATH. Argument round-trip tests cover spaces and shell metacharacters; invalid/missing paths, incorrect package metadata/version/bin and NUL arguments fail closed. No production credentials were needed for these command tests; configure-production-vercel.ts itself was not executed. Hosted quality-gate verification follows publication.
