import Link from "next/link";
export default function Missing() {
  return (
    <section className="quiz">
      <h1>404 · Off the garden path</h1>
      <Link className="btn" href="/">
        Return home
      </Link>
    </section>
  );
}
