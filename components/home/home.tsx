import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  ArrowDown,
  Plus,
  Sprout,
  MoveRight,
} from "lucide-react";
import { useState, useLayoutEffect } from "react";
import { categories, products, slug, collections } from "@/data/products";
import { articles, guide } from "@/data/articles";
import { Carousel } from "../products/cards";
import { set } from "@/store/shop";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
export function Accordion({ rows }: { rows: string[][] }) {
  return (
    <>
      {rows.map(([a, b]) => (
        <details key={a}>
          <summary>{a}</summary>
          <p>{b}</p>
        </details>
      ))}
    </>
  );
}
export function Heading({
  title,
  to,
  label = "View all",
}: {
  title: string;
  to?: string;
  label?: string;
}) {
  return (
    <div className="heading">
      <h2>{title}</h2>
      {to && (
        <Link href={to}>
          {label} <MoveRight />
        </Link>
      )}
    </div>
  );
}
function Petals() {
  return (
    <div aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <svg
          key={i}
          className="petal"
          style={{ left: 43 + i * 15 + "%", animationDelay: -i * 4 + "s" }}
          viewBox="0 0 24 24"
        >
          <path fill="#e7a589" d="M1 3Q25 -4 19 21Q1 23 1 3" />
        </svg>
      ))}
    </div>
  );
}
function Hero() {
  const [n, slide] = useState(0),
    p = products[[0, 31, 42][n]];
  return (
    <section
      className="hero"
      onPointerMove={(e) => {
        if (e.pointerType === "mouse")
          e.currentTarget.style.setProperty(
            "--x",
            (e.clientX / window.innerWidth - 0.5) * 14 + "px",
          );
      }}
    >
      <div className="scene">
        {["hero", "flowers", "room"].map((x, i) => (
          <img
            key={x}
            fetchPriority={i ? "low" : "high"}
            className={n === i ? "show" : ""}
            src={"/images/" + x + ".webp"}
            alt=""
          />
        ))}
      </div>
      <img src="/images/leaf.webp" className="leaf" alt="" />
      <Petals />
      <div className="copy" key={n}>
        <div className="eyebrow">
          <Sprout /> Bring Nature Closer <i />
        </div>
        <h1>
          {
            [
              <>
                Life Grows
                <br />
                <em>Beautifully</em> Here.
              </>,
              <>
                Fresh Blooms
                <br />
                <em>For Every</em> Day.
              </>,
              <>
                Make Room
                <br />
                <em>For Nature.</em>
              </>,
            ][n]
          }
        </h1>
        <p>
          Discover thoughtfully curated plants, timeless flowers, and beautiful
          decor that bring nature into your everyday life.
        </p>
        <div
          className="row"
          onPointerMove={(e) => {
            const b = (e.target as HTMLElement).closest("a");
            if (b && e.pointerType === "mouse") {
              const rect = b.getBoundingClientRect();
              b.style.setProperty(
                "--attract",
                (e.clientX - rect.left - rect.width / 2) * 0.07 + "px",
              );
            }
          }}
        >
          <Link className="btn" href="/shop">
            Shop Collection <ArrowRight />
          </Link>
          <Link
            className="btn outline"
            href={["/plants", "/flowers", "/home-decor"][n]}
          >
            Explore {["Plants", "Flowers", "Decor"][n]}
          </Link>
        </div>
      </div>
      <div className="controls">
        <button
          aria-label="Previous slide"
          className="round"
          onClick={() => slide((n + 2) % 3)}
        >
          <ArrowLeft />
        </button>
        <button
          aria-label="Next slide"
          className="round"
          onClick={() => slide((n + 1) % 3)}
        >
          <ArrowRight />
        </button>{" "}
        0{n + 1}
        <span>
          <b style={{ width: ((n + 1) * 100) / 3 + "%" }} />
        </span>
        03
      </div>
      <a className="scroll" href="#categories">
        <ArrowDown /> Scroll to explore
      </a>
      <button className="spot" onClick={() => set({ panel: String(p.id) })}>
        <Plus />
        {p.name}
      </button>
    </section>
  );
}
export function Collections({ home = false }) {
  return (
    <div className={home ? "track" : "tiles"}>
      {collections.map((c, i) => (
        <Link className="tile" key={c} href={"/collections/" + slug(c)}>
          <img
            loading="lazy"
            src={products[[5, 25, 37, 41][i]].images[1]}
            alt=""
          />
          <h3>{c} ↗</h3>
        </Link>
      ))}
    </div>
  );
}
export function Journal() {
  return (
    <div className="tiles">
      {articles.map(([name], i) => (
        <Link key={name} href={"/journal/" + slug(name)}>
          <img
            loading="lazy"
            src={products[[11, 21, 40][i]].images[1]}
            alt=""
          />
          <h3>{name} ↗</h3>
        </Link>
      ))}
    </div>
  );
}
export default function Home() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 960px) and (prefers-reduced-motion: no-preference)",
      () => {
        const track = document.querySelector(".track")!;
        gsap.to(track, {
          x: () => -track.scrollWidth + innerWidth * 0.88,
          ease: "none",
          scrollTrigger: {
            trigger: ".pinned",
            start: "center center",
            end: "+=1400",
            scrub: 0.6,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
        for (const [selector, y, scale] of [
          [".scene", 18, 1.06],
          [".copy", -28, 1],
          [".leaf", -60, 1.08],
        ] as const)
          gsap.to(selector, {
            yPercent: y,
            scale,
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        gsap.utils
          .toArray<HTMLElement>(".heading,.feature>div,.tile img")
          .forEach((el) =>
            gsap.from(el, {
              clipPath: "inset(0 0 100% 0)",
              y: 20,
              duration: 0.85,
              scrollTrigger: { trigger: el, start: "top 95%" },
            }),
          );
        gsap.from(".vine path", {
          strokeDashoffset: 1,
          scrollTrigger: {
            trigger: ".vine",
            scrub: true,
            start: "top bottom",
            end: "bottom center",
          },
        });
      },
    );
    return () => mm.revert();
  }, []);
  return (
    <>
      <Hero />
      <section id="categories">
        <Heading title="Shop by Category" to="/shop" label="Shop all" />
        <div className="categories">
          {categories.map((c, i) => (
            <Link href={"/" + slug(c)} key={c}>
              <img
                loading="lazy"
                src={products[[6, 14, 21, 30, 38, 42][i]].images[0]}
                alt=""
              />
              <h3>{c}</h3>
            </Link>
          ))}
        </div>
      </section>
      <section>
        <Heading title="Trending Plants" to="/plants" />
        <Carousel ids={[0, 1, 4, 8, 12, 16, 9]} />
      </section>
      <section className="pinned">
        <Heading title="The Collections" to="/collections" />
        <Collections home />
      </section>
      <section className="feature">
        <img src="/images/5b.webp" alt="Fiddle leaf fig" />
        <div>
          <svg className="vine" viewBox="0 0 150 60">
            <path
              pathLength="1"
              strokeDasharray="1"
              d="M0 52 Q55 0 140 35 Q118 2 78 24 Q77 55 103 54 Q88 28 48 28 Q46 5 20 2 Q26 26 48 28"
              fill="none"
              stroke="currentColor"
            />
          </svg>
          <h2>Start with a single leaf.</h2>
          <p>
            That first unfurling leaf changes how you see a room. A bare sill
            becomes a place to pause, check the soil and notice what grew
            overnight.
          </p>
          <Link href="/about">Our story →</Link>
        </div>
      </section>
      <section className="flower">
        <Petals />
        <div>
          <h2>Flower Paradise</h2>
          <Link className="btn" href="/bouquet-builder">
            Build your bouquet <ArrowRight />
          </Link>
        </div>
      </section>
      <section>
        <Heading title="In Season" to="/gift-finder" label="Find a gift" />
        <p>Take 20% off with GREEN20</p>
        <Carousel ids={[25, 22, 31, 17, 33, 45]} />
      </section>
      <section className="quiz">
        <Sprout />
        <h2>Find Your Perfect Plant</h2>
        <Link className="btn" href="/quiz">
          Take the quiz <ArrowRight />
        </Link>
      </section>
      <section>
        <Heading title="Shop the Look" />
        <div className="look">
          <img
            loading="lazy"
            src="/images/hero.webp"
            alt="Sunlit oak stands with a monstera, trailing pothos and pink flowers"
          />
          {[
            [0, 65, 37],
            [3, 55, 74],
            [31, 82, 52],
          ].map(([id, x, y]) => (
            <button
              className="round"
              key={id}
              style={{ left: x + "%", top: y + "%" }}
              aria-label={products[id].name}
              onClick={() => set({ panel: String(id) })}
            >
              <Plus />
            </button>
          ))}
        </div>
      </section>
      <section className="feature">
        <div>
          <Heading title="Plant Care" to="/plant-care" label="Guide" />
          <Accordion rows={guide} />
        </div>
        <img loading="lazy" src="/images/41b.webp" alt="Watering can" />
      </section>
      <section className="quiz">
        <Swiper modules={[Pagination]} pagination={{ clickable: true }}>
          {[
            "My monstera arrived with a new leaf just waiting to open. — Aanya, Pune",
            "I chose every stem for Mum’s birthday. She kept the lavender. — Diya, Kochi",
            "The quiz found a plant for my little study. — Neel, Delhi",
          ].map((t) => (
            <SwiperSlide key={t}>
              <h3>{t}</h3>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
      <section>
        <Heading title="Botanical Journal" to="/journal" />
        <Journal />
      </section>
      <section>
        <Heading title="@bloomandroot" />
        <div className="categories">
          {[40, 32, 11, 44, 15, 47].map((id) => (
            <button key={id} onClick={() => set({ panel: String(id) })}>
              <img
                loading="lazy"
                src={products[id].images[1]}
                alt={products[id].name}
              />
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
