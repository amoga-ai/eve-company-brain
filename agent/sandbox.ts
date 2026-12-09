import { installCodeTooling } from "eve/extensions/code/sandbox";
import { defineSandbox } from "eve/sandbox";
import { JustBashSandbox } from "eve/sandbox/just-bash";
import { VercelSandbox } from "eve/sandbox/vercel";

// `vercel env pull` writes VERCEL=1 into .env.local, so also rule out local development.
const deployed = process.env.VERCEL === "1" && process.env.VERCEL_ENV !== "development";

export const environment = deployed
  ? VercelSandbox.environment({ prepare: (sandbox) => installCodeTooling(sandbox) })
  : JustBashSandbox.environment({ autoInstall: false });

export default defineSandbox(() => environment.open());