import { notFound } from "next/navigation";
import { products, collections, categories, slug } from "@/data/products";
import { articles } from "@/data/articles";
import Page from "@/components/layout/page";
const routes = [
  "",
  "shop",
  "plants",
  "collections",
  "wishlist",
  "cart",
  "checkout",
  "confirmation",
  "login",
  "registration",
  "profile",
  "orders",
  "about",
  "contact",
  "journal",
  "search",
  "faq",
  "plant-care",
  "quiz",
  "bouquet-builder",
  "gift-finder",
  ...categories.map(slug),
  ...products.map((p) => "product/" + p.slug),
  ...collections.map((c) => "collections/" + slug(c)),
  ...articles.map(([a]) => "journal/" + slug(a)),
];
type Props = {
  params: Promise<{ path?: string[] }>;
  searchParams: Promise<{ q?: string }>;
};
export async function generateMetadata({ params }: Props) {
  const key = (await params).path?.at(-1);
  return key
    ? {
        title:
          key.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase()) +
          " | Bloom & Root",
      }
    : {};
}
export default async function Route({ params, searchParams }: Props) {
  const path = (await params).path?.join("/") || "";
  if (!routes.includes(path)) notFound();
  return (
    <Page
      path={path}
      query={path === "search" ? String((await searchParams).q || "") : ""}
    />
  );
}
