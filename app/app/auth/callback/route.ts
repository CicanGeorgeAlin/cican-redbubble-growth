import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const nextPath = searchParams.get("next");
  // Authentication callbacks always land on the private workspace; ignore external return URLs.
  const safePath = nextPath === "/workspace" ? "/workspace" : "/workspace";

  if (code) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(safePath, origin));
  }

  return NextResponse.redirect(new URL("/?auth=callback-error", origin));
}
