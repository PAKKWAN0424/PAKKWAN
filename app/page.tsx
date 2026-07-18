import type { Metadata } from "next";
import { ProductCarousel } from "./ProductCarousel";
import { CertificationShowcase } from "./CertificationShowcase";
import { MotionDirector } from "./MotionDirector";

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
  { tag: "RADIOS", title: "Two-Way Radios & Professional Devices", text: "Portable and mobile radio solutions including RBT, Baofeng, Hytera, ICOM, Motorola, YAESU and Edge-series models, plus law-enforcement recorders and vehicle communication equipment.", images: productImages.radios, label: "Two-way radios" },
  { tag: "AUDIO", title: "Earpieces, Microphones & PTT Audio", text: "Earphones, acoustic-tube earpieces, speaker microphones, PTT controls and multi-pin audio solutions for GP2000, GP360, CP040, CP185, CP200, CP200D, BF-888S, CLS1410 and universal 3.5 mm devices.", images: productImages.headsets, label: "Earpieces and microphones" },
  { tag: "ANTENNAS", title: "Handheld, Mobile & Vehicle Antennas", text: "Handheld antennas, telescopic whips, flexible antennas, car antennas, magnetic suckers, brackets and connectors for portable, mobile and base-station radio applications.", images: productImages.antennas, label: "Radio antennas" },
  { tag: "ACCESSORIES", title: "More Two-Way Radio Accessories", text: "A complete accessory range including batteries, chargers, six-bay chargers, power supplies, power cables, USB programming cables, adapters, knobs, belt clips, housings, leather cases, dust covers, brackets and replacement connectors.", images: productImages.accessories, label: "Radio accessories" },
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
      <MotionDirector />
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
          <h1><span className="hero-title-mask"><span className="hero-title-line">Reliable Connections.</span></span><span className="hero-title-mask"><span className="hero-title-line">Every Time.</span></span></h1>
          <p className="hero-lead">Professional wireless communication equipment and accessories.<br />R&amp;D · Manufacturing · Sales · Channel Services</p>
          <div className="hero-actions"><a className="button primary" href="#business">Explore Products</a><a className="button ghost" href="#about">About RBT</a></div>
        </div>
        <div className="hero-visual" aria-label="RBT wireless communication product portfolio and factory"><div className="hero-product hero-product-main"><img src="/featured/product-portfolio.png" alt="RBT two-way radio and antenna portfolio" /></div><div className="hero-product hero-product-secondary"><img src="/featured/factory-floor.jpg" alt="RBT wireless communication production floor" /></div><span className="visual-note">RBT PRODUCT SYSTEM</span></div>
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
        <div className="section-title-row"><div><h2>Certified Quality,<br />Verified Reliability.</h2></div><p>Scroll into the section to reveal selected CE and RoHS compliance documents. The centre certificate stays in focus while the adjacent documents recede softly.</p></div>
        <CertificationShowcase />
      </section>

      <section className="section business" id="business">
        <div className="section-title-row"><div><h2>Wireless Communication,<br />End to End.</h2></div><p>From complete radios and accessories to antennas and supporting components, we provide flexible one-stop solutions for professional communication needs.</p></div>
        <div className="business-catalog"><div><small>PRODUCT TYPE DIRECTORY</small><h3>Explore our complete product system.</h3><p>Radios, audio accessories, antennas, power products, housings, cables, adapters and supporting components.</p></div><img src="/featured/product-type-list.png" alt="RBT product type directory" /></div>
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
