"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "../../lib/supabase/server";

export async function createProject(formData: FormData): Promise<void> {
  const rawName = formData.get("name");
  const name = typeof rawName === "string" ? rawName.trim().replace(/\\s+/g, " ") : "";
  if (name.length < 1 || name.length > 120) {
    redirect("/workspace?error=project-name");
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) redirect("/auth/sign-in");

    const { error } = await supabase
      .from("projects")
      .insert({ owner_id: user.id, name });
    if (error) redirect("/workspace?error=project-create");
  } catch (error) {
    if (error && typeof error === "object" && "digest" in error) throw error;
    redirect("/workspace?error=project-create");
  }

  redirect("/workspace?created=1");
}
