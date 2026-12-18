import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import {
  categories,
  slug,
  products,
  Product,
  money,
  unit,
} from "@/data/products";
import { useShop, set, recent, change } from "@/store/shop";
import { Grid, Qty, Wish } from "./cards";
import { Heading, Accordion } from "../home/home";
import { faq } from "@/data/articles";
export const matches = (p: Product, q: string) =>
  q
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((w) => p.tags.includes(w));
export function Shop({
  items,
  title,
  q = "",
}: {
  items: Product[];
  title: string;
  q?: string;
}) {
  const [f, filter] = useState<Record<string, string>>({ Search: q }),
    [list, view] = useState(false),
    [sort, order] = useState("Featured"),
    [drawer, toggle] = useState(false);
  const update = (k: string, v: string) => filter({ ...f, [k]: v });
  const options: Record<string, string[]> = {
    Category: categories,
    Rating: ["4.6", "4.8", "5"],
    Availability: ["In stock"],
    Size: ["Small", "Medium", "Large"],
    Sunlight: ["Low to bright indirect", "Bright indirect", "Full sun"],
    Care: ["Easy", "Moderate"],
    Pets: ["Pet friendly"],
    Colour: [...new Set(products.map((p) => p.color).filter(Boolean))],
  };
  const results = items
    .filter(
      (p) =>
        matches(p, f.Search || "") &&
        (!f.Category || p.category === f.Category) &&
        (!f.Min || p.price >= +f.Min) &&
        (!f.Max || p.price <= +f.Max) &&
        (!f.Rating || p.rating >= +f.Rating) &&
        (!f.Availability || p.stock) &&
        (!f.Size || p.sizes.includes(f.Size)) &&
        (!f.Sunlight || p.sunlight === f.Sunlight) &&
        (!f.Care || p.care === f.Care) &&
        (!f.Pets || p.pet) &&
        (!f.Colour || p.color === f.Colour),
    )
    .sort((a, b) =>
      sort === "Featured"
        ? +b.featured - +a.featured
        : sort === "Bestsellers"
          ? +b.bestseller - +a.bestseller
          : sort === "Highest rated"
            ? b.rating - a.rating
            : sort === "New arrivals"
              ? b.id - a.id
              : sort === "Price ↑"
                ? a.price - b.price
                : b.price - a.price,
    );
  return (
    <section>
      <h1>{title}</h1>
      <div className="row wrap toolbar">
        <button className="mobile" onClick={() => toggle(true)}>
          <SlidersHorizontal /> Filters
        </button>
        {results.length} products
        <select
          aria-label="Sort"
          value={sort}
          onChange={(e) => order(e.target.value)}
        >
          {[
            "Featured",
            "Price ↑",
            "Price ↓",
            "Bestsellers",
            "Highest rated",
            "New arrivals",
          ].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <button
          aria-label="Grid"
          aria-pressed={!list}
          onClick={() => view(false)}
        >
          <LayoutGrid />
        </button>
        <button
          aria-label="List"
          aria-pressed={list}
          onClick={() => view(true)}
        >
          <List />
        </button>
      </div>
      <div className="shop">
        <aside className={drawer ? "open" : ""} data-lenis-prevent="">
          <button className="mobile btn" onClick={() => toggle(false)}>
            Show {results.length} results
          </button>
          <input
            placeholder="Search products"
            value={f.Search || ""}
            onChange={(e) => update("Search", e.target.value)}
          />
          <div className="flex gap-2">
            {["Min", "Max"].map((k) => (
              <input
                key={k}
                type="number"
                min="0"
                placeholder={k + " ₹"}
                value={f[k] || ""}
                onChange={(e) => update(k, e.target.value)}
              />
            ))}
          </div>
          {Object.entries(options).map(([k, v]) => (
            <select
              key={k}
              aria-label={k}
              value={f[k] || ""}
              onChange={(e) => update(k, e.target.value)}
            >
              <option value="">{k}</option>
              {v.map((s) => (
                <option key={s} value={s}>
                  {s}
                  {k === "Rating" ? " ★ & up" : ""}
                </option>
              ))}
            </select>
          ))}
          <button onClick={() => filter({})}>Clear filters</button>
        </aside>
        <div>
          <div className="row wrap">
            {Object.entries(f).map(
              ([k, v]) =>
                v && (
                  <button
                    className="chip"
                    key={k}
                    onClick={() => update(k, "")}
                  >
                    {k} {v} ×
                  </button>
                ),
            )}
          </div>
          <Grid items={results} list={list} />
        </div>
      </div>
    </section>
  );
}
export function Detail({ p, quick = false }: { p: Product; quick?: boolean }) {
  const [image, show] = useState(0),
    [size, choose] = useState(p.sizes[0]),
    [q, qty] = useState(1),
    router = useRouter(),
    seen = useShop((s) => s.seen);
  useEffect(() => recent("seen", p.id), [p.id]);
  const price = unit(p, size),
    max = Math.floor(p.stock / (p.group === 2 && size === p.sizes[1] ? 2 : 1));
  return (
    <section>
      {!quick && (
        <nav className="crumb">
          <Link href="/">Home</Link> /{" "}
          <Link href={"/" + slug(p.category)}>{p.category}</Link> / {p.name}
        </nav>
      )}
      <div className="split">
        <div>
          <div className="zoom">
            <img key={image} src={p.images[image]} alt={p.name} />
          </div>
          {p.images.map((src, i) => (
            <button
              key={src}
              aria-pressed={image === i}
              onClick={() => show(i)}
            >
              <img width="74" src={src} alt={"View " + (i + 1)} />
            </button>
          ))}
        </div>
        <div className="stack">
          <small>
            {p.category} · {p.subcategory}
          </small>
          <h1>{p.name}</h1>
          <span>
            ★ {p.rating.toFixed(1)} · {p.reviews} reviews
          </span>
          <h3>
            {money(price)} <s>{money((price * p.original) / p.price)}</s>{" "}
            <small>−{p.discount}%</small>
          </h3>
          <p>{p.description}</p>
          <label>
            Size
            <select
              value={size}
              onChange={(e) => {
                choose(e.target.value);
                qty(1);
              }}
            >
              {p.sizes.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <div className="row">
            <Qty n={q} max={max} update={qty} />
            {max ? max + " available" : "Sold out"}
            <Wish id={p.id} />
          </div>
          <button
            className="btn"
            disabled={!max}
            onClick={() => change({ id: p.id, size, q }, -1, true)}
          >
            Add to bag
          </button>
          {quick ? (
            <Link href={"/product/" + p.slug}>Full details →</Link>
          ) : (
            <>
              <button
                className="btn outline"
                disabled={!max}
                onClick={() => {
                  if (change({ id: p.id, size, q })) router.push("/checkout");
                }}
              >
                Buy now
              </button>
              <Accordion
                rows={[
                  [
                    "Specifications & care",
                    [
                      size,
                      p.color,
                      p.instructions,
                      p.plant &&
                        [
                          p.sunlight,
                          p.care,
                          p.temperature,
                          p.soil,
                          p.pet
                            ? "Listed as pet friendly"
                            : "Keep away from pets",
                        ].join(" · "),
                    ]
                      .filter(Boolean)
                      .join(" · "),
                  ],
                  ...faq.slice(0, 3),
                  [
                    "Customer reviews",
                    "★★★★★ “The " +
                      p.name +
                      " arrived carefully packed and looks lovely by the window.” — Mira, Bengaluru",
                  ],
                ]}
              />
            </>
          )}
        </div>
      </div>
      {!quick && (
        <>
          <Heading title="You may also like" />
          <Grid
            items={products
              .filter((x) => x.group === p.group && x !== p)
              .slice(0, 4)}
          />
          {seen.length > 1 && (
            <>
              <Heading title="Recently viewed" />
              <Grid
                items={seen
                  .filter((id) => id !== p.id)
                  .slice(0, 4)
                  .map((id) => products[id])}
              />
            </>
          )}
        </>
      )}
    </section>
  );
}
export function Search() {
  const [q, type] = useState(""),
    router = useRouter(),
    history = useShop((s) => s.recent);
  function go(x: string) {
    if (x.trim()) recent("recent", x.trim());
    set({ panel: "" });
    router.push("/search?q=" + encodeURIComponent(x));
  }
  return (
    <section>
      <h2>Search the shop</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          go(q);
        }}
      >
        <input
          autoFocus
          placeholder="Try monstera or pink roses"
          value={q}
          onChange={(e) => type(e.target.value)}
        />
      </form>
      <div className="row wrap">
        {[...new Set([...history, "Monstera", "Tulips", "Planter"])].map(
          (x) => (
            <button className="chip" key={x} onClick={() => go(x)}>
              {x}
            </button>
          ),
        )}
        <button onClick={() => go(q)}>All results →</button>
      </div>
      <Grid items={products.filter((p) => matches(p, q)).slice(0, 4)} />
    </section>
  );
}
