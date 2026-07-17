import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "瑞博通贸易有限公司｜Ruibotong Trading",
  description: "专业无线通信设备与配件制造商，提供对讲机整机、配件、品牌代理与研发定制服务。",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
