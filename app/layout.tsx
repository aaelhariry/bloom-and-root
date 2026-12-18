import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "lenis/dist/lenis.css";
import "./style.css";
import Shell from "@/components/layout/shell";
const title = "Bloom & Root · Bring Nature Closer",
  description =
    "Shop indoor plants, fresh flowers, thoughtful bouquets and botanical home decor.";
export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title,
  description,
  openGraph: { title, description, images: ["/images/hero.webp"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
import "./responsive.css";
