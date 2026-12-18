"use client";
export default function ErrorState({ reset }: { reset: () => void }) {
  return (
    <section>
      <h2>Something went wrong</h2>
      <button className="btn" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
