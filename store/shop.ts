import { create } from "zustand";
import { persist } from "zustand/middleware";
import { products, unit } from "@/data/products";
export type Line = {
  id: number;
  size: string;
  q: number;
  parts?: number[];
  note?: string;
};
export type Order = {
  id: string;
  items: Line[];
  total: number;
  method: string;
};
type State = {
  bag: Line[];
  likes: number[];
  seen: number[];
  recent: string[];
  orders: Order[];
  coupon: string;
  user: string;
  newsletter: boolean;
  panel: string;
  toast: string;
};
export const useShop = create<State>()(
  persist<State>(
    () => ({
      bag: [],
      likes: [],
      seen: [],
      recent: [],
      orders: [],
      coupon: "",
      user: "",
      newsletter: false,
      panel: "",
      toast: "",
    }),
    {
      name: "bloom-v1",
      skipHydration: true,
      partialize: (s) => ({
        ...s,
        panel: "",
        toast: "",
        bag: s.bag.map((l) => ({ ...l, note: undefined })),
      }),
    },
  ),
);
export const set = useShop.setState,
  get = useShop.getState;
let timer: ReturnType<typeof setTimeout>;
export function notify(toast: string) {
  set({ toast });
  clearTimeout(timer);
  timer = setTimeout(() => set({ toast: "" }), 2600);
}
export function recent(key: "recent" | "seen", v: string | number) {
  set({ [key]: [v, ...get()[key].filter((x) => x !== v)].slice(0, 6) });
}
export const cost = (l: Line) =>
  l.q *
  (l.parts
    ? l.parts.reduce((a, n, i) => a + n * products[20 + i].price, 0)
    : unit(products[l.id], l.size));
export const count = (lines: Line[]) => lines.reduce((a, l) => a + l.q, 0);
export function change(line: Line, index = -1, buy = false) {
  const bag = get().bag.slice();
  if (index < 0 && !line.parts) {
    index = bag.findIndex(
      (l) => !l.parts && l.id === line.id && l.size === line.size,
    );
    if (index >= 0) line = { ...line, q: line.q + bag[index].q };
  }
  if (index < 0) bag.push(line);
  else bag.splice(index, 1, ...(line.q ? [line] : []));
  const over = products.find(
    (p) =>
      bag.reduce(
        (a, l) =>
          a +
          l.q *
            (l.parts
              ? l.parts[p.id - 20] || 0
              : l.id === p.id && l.size === p.sizes[1] && p.group === 2
                ? 2
                : Number(l.id === p.id)),
        0,
      ) > p.stock,
  );
  if (over) {
    notify("Stock limit reached for " + over.name);
    return false;
  }
  set({
    bag,
    coupon: bag.length ? get().coupon : "",
    ...(buy ? { panel: "bag" } : {}),
  });
  if (buy) notify("Added to your bag");
  return true;
}
export function totals(bag: Line[], coupon: string, express = false) {
  const subtotal = bag.reduce((a, l) => a + cost(l), 0),
    discount =
      Math.round(
        subtotal * (coupon === "GREEN20" ? 20 : coupon === "BLOOM10" ? 10 : 0),
      ) / 100,
    delivery = express ? 149 : subtotal > 999 ? 0 : 79;
  return {
    subtotal,
    discount,
    delivery,
    total: subtotal - discount + delivery,
  };
}
