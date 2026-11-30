export type WorkspaceRecord = Record<string, unknown>;
export type WorkspaceData = {
  ideas: WorkspaceRecord[];
  prepared: string[];
  saved: WorkspaceRecord[];
  performance: WorkspaceRecord[];
};
export type ParsedWorkspaceBackup = {
  format: "cican-growth-workspace";
  formatVersion: 1;
  sourceAppVersion: number | null;
  exportedAt: string | null;
  workspace: WorkspaceData;
};
export declare const WORKSPACE_FORMAT: "cican-growth-workspace";
export declare const WORKSPACE_FORMAT_VERSION: 1;
export declare const LEGACY_APP_VERSION: 42;
export declare const MAX_BACKUP_BYTES: number;
export declare function parseWorkspaceBackup(input: string | unknown): ParsedWorkspaceBackup;
export declare function createWorkspaceBackup(workspace: WorkspaceData, exportedAt?: string): {
  format: "cican-growth-workspace";
  formatVersion: 1;
  exportedAt: string;
  source: { appVersion: 42 };
  workspace: WorkspaceData;
};
export declare function stringifyWorkspaceBackup(workspace: WorkspaceData, exportedAt?: string): string;
