import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const profile = path.join(root, "docs", "profile");
const documents = path.join(root, "apps", "portfolio", "public", "documents");
const roles = ["Backend", "FullStack", "Systems", "Master"];
const localTectonic = process.env.LOCALAPPDATA
  ? path.join(process.env.LOCALAPPDATA, "Programs", "Tectonic", "tectonic.exe")
  : undefined;
const tectonicCommand =
  process.env.TECTONIC_PATH ??
  (localTectonic && existsSync(localTectonic) ? localTectonic : "tectonic");
const outputDir = mkdtempSync(path.join(tmpdir(), "ashish-resume-"));

const useXe = process.env.RESUME_ENGINE === "xelatex";
try {
  for (const role of roles) {
    const source = `Ashish_Singh_${role}.tex`;
    const result = spawnSync(
      useXe ? "xelatex" : tectonicCommand,
      useXe
        ? ["-interaction=nonstopmode", "-halt-on-error", `-output-directory=${outputDir}`, source]
        : ["--outdir", outputDir, source],
      { cwd: profile, stdio: "inherit" },
    );
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error(`Failed to compile ${source}`);
  }

  // Publish only after all variants compile. Keep the existing portfolio URL.
  mkdirSync(documents, { recursive: true });
  for (const role of roles) {
    const name = `Ashish_Singh_${role}.pdf`;
    copyFileSync(path.join(outputDir, name), path.join(documents, name));
  }
  copyFileSync(
    path.join(outputDir, "Ashish_Singh_Backend.pdf"),
    path.join(documents, "Ashish_Singh_Resume.pdf"),
  );
  console.log("Built four resumes and synced the backend version to the portfolio.");
} finally {
  rmSync(outputDir, { recursive: true, force: true });
}

