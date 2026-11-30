import "server-only";
function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing server environment variable: ${name}`);
  return value;
}
/** Server-only configuration. Never import from Client Components or pass secrets to browser props. */
export function getSupabaseServerConfig() {
  return { url: required("SUPABASE_URL"), anonKey: required("SUPABASE_ANON_KEY"), serviceRoleKey: required("SUPABASE_SERVICE_ROLE_KEY") };
}
