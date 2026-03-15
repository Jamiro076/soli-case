import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page">
      <div className="container" style={{ textAlign: "center", paddingTop: "4rem", paddingBottom: "4rem" }}>
        <h1 className="page-heading" style={{ marginBottom: "0.5rem" }}>
          Pagina niet gevonden
        </h1>
        <p className="page-intro" style={{ marginBottom: "2rem", marginLeft: "auto", marginRight: "auto" }}>
          De pagina die u zoekt bestaat niet of is verplaatst.
        </p>
        <Link href="/" className="landing-hero__btn landing-hero__btn--primary">
          Naar home
        </Link>
      </div>
    </main>
  );
}
