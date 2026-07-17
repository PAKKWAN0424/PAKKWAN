import type { Metadata } from "next";
import { ProductCarousel } from "./ProductCarousel";

export const metadata: Metadata = {
  title: "瑞博通贸易有限公司｜无线通信设备与配件",
  description: "瑞博通贸易有限公司专注对讲机整机、无线通信配件、品牌代理与研发定制。",
};

const productImages = {
  radios: Array.from({ length: 13 }, (_, i) => `/products/radios/image${i + 1}.png`),
  headsets: Array.from({ length: 10 }, (_, i) => `/products/headsets/image${i + 1}.png`),
  antennas: Array.from({ length: 12 }, (_, i) => `/products/antennas/image${i + 1}.png`),
  accessories: Array.from({ length: 19 }, (_, i) => `/products/accessories/image${i + 1}.png`),
};

const businesses = [
  { tag: "RADIOS", title: "Two-Way Radio Products", text: "Our range includes KD-UV1, AR-152, RBT-777S, RBT-F8+, RBT-F9HP, RBT-8000D, RBT-888S, UV9RPLUS, BF-UV10, the BF series, UV-S9 and DSJ body-worn recording devices.", images: productImages.radios, label: "Two-way radios" },
  { tag: "AUDIO", title: "Earpieces & Speaker Microphones", text: "Solutions for GP2000, GP360, CP040, CP185, CP200, CP200D, BF-888S, CLS1410, GP338-PLUS and universal 3.5 mm devices, including ear hooks, acoustic tubes, PTT controls and multiple connector types.", images: productImages.headsets, label: "Earpieces and microphones" },
  { tag: "ANTENNAS", title: "Professional Antenna Products", text: "Handheld radio antennas including RH775, RH660S, RH770, PHD-771, RH771, RH-205, AL-800 and NH-31, with telescopic and flexible whip designs for different devices and operating environments.", images: productImages.antennas, label: "Radio antennas" },
  { tag: "ACCESSORIES", title: "Components & Support", text: "A broad accessory range covering radio housings, belt clips, programming cables, speaker microphones, DC power leads, chargers, duplexers, surge protectors, mobile antennas, adapters and mounting components.", images: productImages.accessories, label: "Radio accessories" },
];

const brandRows = [
  [
    { name: "Hytera", logo: "/brands/image1.png" },
    { name: "MAXTON", logo: "/brands/image2.jpeg" },
    { name: "ICOM", logo: "/brands/image3.png" },
    { name: "WALN", logo: "/brands/image4.jpeg" },
  ],
  [
    { name: "QUANSHENG", logo: "/brands/image5.png" },
    { name: "BFDX", logo: "/brands/image6.jpeg" },
    { name: "Kirisun", logo: "/brands/image7.png" },
  ],
  [
    { name: "Motorola", logo: "/brands/image8.png" },
    { name: "Baofeng", logo: "/brands/image9.png" },
    { name: "YAESU", logo: "/brands/image10.png" },
    { name: "TYT", logo: "/brands/image11.png" },
  ],
];

