import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import { CheckCircle, Trash2 } from "lucide-react";
import {
  useShop,
  set,
  change,
  notify,
  cost,
  totals,
  Line,
  Order,
} from "@/store/shop";
import { products, money } from "@/data/products";
import { Qty, Empty } from "../products/cards";
function Items({ items, edit = false }: { items: Line[]; edit?: boolean }) {
  return (
    <>
      {items.map((l, i) => (
        <div className="item" key={i}>
          <img width="76" src={products[l.id].images[0]} alt="" />
          <div>
            {l.parts ? "Custom bouquet" : products[l.id].name} · {l.size}
            <p>
              {l.parts
                ?.map((q, j) => (q ? q + " × " + products[20 + j].name : ""))
                .filter(Boolean)
                .join(", ")}{" "}
              {l.note}
            </p>
            {edit ? (
              <Qty n={l.q} update={(q) => change({ ...l, q }, i)} />
            ) : (
              " × " + l.q
            )}
          </div>
          <div>
            {money(cost(l))}
            {edit && (
              <button
                aria-label="Remove"
                onClick={() => change({ ...l, q: 0 }, i)}
              >
                <Trash2 />
              </button>
            )}
          </div>
        </div>
      ))}
    </>
  );
}
function Summary({ express = false }) {
  const { bag, coupon } = useShop();
  return (
    <div>
      {Object.entries(totals(bag, coupon, express)).map(([k, v]) => (
        <div
          className="flex justify-between capitalize py-2 last:font-bold"
          key={k}
        >
          {k}
          <span>
            {k === "discount" ? "− " : ""}
            {money(v)}
          </span>
        </div>
      ))}
    </div>
  );
}
export function Cart({ drawer = false }) {
  const { bag, coupon } = useShop(),
    [code, input] = useState(coupon);
  return (
    <section className="narrow stack">
      <h2>Shopping bag</h2>
      {!bag.length ? (
        <Empty text="Your bag is empty" />
      ) : (
        <>
          <Items items={bag} edit />
          <form
            className="row"
            onSubmit={(e) => {
              e.preventDefault();
              let c = code.trim().toUpperCase();
              if (["GREEN20", "BLOOM10", ""].includes(c)) {
                set({ coupon: c });
                notify(c ? "Coupon applied" : "Coupon cleared");
              } else notify("Unknown code. Try BLOOM10");
            }}
          >
            <input
              placeholder="Coupon · try BLOOM10"
              value={code}
              onChange={(e) => input(e.target.value)}
            />
            <button>Apply</button>
          </form>
          {coupon && (
            <button
              onClick={() => {
                input("");
                set({ coupon: "" });
              }}
            >
              {coupon} ×
            </button>
          )}
          <Summary />
          <Link className="btn" href="/checkout">
            Checkout
          </Link>
          {drawer && <Link href="/cart">View bag →</Link>}
          <Link href="/shop">Continue shopping</Link>
        </>
      )}
    </section>
  );
}
const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number"),
  address: z.string().trim().min(6, "Include house and street"),
  city: z.string().trim().min(2, "Enter city"),
  state: z.string().trim().min(2, "Enter state"),
  pin: z.string().regex(/^[1-9]\d{5}$/, "Enter a 6-digit PIN"),
});
type Fields = z.infer<typeof schema>;
const groups: (keyof Fields)[][] = [
  ["name", "email", "phone"],
  ["address", "city", "state", "pin"],
  [],
  [],
  [],
];
export function Checkout() {
  const { bag, coupon, orders } = useShop(),
    router = useRouter();
  const [step, next] = useState(0),
    [delivery, ship] = useState("Standard"),
    [method, pay] = useState("Cash on Delivery");
  const {
    register,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<Fields>({ resolver: zodResolver(schema) });
  if (!bag.length) return <Empty text="Your bag is empty" />;
  return (
    <section className="narrow stack">
      <small>Simulated checkout · Use fictional details only</small>
      <h2>
        {step + 1}.{" "}
        {
          [
            "Contact information",
            "Delivery address",
            "Delivery method",
            "Simulated payment",
            "Order review",
          ][step]
        }
      </h2>
      <progress max="5" value={step + 1} />
      <form
        className="stack"
        onSubmit={async (e) => {
          e.preventDefault();
          if (step < 4) {
            if (
              step >= 2 ||
              (await trigger(groups[step], { shouldFocus: true }))
            )
              next(step + 1);
            return;
          }
          if (!(await trigger())) return;
          const order = {
            id: "BR" + Date.now(),
            items: bag.map((l) => ({ ...l, note: undefined })),
            method: delivery + " · " + method,
            total: totals(bag, coupon, delivery === "Express").total,
          };
          set({ orders: [order, ...orders], bag: [], coupon: "" });
          router.replace("/confirmation");
        }}
      >
        {groups[step].map((k) => (
          <label className="capitalize" key={k}>
            {k === "pin" ? "PIN code" : k === "name" ? "Full name" : k}
            <input
              {...register(k)}
              inputMode={["pin", "phone"].includes(k) ? "numeric" : "text"}
            />
            <strong role="alert">{errors[k]?.message}</strong>
          </label>
        ))}
        {step === 2 && (
          <select
            aria-label="Delivery method"
            value={delivery}
            onChange={(e) => ship(e.target.value)}
          >
            <option value="Standard">Standard · 3–5 days</option>
            <option value="Express">Express · 1–2 days · ₹149</option>
          </select>
        )}
        {step === 3 && (
          <select
            aria-label="Payment"
            value={method}
            onChange={(e) => pay(e.target.value)}
          >
            <option>Cash on Delivery</option>
            <option>UPI</option>
            <option>Credit or Debit Card</option>
          </select>
        )}
        {step === 4 && (
          <>
            <p>{Object.values(getValues()).join(" · ")}</p>
            <p>
              {delivery} · {method}
            </p>
            <Items items={bag} />
          </>
        )}
        <Summary express={delivery === "Express"} />
        <button className="btn">
          {step === 4 ? "Place demo order" : "Continue"}
        </button>
        {step > 0 && (
          <button type="button" onClick={() => next(step - 1)}>
            Back
          </button>
        )}
      </form>
    </section>
  );
}
export function Orders({ success = false }) {
  let orders = useShop((s) => s.orders);
  return (
    <section className="narrow stack">
      {!orders.length ? (
        <Empty text="No demo orders yet" />
      ) : (
        <>
          {success && (
            <motion.div initial={{ scale: 0.3 }} animate={{ scale: 1 }}>
              <CheckCircle size={60} />
            </motion.div>
          )}
          <h2>{success ? "Thank you for your order" : "Order history"}</h2>
          {orders.slice(0, success ? 1 : undefined).map((o: Order) => (
            <div key={o.id}>
              <b>
                {o.id} · {money(o.total)}
              </b>
              <p>
                {o.method} · Fictional delivery in{" "}
                {o.method.startsWith("Express") ? "1–2" : "3–5"} days
              </p>
              <Items items={o.items} />
            </div>
          ))}
          <Link className="btn" href="/shop">
            Continue shopping
          </Link>
        </>
      )}
    </section>
  );
}
