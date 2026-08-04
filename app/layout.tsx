import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "至善永續影響力報告｜公開資料映射版 v0.2",
  description: "以公開資料製作的至善基金會永續影響力報告書低擬真概念網站。",
  openGraph: {
    title: "至善永續影響力報告｜公開資料映射版 v0.2",
    description: "陪伴亞洲兒少，從獲得支持走向自主發展。",
    images: [{ url: "/og.png", width: 1732, height: 906, alt: "至善永續影響力報告概念網站" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "至善永續影響力報告｜公開資料映射版 v0.2",
    description: "陪伴亞洲兒少，從獲得支持走向自主發展。",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-Hant"><body>{children}</body></html>;
}
