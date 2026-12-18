"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { categories, products, collections, sets, slug } from "@/data/products";
import { articles, faq, guide } from "@/data/articles";
import { useShop, set } from "@/store/shop";
import Home, { Collections, Journal, Accordion } from "../home/home";
import { Grid, Empty } from "../products/cards";
import { Detail, Shop } from "../products/shop";
import { Cart, Orders } from "../shopping/bag";
const Checkout = dynamic(() =>
  import("../shopping/bag").then((m) => m.Checkout),
);
const Finder = dynamic(() =>
  import("../interactive/tools").then((m) => m.Finder),
);
const Builder = dynamic(() =>
  import("../interactive/tools").then((m) => m.Builder),
);
export default function Page({ path, query }: { path: string; query: string }) {
  const { likes, user } = useShop(),
    [sent, send] = useState(false),
    router = useRouter();
  const [key, sub] = path.split("/"),
    category = categories.find((c) => slug(c) === key),
    index = collections.findIndex((c) => slug(c) === sub),
    article = articles.find(([a]) => slug(a) === sub);
  if (!path) return <Home />;
  if (category || ["shop", "plants", "search"].includes(path) || index >= 0)
    return (
      <Shop
        key={path + query}
        q={query}
        title={
          category ||
          collections[index] ||
          { shop: "Shop all", plants: "Plants", search: "Search results" }[
            key
          ] ||
          "Shop"
        }
        items={products.filter((p) =>
          category
            ? p.category === category
            : index >= 0
              ? sets[index].includes(p.group)
              : key !== "plants" || p.plant,
        )}
      />
    );
  if (key === "product")
    return <Detail key={sub} p={products.find((p) => p.slug === sub)!} />;
  if (key === "cart") return <Cart />;
  if (key === "checkout") return <Checkout />;
  if (key === "confirmation" || key === "orders")
    return <Orders success={key === "confirmation"} />;
  if (key === "quiz" || key === "gift-finder")
    return <Finder key={key} gift={key === "gift-finder"} />;
  if (key === "bouquet-builder") return <Builder />;
  if (key === "wishlist")
    return (
      <section>
        <h1>Wishlist</h1>
        {likes.length ? (
          <>
            <p>Use the arrow to move a favourite to your bag.</p>
            <Grid items={likes.map((i) => products[i])} move />
          </>
        ) : (
          <Empty text="Save favourites using the heart" />
        )}
      </section>
    );
  if (key === "collections")
    return (
      <section>
        <h1>Collections</h1>
        <Collections />
      </section>
    );
  if (key === "journal" && !article)
    return (
      <section>
        <h1>Botanical Journal</h1>
        <Journal />
      </section>
    );
  const contact = key === "contact",
    login = key === "login";
  return (
    <section className="narrow stack">
      <h1>
        {article?.[0] ||
          {
            about: "About us",
            faq: "FAQ",
            "plant-care": "Plant Care Guide",
            contact: "Contact us",
            profile: "My profile",
            login: "Demo login",
            registration: "Create demo profile",
          }[key]}
      </h1>
      {article ? (
        <>
          <img
            src={products[[11, 21, 40][articles.indexOf(article)]].images[1]}
            alt={article[0]}
          />
          {article.slice(1).map((t) => (
            <p key={t}>{t}</p>
          ))}
          <Link href="/journal">← Journal</Link>
        </>
      ) : key === "about" ? (
        <>
          <img
            src="/images/room.webp"
            alt="A collection of botanical ceramics"
          />
          <h3>Bring Nature Closer.</h3>
          <p>
            Bloom & Root began with a small apartment balcony and a handful of
            cuttings passed between friends. Today we pair plants with pots,
            gather flowers by colour and help you choose what will thrive in the
            light you have.
          </p>
          <Link href="/quiz">Find your plant →</Link>
        </>
      ) : key === "faq" || key === "plant-care" ? (
        <>
          <Accordion rows={key === "faq" ? faq : guide} />
          <Link href={key === "faq" ? "/contact" : "/quiz"}>
            {key === "faq" ? "Contact us" : "Take the quiz"} →
          </Link>
        </>
      ) : key === "profile" ? (
        <>
          <h3>{user ? "Hello, " + user : "Guest"}</h3>
          {user ? (
            <button onClick={() => set({ user: "" })}>Sign out</button>
          ) : (
            <>
              <Link href="/login">Demo login</Link>
              <Link href="/registration">Create demo profile</Link>
            </>
          )}
          <Link href="/orders">Order history →</Link>
          <Link href="/wishlist">Wishlist →</Link>
        </>
      ) : sent ? (
        <p role="status">Demo message complete. Nothing was sent.</p>
      ) : (
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            if (contact) return send(true);
            set({
              user: String(
                new FormData(e.currentTarget).get("display") || "Gardener",
              ),
            });
            router.push("/profile");
          }}
        >
          <p>Browser demo only. Use fictional details.</p>
          {!login && (
            <input name="display" required placeholder="Display name" />
          )}
          <input type="email" required placeholder="Email" />
          {contact && <textarea required placeholder="Message" />}
          <button className="btn">
            {contact
              ? "Simulate sending"
              : login
                ? "Sign in"
                : "Create profile"}
          </button>
          {login && <Link href="/registration">Create profile</Link>}
        </form>
      )}
    </section>
  );
}
