export const WORKSPACE_FORMAT = "cican-growth-workspace";
export const WORKSPACE_FORMAT_VERSION = 1;
export const LEGACY_APP_VERSION = 42;
export const MAX_BACKUP_BYTES = 25 * 1024 * 1024;

const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const isRecordArray = value => Array.isArray(value) && value.every(isRecord);
const isStringArray = value => Array.isArray(value) && value.every(item => typeof item === "string");

function validateWorkspace(workspace) {
  if (!isRecord(workspace)) throw new Error("Backup workspace must be an object.");
  for (const key of ["ideas", "saved", "performance"]) {
    if (!isRecordArray(workspace[key])) {
      throw new Error(`Backup field "${key}" must be an array of objects. No data was imported.`);
    }
  }
  if (workspace.prepared !== undefined && !isStringArray(workspace.prepared)) {
    throw new Error('Backup field "prepared" must be an array of design IDs.');
  }
  return {
    ideas: workspace.ideas,
    prepared: workspace.prepared ?? [],
    saved: workspace.saved,
    performance: workspace.performance
  };
}

/**
 * Read the original V42/V49 JSON backup or the versioned CICAN GROWTH transfer
 * envelope. Preserve each saved record as-is; do not silently discard fields.
 */
export function parseWorkspaceBackup(input) {
  const raw = typeof input === "string" ? input : JSON.stringify(input);
  if (typeof raw !== "string") throw new Error("Backup must be valid JSON text.");
  if (new TextEncoder().encode(raw).byteLength > MAX_BACKUP_BYTES) {
    throw new Error("Backup is larger than the 25 MB import limit.");
  }

  let parsed;
  try { parsed = JSON.parse(raw); }
  catch { throw new Error("Backup is not valid JSON."); }

  if (!isRecord(parsed)) throw new Error("Backup must contain a JSON object.");

  if (parsed.format === WORKSPACE_FORMAT) {
    if (parsed.formatVersion !== WORKSPACE_FORMAT_VERSION) {
      throw new Error(`Unsupported CICAN backup format version: ${String(parsed.formatVersion)}`);
    }
    const workspace = validateWorkspace(parsed.workspace);
    return {
      format: WORKSPACE_FORMAT,
      formatVersion: WORKSPACE_FORMAT_VERSION,
      sourceAppVersion: parsed.source?.appVersion ?? null,
      exportedAt: parsed.exportedAt ?? null,
      workspace
    };
  }

  if (parsed.version !== LEGACY_APP_VERSION) {
    throw new Error("Unrecognised backup. Expected a CICAN GROWTH V42 workspace backup.");
  }

  return {
    format: WORKSPACE_FORMAT,
    formatVersion: WORKSPACE_FORMAT_VERSION,
    sourceAppVersion: LEGACY_APP_VERSION,
    exportedAt: null,
    workspace: validateWorkspace(parsed)
  };
}

export function createWorkspaceBackup(workspace, exportedAt = new Date().toISOString()) {
  const clean = validateWorkspace(workspace);
  return {
    format: WORKSPACE_FORMAT,
    formatVersion: WORKSPACE_FORMAT_VERSION,
    exportedAt,
    source: { appVersion: LEGACY_APP_VERSION },
    workspace: clean
  };
}

export function stringifyWorkspaceBackup(workspace, exportedAt) {
  return JSON.stringify(createWorkspaceBackup(workspace, exportedAt), null, 2);
}
