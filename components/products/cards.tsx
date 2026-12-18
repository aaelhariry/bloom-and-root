import Link from "next/link";
import { Heart, Plus, Minus, Eye, ArrowUpRight } from "lucide-react";
import { Product, money, products } from "@/data/products";
import { useShop, set, change, notify } from "@/store/shop";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
export function Wish({ id }: { id: number }) {
  let likes = useShop((s) => s.likes),
    on = likes.includes(id);
  return (
    <button
      aria-label="Wishlist"
      aria-pressed={on}
      className="round"
      onClick={() => {
        set({ likes: on ? likes.filter((i) => i !== id) : [id, ...likes] });
        notify(on ? "Removed from wishlist" : "Saved to wishlist");
      }}
    >
      <Heart fill={on ? "currentColor" : "none"} />
    </button>
  );
}
export function Qty({
  n,
  update,
  min = 1,
  max = 99,
}: {
  n: number;
  update: (n: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="qty">
      <button
        aria-label="Decrease"
        disabled={n <= min}
        onClick={() => update(n - 1)}
      >
        <Minus />
      </button>
      {n}
      <button
        aria-label="Increase"
        disabled={n >= max}
        onClick={() => update(n + 1)}
      >
        <Plus />
      </button>
    </div>
  );
}
export function Card({ p, move = false }: { p: Product; move?: boolean }) {
  let likes = useShop((s) => s.likes);
  return (
    <article
      className="card"
      onPointerMove={(e) => {
        if (e.pointerType === "mouse")
          e.currentTarget.style.setProperty(
            "--tilt",
            ((e.clientX - e.currentTarget.getBoundingClientRect().left) /
              e.currentTarget.clientWidth -
              0.5) *
              6 +
              "deg",
          );
      }}
    >
      <Link href={"/product/" + p.slug}>
        <div className="photo">
          <img loading="lazy" src={p.images[0]} alt={p.name} />
          <img loading="lazy" src={p.images[1]} alt="" />
          <small>−{p.discount}%</small>
        </div>
        <small>
          {p.category} · ★ {p.rating.toFixed(1)}
        </small>
        <h3>{p.name}</h3>
        {money(p.price)} <s>{money(p.original)}</s>
        <p>{p.stock ? "In stock" : "Sold out"}</p>
      </Link>
      <Wish id={p.id} />
      <div className="actions">
        <button
          className="round"
          aria-label="Quick view"
          onClick={() => set({ panel: String(p.id) })}
        >
          <Eye />
        </button>
        <button
          className="round dark"
          aria-label={move ? "Move to bag" : "Add to bag"}
          disabled={!p.stock}
          onClick={() => {
            if (change({ id: p.id, q: 1, size: p.sizes[0] }, -1, true) && move)
              set({ likes: likes.filter((n) => n !== p.id) });
          }}
        >
          {move ? <ArrowUpRight /> : <Plus />}
        </button>
      </div>
    </article>
  );
}
export function Grid({
  items,
  list = false,
  move = false,
}: {
  items: Product[];
  list?: boolean;
  move?: boolean;
}) {
  return items.length ? (
    <div className={list ? "list" : "cards"}>
      {items.map((p) => (
        <Card key={p.id} p={p} move={move} />
      ))}
    </div>
  ) : (
    <Empty />
  );
}
export function Empty({ text = "No matches yet. Try clearing a filter." }) {
  return (
    <div className="empty">
      <img width="58" src="/icon.svg" alt="" />
      <h3>{text}</h3>
      <Link className="btn" href="/shop">
        Continue shopping
      </Link>
    </div>
  );
}
export function Carousel({ ids }: { ids: number[] }) {
  return (
    <Swiper
      modules={[Navigation]}
      navigation
      slidesPerView={1.65}
      spaceBetween={16}
      breakpoints={{
        650: { slidesPerView: 3 },
        1000: { slidesPerView: 4, spaceBetween: 26 },
      }}
    >
      {ids.map((i) => (
        <SwiperSlide key={i}>
          <Card p={products[i]} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
