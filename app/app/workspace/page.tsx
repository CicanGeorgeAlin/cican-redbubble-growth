import { redirect } from "next/navigation";
import Link from "next/link";
import { createSupabaseServerClient } from "../../lib/supabase/server";
import { signOut } from "../auth/sign-out";
import { createProject, uploadArtwork } from "./actions";

export const dynamic = "force-dynamic";

type Project = { id: string; name: string; description: string; created_at: string; updated_at: string };

export default async function WorkspacePage({
  searchParams
}: {
  searchParams: Promise<{ created?: string; uploaded?: string; error?: string }>;
}) {
  const params = await searchParams;
  let user = null;
  let supabase;
  try {
    supabase = await createSupabaseServerClient();
    const result = await supabase.auth.getUser();
    user = result.data.user;
  } catch {
    redirect("/auth/sign-in?setup=required");
  }

  if (!user || !supabase) redirect("/auth/sign-in");

  const { data, error: projectsError } = await supabase
    .from("projects")
    .select("id,name,description,created_at,updated_at")
    .order("updated_at", { ascending: false });
  const projects = (data ?? []) as Project[];\n  const { data: artworkData, error: artworkError } = await supabase\n    .from("artwork_assets")\n    .select("id,project_id,original_name,mime_type,byte_size,width,height,created_at")\n    .order("created_at", { ascending: false });\n  const artworks = artworkData ?? [];

  return (
    <main className="shell auth-shell">
      <header className="topbar"><Link className="wordmark" href="/">CICAN<span> GROWTH</span></Link><form action={signOut}><button className="sign-out-button" type="submit">SIGN OUT</button></form></header>
      <section className="workspace-heading">
        <p className="eyebrow">PRIVATE WORKSPACE</p>
        <h1>Your <span>projects.</span></h1>
        <p className="intro">Signed in as {user.email ?? "your account"}. Your projects are scoped to your account.</p>
      </section>
      <section className="project-panel">
        <div>
          <p className="eyebrow">START ORGANISING</p>
          <h2>New project</h2>
          <p className="project-copy">Create a workspace for one artwork, collection or product campaign.</p>
        </div>
        <form className="project-form" action={createProject}>
          <label htmlFor="project-name">PROJECT NAME</label>
          <input id="project-name" name="name" type="text" minLength={1} maxLength={120} required placeholder="e.g. Woodland sticker collection" />
          <button type="submit">CREATE PROJECT</button>
        </form>
        {params.created === "1" && <p className="workspace-message success" role="status">Project created.</p>}\n        {params.uploaded === "1" && <p className="workspace-message success" role="status">Artwork uploaded to private storage.</p>}
        {params.error === "project-name" && <p className="workspace-message" role="alert">Enter a project name of 1–120 characters.</p>}
        {params.error === "project-create" && <p className="workspace-message" role="alert">The project could not be created. Please try again.</p>}\n        {params.error?.startsWith("upload-") && <p className="workspace-message" role="alert">{({ "upload-project": "Choose a valid project.", "upload-file": "Choose an image no larger than 50 MiB.", "upload-storage": "Private storage rejected the upload. Check that the approved storage migration is applied.", "upload-record": "The image was uploaded but its record could not be saved; cleanup was attempted. Please retry.", "upload-invalid": "The file is not a supported valid image or its dimensions exceed the limit." } as Record<string, string>)[params.error] ?? "The upload could not be completed."}</p>}
      </section>
      <section className="projects-section">
        <div className="projects-title"><h2>Your projects</h2><span>{projects.length} {projects.length === 1 ? "PROJECT" : "PROJECTS"}</span></div>
        {projectsError ? (
          <p className="notice">Projects are unavailable. Check that the approved Supabase migrations are applied and try again.</p>
        ) : projects.length ? (
          <div className="projects-grid">
            {projects.map(project => (
              <article className="project-card" key={project.id}>
                <p className="eyebrow">CICAN PROJECT</p>
                <h3>{project.name}</h3>
                <p>Created {new Date(project.created_at).toLocaleDateString("en-IE", { dateStyle: "medium" })}</p>
                <small>PROJECT ID · {project.id}</small>\n                <form className="artwork-upload" action={uploadArtwork}>\n                  <input type="hidden" name="projectId" value={project.id} />\n                  <label htmlFor={"artwork-" + project.id}>ADD ARTWORK</label>\n                  <input id={"artwork-" + project.id} name="artwork" type="file" accept="image/png,image/jpeg,image/webp" required />\n                  <button type="submit">UPLOAD PRIVATE FILE</button>\n                </form>\n                {artworkError ? <p className="asset-note">Artwork records are unavailable.</p> : artworks.filter(asset => asset.project_id === project.id).map(asset => (\n                  <p className="asset-note" key={asset.id}>{asset.original_name} · {asset.width} × {asset.height} px</p>\n                ))}
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-projects"><h3>No projects yet.</h3><p>Create your first project above, then attach original PNG, JPEG or WebP artwork files.</p></div>
        )}
      </section>
    </main>
  );
}