function ImageSlot({ label, ratio = "16:9", dark = false }: { label: string; ratio?: string; dark?: boolean }) {
  return (
    <div className={`image-slot ${dark ? "image-slot-dark" : ""}`} style={{ aspectRatio: ratio.replace(":", " / ") }}>
      <span className="slot-cross" aria-hidden="true" />
      <span className="slot-label">{label}</span>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="瑞博通首页">
          <span className="brand-logo-wrap"><img className="brand-logo" src="/rbt-logo.png" alt="RBT 瑞博通" /></span>
          <span><b>瑞博通</b><small>RUIBOTONG TRADING</small></span>
        </a>
        <nav aria-label="主导航">
          <a href="#about">关于我们</a><a href="#business">核心业务</a><a href="#brands">合作品牌</a>
        </nav>
        <a className="header-contact" href="#contact">联系我们 <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <h1>Reliable Connections.<br />Every Time.</h1>
          <p className="hero-lead">Professional wireless communication equipment and accessories.<br />R&amp;D · Manufacturing · Sales · Channel Services</p>
          <div className="hero-actions"><a className="button primary" href="#business">Explore Products</a><a className="button ghost" href="#about">About RBT</a></div>
        </div>
        <div className="hero-visual" aria-label="RBT factory and wireless communication product portfolio"><div className="hero-product hero-product-main"><img src="/featured/factory-floor.jpg" alt="RBT wireless communication production floor" /></div><div className="hero-product hero-product-secondary"><img src="/featured/product-portfolio.png" alt="RBT two-way radio and antenna portfolio" /></div><span className="visual-note">RBT PRODUCT SYSTEM</span></div>
        <div className="hero-stats"><div><strong>20+</strong><span>Years of Experience</span></div><div><strong>11</strong><span>Partner Brands</span></div></div>
        <a className="scroll" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <section className="section about" id="about">
        <video className="about-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
          <source src="/about-background.mp4" type="video/mp4" />
        </video>
        <div className="about-shade" aria-hidden="true" />
        <div className="about-content">
          <div className="about-title"><h2><span>20+ Years</span><br />of Focus in Wireless<br />Communications.</h2></div>
          <div className="about-glass">
            <p className="about-label">RUIBOTONG TRADING CO., LTD.</p>
            <p className="lead">A professional manufacturer of wireless communication accessories based in Guangzhou, China.</p>
            <p>With integrated R&amp;D, production and sales capabilities, our product portfolio covers two-way radios and a complete range of accessories. We put quality first to deliver stable, dependable products for long-term partnerships.</p>
            <div className="quote"><span>“</span><p>Quality First<br /><small>The foundation of every lasting partnership.</small></p></div>
          </div>
        </div>
      </section>

      <section className="section certifications">
        <div className="section-title-row"><div><h2>国际标准，可靠验证</h2></div><p>严格遵循行业质量与安全标准，持续完善产品合规体系。</p></div>
        <div className="cert-grid"><div className="cert-main"><ImageSlot label="认证证书组合图 · 建议透明 PNG / 高清扫描件" ratio="16:9" /></div>{["CE", "RoHS", "IP54", "IP56"].map((x) => <div className="cert-badge" key={x}><strong>{x}</strong><small>CERTIFIED</small></div>)}</div>
      </section>

      <section className="section business" id="business">
        <div className="section-title-row"><div><h2>Wireless Communication,<br />End to End.</h2></div><p>From complete radios and accessories to antennas and supporting components, we provide flexible one-stop solutions for professional communication needs.</p></div>
        <div className="business-catalog"><div><small>PRODUCT TYPE DIRECTORY</small><h3>Explore our complete product system.</h3><p>Radios, audio accessories, antennas, power products, housings, cables, adapters and supporting components.</p></div><img src="/featured/product-type-list.png" alt="RBT product type directory" /></div>
        <div className="business-index">{businesses.map((item) => <a href={`#line-${item.tag.toLowerCase()}`} key={item.tag}><img src={item.images[0]} alt="" /><span><small>{item.tag}</small><strong>{item.title}</strong></span><b>↗</b></a>)}</div>
        <div className="business-grid">{businesses.map((item, i) => <article id={`line-${item.tag.toLowerCase()}`} key={item.title}><div className="business-image"><ProductCarousel images={item.images} label={item.label} /><span>0{i + 1}</span></div><p className="business-tag">{item.tag}</p><h3>{item.title}</h3><p>{item.text}</p><a href="#contact">Enquire about this line ↗</a></article>)}</div>
      </section>

      <section className="section brands" id="brands">
        <div className="section-title-row"><div><h2>Connected with<br />Leading Brands.</h2></div><p>Long-standing channel relationships across the professional wireless communication industry.</p></div>
        <div className="brand-honeycomb" aria-label="Partner brands">
          {brandRows.map((row, rowIndex) => <div className="brand-row" key={rowIndex}>
            {row.map((brand) => <div className="brand-bubble" key={brand.name} tabIndex={0}>
              <span className="brand-icon"><img src={brand.logo} alt={`${brand.name} logo`} /></span>
              <strong>{brand.name}</strong>
            </div>)}
          </div>)}
        </div>
      </section>

      <footer className="contact" id="contact">
        <div className="contact-top"><div><span className="footer-logo-wrap"><img src="/rbt-logo.png" alt="RBT Ruibotong company logo" /></span></div><p>Wireless Communication Equipment &amp; Accessories<br />Manufacturing · Trading · Custom Solutions</p></div>
        <h2>Let&apos;s Build a<br />Reliable Connection<span>.</span></h2>
        <div className="contact-grid"><div><small>PHONE</small><a href="tel:+8613822186571">+86 138 2218 6571</a></div><div><small>EMAIL</small><a href="mailto:rbtradio@outlook.com">rbtradio@outlook.com</a></div><div><small>WEBSITE</small><a href="https://www.rbtradio.com">www.rbtradio.com</a></div><div><small>ADDRESS</small><p>Xingzhiguang Electronics City, Dashatou 3rd Road,<br />Yuexiu District, Guangzhou, Guangdong, China</p></div></div>
        <div className="contact-bottom"><span>© 2026 RUIBOTONG TRADING CO., LTD.</span><span>RBT / 桦通电子</span><a href="#top">返回顶部 ↑</a></div>
      </footer>
    </main>
  );
}
