"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Search as Magnify,
  Heart,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  Truck,
  ArrowUp,
  ArrowRight,
} from "lucide-react";
import { MotionConfig, motion, useScroll } from "motion/react";
import Lenis from "lenis";
import { categories, slug, products } from "@/data/products";
import { useShop, set, count, notify } from "@/store/shop";
import { Detail, Search } from "../products/shop";
import { Cart } from "../shopping/bag";
const nav = [
  "Home",
  "Shop",
  "Plants",
  "Flowers",
  "Home Decor",
  "Collections",
  "Journal",
  "About Us",
];
const path = (x: string) =>
  x === "Home" ? "/" : x === "About Us" ? "/about" : "/" + slug(x);
function Links({ links }: { links: string[] }) {
  return (
    <>
      {links.map((x) => (
        <Link key={x} href={path(x)}>
          {x}
        </Link>
      ))}
    </>
  );
}
function Overlay({ panel }: { panel: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      aria-label={
        panel === "bag"
          ? "Shopping bag"
          : panel === "menu"
            ? "Menu"
            : panel === "search"
              ? "Search"
              : "Quick view"
      }
      data-lenis-prevent=""
      ref={ref}
      onCancel={() => set({ panel: "" })}
      className={"modal " + (isNaN(+panel) ? panel : "quick")}
      onClick={(e) => {
        if (e.target === ref.current || (e.target as Element).closest("a"))
          set({ panel: "" });
      }}
    >
      <motion.div
        initial={{ opacity: 0, x: 35 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <button
          className="round close"
          aria-label="Close"
          onClick={() => set({ panel: "" })}
        >
          <X />
        </button>
        {panel === "menu" ? (
          <section className="stack">
            <Links
              links={[
                ...new Set([
                  ...nav,
                  ...categories,
                  "Profile",
                  "Wishlist",
                  "Quiz",
                  "Bouquet Builder",
                  "Gift Finder",
                ]),
              ]}
            />
          </section>
        ) : panel === "bag" ? (
          <Cart drawer />
        ) : panel === "search" ? (
          <Search />
        ) : (
          <Detail p={products[+panel]} quick />
        )}
      </motion.div>
      <Toast />
    </dialog>
  );
}
function Toast() {
  const t = useShop((s) => s.toast);
  return t ? (
    <div className="toast" role="status">
      {t}
    </div>
  ) : null;
}
function Header() {
  const [sticky, stick] = useState(false),
    [mega, open] = useState(false),
    url = usePathname(),
    { bag, likes } = useShop(),
    { scrollYProgress } = useScroll();
  useEffect(() => {
    const check = () => stick(scrollY > 34);
    check();
    window.addEventListener("scroll", check);
    return () => window.removeEventListener("scroll", check);
  }, []);
  return (
    <>
      <div className="announce">
        <Truck size={16} /> Free delivery on orders above ₹999.
      </div>
      <header
        className={sticky ? "solid" : url === "/" ? "clear" : ""}
        onMouseLeave={() => open(false)}
        onKeyDown={(e) => {
          if (e.key === "Escape") open(false);
        }}
        onClick={() => open(false)}
      >
        <button
          className="mobile"
          aria-label="Menu"
          onClick={() => set({ panel: "menu" })}
        >
          <Menu />
        </button>
        <Link href="/" className="logo">
          <img width="39" src="/icon.svg" alt="" />
          BLOOM &amp; ROOT
        </Link>
        <nav>
          {nav.map((x) => (
            <Link
              aria-current={url === path(x) ? "page" : undefined}
              key={x}
              href={path(x)}
              onMouseEnter={() => open(x === "Shop")}
              onFocus={() => open(x === "Shop")}
            >
              {x}
              {x === "Shop" && <ChevronDown size={14} />}
            </Link>
          ))}
        </nav>
        <div className="icons" onMouseEnter={() => open(false)}>
          <button aria-label="Search" onClick={() => set({ panel: "search" })}>
            <Magnify />
          </button>
          <Link href="/wishlist" aria-label="Wishlist">
            <Heart />
            {!!likes.length && <b>{likes.length}</b>}
          </Link>
          <Link href="/profile" aria-label="Profile">
            <UserRound />
          </Link>
          <button
            aria-label="Shopping bag"
            onClick={() => set({ panel: "bag" })}
          >
            <motion.span
              key={count(bag)}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
            >
              <ShoppingBag />
            </motion.span>
            <b>{count(bag)}</b>
          </button>
        </div>
        {mega && (
          <motion.div
            className="mega"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {categories.map((x, i) => (
              <Link key={x} href={path(x)}>
                <img
                  src={products[[0, 15, 21, 31, 37, 42][i]].images[0]}
                  alt=""
                />
                {x}
              </Link>
            ))}
          </motion.div>
        )}
        <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      </header>
      {sticky && (
        <button
          aria-label="Back to top"
          className="round top"
          onClick={() => window.scrollTo(0, 0)}
        >
          <ArrowUp />
        </button>
      )}
    </>
  );
}
function Footer() {
  const joined = useShop((s) => s.newsletter);
  return (
    <footer>
      <div>
        <h3>Letters from the garden</h3>
        <p>Seasonal inspiration and care notes.</p>
        {joined ? (
          "You’re on the list · demo"
        ) : (
          <form
            className="row"
            onSubmit={(e) => {
              e.preventDefault();
              set({ newsletter: true });
              notify("Demo subscription saved");
            }}
          >
            <input type="email" required placeholder="Email address" />
            <button aria-label="Subscribe">
              <ArrowRight />
            </button>
          </form>
        )}
      </div>
      <div>
        <b>Shop</b>
        <Links links={categories} />
      </div>
      <div>
        <b>Discover</b>
        <Links
          links={[
            "Collections",
            "Journal",
            "Quiz",
            "Bouquet Builder",
            "Gift Finder",
            "Plant Care",
          ]}
        />
      </div>
      <div>
        <b>Help</b>
        <Links
          links={["About Us", "Contact", "FAQ", "Profile", "Orders", "Cart"]}
        />
      </div>
      <small>© Bloom & Root · Portfolio demo</small>
    </footer>
  );
}
export default function Shell({ children }: { children: React.ReactNode }) {
  const url = usePathname(),
    panel = useShop((s) => s.panel);
  useEffect(() => {
    useShop.persist.rehydrate();
    if (
      !matchMedia(
        "(min-width:960px) and (prefers-reduced-motion:no-preference)",
      ).matches
    )
      return;
    const scroll = new Lenis({ autoRaf: true, anchors: true });
    return () => scroll.destroy();
  }, []);
  useEffect(() => {
    set({ panel: "" });
  }, [url]);
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <motion.main
        key={url}
        initial={{ opacity: 0.92 }}
        animate={{ opacity: 1 }}
      >
        {children}
      </motion.main>
      <Footer />
      {panel ? <Overlay key={panel} panel={panel} /> : <Toast />}
    </MotionConfig>
  );
}
