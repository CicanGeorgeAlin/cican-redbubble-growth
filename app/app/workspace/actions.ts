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

export async function uploadArtwork(formData: FormData): Promise<void> {
  const projectIdValue = formData.get("projectId");
  const fileValue = formData.get("artwork");
  const projectId = typeof projectIdValue === "string" ? projectIdValue : "";
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(projectId)) {
    redirect("/workspace?error=upload-project");
  }
  if (typeof File === "undefined" || !(fileValue instanceof File) || fileValue.size < 1 || fileValue.size > 50 * 1024 * 1024) {
    redirect("/workspace?error=upload-file");
  }

  let message = "upload-failed";
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) redirect("/auth/sign-in");

    const { data: project, error: projectError } = await supabase
      .from("projects")
      .select("id")
      .eq("id", projectId)
      .maybeSingle();
    if (projectError || !project) redirect("/workspace?error=upload-project");

    const { validateArtworkBytes } = await import("../../lib/image-validation.mjs");
    const bytes = new Uint8Array(await fileValue.arrayBuffer());
    const image = validateArtworkBytes(bytes);
    const safeName = fileValue.name.normalize("NFKC").replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(0, 180) || "artwork";
    const storageKey = user.id + "/" + project.id + "/" + crypto.randomUUID() + "." + image.extension;

    const { error: storageError } = await supabase.storage
      .from("cican-artwork")
      .upload(storageKey, bytes, { contentType: image.mimeType, cacheControl: "3600", upsert: false });
    if (storageError) redirect("/workspace?error=upload-storage");

    const { error: metadataError } = await supabase.from("artwork_assets").insert({
      owner_id: user.id,
      project_id: project.id,
      storage_key: storageKey,
      original_name: safeName,
      mime_type: image.mimeType,
      byte_size: image.byteSize,
      width: image.width,
      height: image.height
    });
    if (metadataError) {
      await supabase.storage.from("cican-artwork").remove([storageKey]);
      redirect("/workspace?error=upload-record");
    }
    message = "uploaded";
  } catch (error) {
    if (error && typeof error === "object" && "digest" in error) throw error;
    redirect("/workspace?error=upload-invalid");
  }

  redirect("/workspace?uploaded=1");
}
