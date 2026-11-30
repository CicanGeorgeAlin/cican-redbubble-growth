export function createWorkspaceImportReview(parsed) {
  if (!parsed || typeof parsed !== "object" || !parsed.workspace || typeof parsed.workspace !== "object") throw new Error("A validated workspace backup is required for review.");
  const workspace = parsed.workspace;
  for (const key of ["ideas", "saved", "performance"]) if (!Array.isArray(workspace[key])) throw new Error(`The reviewed workspace is missing its ${key} records.`);
  if (!Array.isArray(workspace.prepared)) throw new Error("The reviewed workspace is missing its prepared design IDs.");
  return Object.freeze({
    sourceAppVersion: Number.isInteger(parsed.sourceAppVersion) ? parsed.sourceAppVersion : null,
    exportedAt: typeof parsed.exportedAt === "string" ? parsed.exportedAt : null,
    counts: Object.freeze({ ideas: workspace.ideas.length, prepared: workspace.prepared.length, saved: workspace.saved.length, performance: workspace.performance.length }),
    workspace
  });
}
export function confirmWorkspaceImport(review) {
  if (!review || !review.workspace || !review.counts) throw new Error("There is no valid workspace import awaiting confirmation.");
  return review.workspace;
}
