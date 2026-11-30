import { redirect } from "next/navigation";
import Link from "next/link";
import { createSupabaseServerClient } from "../../lib/supabase/server";
import { signOut } from "../auth/sign-out";

export const dynamic = "force-dynamic";

export default async function WorkspacePage() {
  let user = null;
  try {
    const supabase = await createSupabaseServerClient();
    const result = await supabase.auth.getUser();
    user = result.data.user;
  } catch {
    // Fail closed: no configured auth means no access to the private workspace.
    redirect("/auth/sign-in?setup=required");
  }

  if (!user) redirect("/auth/sign-in");

  return (
    <main className="shell auth-shell">
      <header className="topbar"><Link className="wordmark" href="/">CICAN<span> GROWTH</span></Link><form action={signOut}><button className="sign-out-button" type="submit">SIGN OUT</button></form></header>
      <section className="auth-panel">
        <p className="eyebrow">PRIVATE WORKSPACE</p>
        <h1>Welcome.</h1>
        <p className="intro">Signed in as {user.email ?? "your account"}.</p>
        <p className="notice">Your account session is active. Cloud projects and artwork storage are not connected yet.</p>
      </section>
    </main>
  );
}
