import "server-only";

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing server environment variable: ${name}`);
  return value;
}

/** Configuration for normal user-scoped Supabase requests. Never contains the service-role secret. */
export function getSupabaseServerConfig() {
  return {
    url: required("SUPABASE_URL"),
    anonKey: required("SUPABASE_ANON_KEY")
  };
}

/** Privileged key accessor. Use only in narrowly scoped server-only administrative jobs. */
export function getSupabaseServiceRoleKey(): string {
  return required("SUPABASE_SERVICE_ROLE_KEY");
}
