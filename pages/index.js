
import Link from "next/link";

export default function Home() {
  return (
    <main className="page">
      <div className="container">
        <div className="badge"><span className="dot" /><span>YAKINIKU ORO · Recipe System</span></div>
        <h1 className="h1">Recipe Manager</h1>
        <p className="muted">Luxury-styled, scalable recipes with bottling output and revenue forecast.</p>
        <div className="card">
          <h2 className="h2">Start</h2>
          <p className="muted">Browse recipes and open a production-ready sheet.</p>
          <Link className="btn" href="/recipes">Open recipes</Link>
        </div>
      </div>
    </main>
  );
}
