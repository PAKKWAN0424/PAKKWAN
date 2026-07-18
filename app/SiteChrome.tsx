import type { ReactNode } from "react";
import Link from "next/link";
import { LanguageToggle } from "./LanguageToggle";

export function L({ en, zh }: { en: ReactNode; zh: ReactNode }) {
  return <><span data-lang-en>{en}</span><span data-lang-zh>{zh}</span></>;
}

const links = [
  ["/", "HOME", "首页"],
  ["/products", "PRODUCTS", "产品"],
  ["/news", "NEWS", "动态"],
  ["/about", "ABOUT US", "关于我们"],
  ["/contact", "CONTACT US", "联系我们"],
] as const;

export function SiteHeader({ active = "HOME" }: { active?: string }) {
  return <header className="site-header site-header-pages">
    <Link className="brand" href="/" aria-label="瑞博通首页">
      <span className="brand-logo-wrap"><img className="brand-logo" src="/rbt-logo.avif" alt="RBT 瑞博通" decoding="async" /></span>
      <span><b>瑞博通</b><small>RUIBOTONG TRADING</small></span>
    </Link>
    <nav className="main-nav" aria-label="Primary navigation">
      {links.map(([href, en, zh]) => <a key={href} href={href} className={active === en ? "active" : ""}><L en={en} zh={zh} /></a>)}
    </nav>
    <LanguageToggle />
  </header>;
}

export function SiteFooter() {
  return <footer className="site-footer-dark">
    <div className="footer-company">
      <img src="/rbt-logo.avif" alt="RBT Ruibotong" loading="lazy" decoding="async" />
      <p><L en="Ruibotong Trading supplies professional two-way radios and wireless communication accessories from Guangzhou, China." zh="瑞博通贸易位于中国广州，专注对讲机整机及无线通信配件的生产、供应与配套服务。" /></p>
      <span>RBT · WIRELESS COMMUNICATION</span>
    </div>
    <div><h3><L en="Quick Links" zh="快速链接" /></h3>{links.map(([href,en,zh]) => <a key={href} href={href}><L en={en} zh={zh} /></a>)}</div>
    <div><h3><L en="Product Lines" zh="产品系列" /></h3><a href="/products#radios"><L en="Two-Way Radios" zh="对讲机整机" /></a><a href="/products#audio"><L en="Audio Accessories" zh="音频配件" /></a><a href="/products#antennas"><L en="Antennas" zh="天线产品" /></a><a href="/products#accessories"><L en="Power & Components" zh="电源与其他配件" /></a></div>
    <div className="footer-contact"><h3><L en="Contact" zh="联系我们" /></h3><a href="mailto:rbtradio@outlook.com">✉ rbtradio@outlook.com</a><a href="tel:+8613822186571">☎ +86 138 2218 6571</a><p>⌖ <L en="Xingzhiguang Electronics City, Yuexiu District, Guangzhou, China" zh="中国广东省广州市越秀区大沙头三马路兴之光电器城" /></p></div>
    <div className="footer-legal">© 2026 RUIBOTONG TRADING CO., LTD.</div>
  </footer>;
}
