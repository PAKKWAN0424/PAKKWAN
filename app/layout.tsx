import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "ruibotong-radio.pakkwan0424.chatgpt.site";
  const protocol = requestHeaders.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: "瑞博通贸易有限公司｜Ruibotong Trading",
    description: "专业无线通信设备与配件制造商，提供对讲机整机、配件、品牌代理与研发定制服务。",
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: {
      title: "Products for Every Connection.｜RBT",
      description: "Explore 162 two-way radios, audio accessories, antennas, batteries, chargers and supporting components.",
      type: "website",
      images: [{ url: `${origin}/og.png`, width: 1731, height: 909, alt: "RBT wireless communication product catalog" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Products for Every Connection.｜RBT",
      description: "162 products across 45 professional wireless communication lines.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
