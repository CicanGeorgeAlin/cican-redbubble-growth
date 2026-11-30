"use server";

import { createSupabaseServerClient } from "../../lib/supabase/server";

export type SignInState = { message: string; success: boolean };

export async function requestSignInLink(
  _previousState: SignInState,
  formData: FormData
): Promise<SignInState> {
  const emailValue = formData.get("email");
  const email = typeof emailValue === "string" ? emailValue.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { message: "Enter a valid email address.", success: false };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
    if (!siteUrl) {
      return { message: "Authentication is not configured for this deployment yet.", success: false };
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false,
        emailRedirectTo: `${siteUrl}/auth/callback?next=/workspace`
      }
    });

    if (error) {
      return { message: "We couldn't send a sign-in link. Check the address or try again later.", success: false };
    }
    return { message: "If this email belongs to an invited account, a sign-in link will arrive shortly.", success: true };
  } catch {
    return { message: "Authentication is not configured for this deployment yet.", success: false };
  }
}
