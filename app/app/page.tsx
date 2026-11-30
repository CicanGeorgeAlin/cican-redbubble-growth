import Link from "next/link";
import { WorkspaceTransfer } from "../components/workspace-transfer";

const modules = [
  { number: "01", name: "Discover", detail: "Research ideas and keep evidence attached." },
  { number: "02", name: "Create", detail: "Prepare artwork for the products it suits." },
  { number: "03", name: "Optimize", detail: "Build relevant, reviewable listing packs." },
  { number: "04", name: "Grow", detail: "Learn from results you actually record." }
];
export default function HomePage() {
  return <main className="shell">
    <header className="topbar"><Link className="wordmark" href="/">CICAN<span> GROWTH</span></Link><nav className="top-actions"><span className="status">FOUNDATION PREVIEW</span><Link className="sign-in-link" href="/auth/sign-in">SIGN IN</Link></nav></header>
    <section className="hero"><p className="eyebrow">THE CREATOR WORKSPACE</p><h1>DESIGN.<br/><span>OPTIMIZE.</span><br/>GROW.</h1><p className="intro">One focused workspace for turning original artwork into carefully prepared print-on-demand products.</p><p className="notice">Your existing browser workspace remains available. Account sync and cloud storage are not connected yet.</p></section>
    <section className="module-grid" aria-label="Product modules">{modules.map(item => <article className="module" key={item.number}><span className="module-number">{item.number}</span><h2>{item.name}</h2><p>{item.detail}</p><span className="module-state">IN FOUNDATION</span></article>)}</section>
    <WorkspaceTransfer />
    <footer>DESIGN. OPTIMIZE. GROW. <span>© CICAN GROWTH</span></footer>
  </main>;
}
