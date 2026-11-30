import type { ParsedWorkspaceBackup, WorkspaceData } from "./workspace-backup.mjs";
export type WorkspaceImportReview = { sourceAppVersion: number | null; exportedAt: string | null; counts: Readonly<{ ideas: number; prepared: number; saved: number; performance: number }>; workspace: WorkspaceData };
export declare function createWorkspaceImportReview(parsed: ParsedWorkspaceBackup): WorkspaceImportReview;
export declare function confirmWorkspaceImport(review: WorkspaceImportReview): WorkspaceData;
