"use client";
import { useRef, useState } from "react";
import { parseWorkspaceBackup, stringifyWorkspaceBackup } from "../lib/workspace-backup.mjs";
import { confirmWorkspaceImport, createWorkspaceImportReview, type WorkspaceImportReview } from "../lib/workspace-migration.mjs";
type WorkspaceData = { ideas: Record<string, unknown>[]; prepared: string[]; saved: Record<string, unknown>[]; performance: Record<string, unknown>[] };
const EMPTY: WorkspaceData = { ideas: [], prepared: [], saved: [], performance: [] };
export function WorkspaceTransfer() {
 const inputRef = useRef<HTMLInputElement>(null);
 const [workspace, setWorkspace] = useState<WorkspaceData>(EMPTY);
 const [pendingImport, setPendingImport] = useState<WorkspaceImportReview | null>(null);
 const [message, setMessage] = useState("No workspace imported yet.");
 const [busy, setBusy] = useState(false);
 async function importFile(file?: File) {
  if (!file) return;
  setBusy(true); setPendingImport(null);
  try {
   if (file.size > 25 * 1024 * 1024) throw new Error("Backup is larger than the 25 MB import limit.");
   const parsed = parseWorkspaceBackup(await file.text());
   setPendingImport(createWorkspaceImportReview(parsed));
   setMessage("Backup validated. Review the counts below, then confirm or discard the import.");
  } catch (error) { setMessage(error instanceof Error ? error.message : "Could not read this backup."); }
  finally { setBusy(false); if (inputRef.current) inputRef.current.value = ""; }
 }
 function confirmImport() {
  if (!pendingImport) return;
  try {
   setWorkspace(confirmWorkspaceImport(pendingImport) as WorkspaceData);
   setPendingImport(null);
   setMessage("Import confirmed in this page preview only. Nothing has been uploaded or saved to an account.");
  } catch (error) { setMessage(error instanceof Error ? error.message : "Could not confirm this import."); }
 }
 function discardImport() { setPendingImport(null); setMessage("Import preview discarded. Your current local preview was not changed."); }
 function download() {
  try {
   const content = stringifyWorkspaceBackup(workspace);
   const url = URL.createObjectURL(new Blob([content], { type: "application/json" }));
   const anchor = document.createElement("a"); anchor.href = url; anchor.download = "cican-growth-workspace-transfer.json"; anchor.click();
   window.setTimeout(() => URL.revokeObjectURL(url), 1000);
   setMessage("A versioned workspace transfer file was prepared for download.");
  } catch (error) { setMessage(error instanceof Error ? error.message : "Could not prepare the backup."); }
 }
 return <section className="transfer" aria-labelledby="transfer-title">
  <div><p className="eyebrow">SAFE WORKSPACE MIGRATION</p><h2 id="transfer-title">Bring your existing work</h2>
   <p className="transfer-copy">Validate a V42/V49 browser backup locally, review its contents and confirm before replacing the current page preview. This preview does not upload data or connect an account. The legacy JSON backup contains workspace records, not the original uploaded artwork files; keep those image files separately.</p></div>
  <div className="transfer-actions">
   <button type="button" onClick={() => inputRef.current?.click()} disabled={busy}>{busy ? "VALIDATING…" : "IMPORT EXISTING BACKUP"}</button>
   <button type="button" className="secondary" onClick={download} disabled={Boolean(pendingImport)}>EXPORT TRANSFER FILE</button>
   <input ref={inputRef} type="file" accept="application/json,.json" hidden onChange={event => void importFile(event.target.files?.[0])} />
  </div>
  {pendingImport && <div className="import-review" aria-label="Import review">
   <p className="eyebrow">REVIEW BEFORE IMPORT</p>
   <p>Source app: {pendingImport.sourceAppVersion ? `V${pendingImport.sourceAppVersion}` : "Versioned transfer"}</p>
   <p>{pendingImport.counts.ideas} ideas · {pendingImport.counts.prepared} prepared · {pendingImport.counts.saved} saved packs · {pendingImport.counts.performance} performance records</p>
   <div className="transfer-actions"><button type="button" onClick={confirmImport}>CONFIRM LOCAL IMPORT</button><button type="button" className="secondary" onClick={discardImport}>DISCARD PREVIEW</button></div>
  </div>}
  <p className="transfer-status" role="status" aria-live="polite">{message}</p>
  <p className="transfer-counts">Current local preview · {workspace.ideas.length} ideas · {workspace.saved.length} saved packs · {workspace.performance.length} results</p>
 </section>;
}
