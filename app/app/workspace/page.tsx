import { redirect } from "next/navigation";
import Link from "next/link";
import { createSupabaseServerClient } from "../../lib/supabase/server";
import { signOut } from "../auth/sign-out";
import { createProject } from "./actions";

export const dynamic = "force-dynamic";

type Project = { id: string; name: string; description: string; created_at: string; updated_at: string };

export default async function WorkspacePage({
  searchParams
}: {
  searchParams: Promise<{ created?: string; error?: string }>;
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
  const projects = (data ?? []) as Project[];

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
        {params.created === "1" && <p className="workspace-message success" role="status">Project created.</p>}
        {params.error === "project-name" && <p className="workspace-message" role="alert">Enter a project name of 1–120 characters.</p>}
        {params.error === "project-create" && <p className="workspace-message" role="alert">The project could not be created. Please try again.</p>}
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
                <small>PROJECT ID · {project.id}</small>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-projects"><h3>No projects yet.</h3><p>Create your first project above. Artwork upload will be added after project storage is wired and tested.</p></div>
        )}
      </section>
    </main>
  );
}
