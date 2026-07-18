import type { Metadata } from "next";
import { ProductCarousel } from "./ProductCarousel";
import { CertificationShowcase } from "./CertificationShowcase";
import { MotionDirector } from "./MotionDirector";
import { LanguageToggle } from "./LanguageToggle";
import type { ReactNode } from "react";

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
  { tag: "RADIOS", tagZh: "整机", title: "Two-Way Radios & Professional Devices", titleZh: "对讲机整机与专业设备", text: "Portable and mobile radio solutions including RBT, Baofeng, Hytera, ICOM, Motorola, YAESU and Edge-series models, plus law-enforcement recorders and vehicle communication equipment.", textZh: "提供 RBT、宝峰、海能达、ICOM、Motorola、YAESU 与 Edge 系列便携式及车载对讲机，并涵盖执法记录设备和车辆通信产品。", images: productImages.radios, label: "Two-way radios" },
  { tag: "AUDIO", tagZh: "音频", title: "Earpieces, Microphones & PTT Audio", titleZh: "耳机、麦克风与 PTT 音频配件", text: "Earphones, acoustic-tube earpieces, speaker microphones, PTT controls and multi-pin audio solutions for GP2000, GP360, CP040, CP185, CP200, CP200D, BF-888S, CLS1410 and universal 3.5 mm devices.", textZh: "提供耳挂、透明空气导管耳机、扬声器麦克风、PTT 按键和多针接口音频方案，适配多种专业对讲机及通用 3.5 mm 设备。", images: productImages.headsets, label: "Earpieces and microphones" },
  { tag: "ANTENNAS", tagZh: "天线", title: "Handheld, Mobile & Vehicle Antennas", titleZh: "手持、移动与车载天线", text: "Handheld antennas, telescopic whips, flexible antennas, car antennas, magnetic suckers, brackets and connectors for portable, mobile and base-station radio applications.", textZh: "覆盖手持天线、伸缩天线、柔性鞭状天线、车载天线、磁吸底座、安装支架与连接器，适用于便携、移动和基站通信场景。", images: productImages.antennas, label: "Radio antennas" },
  { tag: "ACCESSORIES", tagZh: "更多配件", title: "More Two-Way Radio Accessories", titleZh: "更多对讲机配件", text: "A complete accessory range including batteries, chargers, six-bay chargers, power supplies, power cables, USB programming cables, adapters, knobs, belt clips, housings, leather cases, dust covers, brackets and replacement connectors.", textZh: "完整配件范围包括电池、充电器、六联充、电源、电源线、USB 写频线、转接头、旋钮、背夹、外壳、皮套、防尘盖、支架和替换连接器。", images: productImages.accessories, label: "Radio accessories" },
];

const catalogGroups = [
  { en: "RADIO SYSTEMS", zh: "整机设备", items: [["Two-way radios", "对讲机整机"], ["Law-enforcement recorders", "执法记录仪"], ["Mobile radios", "车载台"], ["Vehicle intercoms", "车辆通信设备"]] },
  { en: "AUDIO", zh: "音频配件", items: [["Earpieces", "耳机"], ["Speaker microphones", "手咪"], ["PTT headsets", "PTT 耳麦"], ["Acoustic tubes", "透明空气导管"]] },
  { en: "POWER", zh: "电源产品", items: [["Batteries", "电池"], ["Chargers", "充电器"], ["Six-bay chargers", "六联充"], ["Power supplies", "电源"]] },
  { en: "ANTENNAS", zh: "天线系统", items: [["Handheld antennas", "手持天线"], ["Car antennas", "车载天线"], ["Magnetic mounts", "磁吸底座"], ["Connectors", "连接器"]] },
  { en: "COMPONENTS", zh: "结构配件", items: [["Housings", "外壳"], ["Belt clips", "背夹"], ["Knobs", "旋钮"], ["Adapters", "转接头"]] },
  { en: "CABLES & MOUNTS", zh: "线材与安装", items: [["USB programming cables", "USB 写频线"], ["Power cables", "电源线"], ["Dust covers", "防尘盖"], ["Mounting brackets", "安装支架"]] },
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

function L({ en, zh }: { en: ReactNode; zh: ReactNode }) {
  return <><span data-lang-en>{en}</span><span data-lang-zh>{zh}</span></>;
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
        <nav aria-label="Primary navigation">
          <a href="#about"><L en="About" zh="关于我们" /></a><a href="#business"><L en="Business" zh="核心业务" /></a><a href="#brands"><L en="Brands" zh="合作品牌" /></a>
        </nav>
        <div className="header-actions"><LanguageToggle /><a className="header-contact" href="#contact"><L en="Contact Us" zh="联系我们" /> <span>↗</span></a></div>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <h1><span className="hero-title-mask"><span className="hero-title-line"><L en="Reliable Connections." zh="让每一次通信" /></span></span><span className="hero-title-mask"><span className="hero-title-line"><L en="Every Time." zh="稳定而可靠。" /></span></span></h1>
          <p className="hero-lead"><L en={<>Professional wireless communication equipment and accessories.<br />R&amp;D · Manufacturing · Sales · Channel Services</>} zh={<>专业无线通信设备与配件制造商<br />研发 · 生产 · 销售 · 渠道服务</>} /></p>
          <div className="hero-actions"><a className="button primary" href="#business"><L en="Explore Products" zh="探索产品" /></a><a className="button ghost" href="#about"><L en="About RBT" zh="关于瑞博通" /></a></div>
        </div>
        <div className="hero-visual" aria-label="RBT wireless communication product portfolio and factory"><div className="hero-product hero-product-main"><img src="/featured/product-portfolio.png" alt="RBT two-way radio and antenna portfolio" /></div><div className="hero-product hero-product-secondary"><img src="/featured/factory-floor.jpg" alt="RBT wireless communication production floor" /></div><span className="visual-note">RBT PRODUCT SYSTEM</span></div>
        <a className="scroll" href="#about"><L en="SCROLL TO EXPLORE" zh="向下探索" /> <span>↓</span></a>
      </section>

      <section className="section about" id="about">
        <video className="about-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
          <source src="/about-background.mp4" type="video/mp4" />
        </video>
        <div className="about-shade" aria-hidden="true" />
        <div className="about-content">
          <div className="about-title"><h2><L en={<><span className="accent">20+ Years</span><br />of Focus in Wireless<br />Communications.</>} zh={<>20+ 年<br />专注无线<br />通信领域。</>} /></h2></div>
          <div className="about-glass">
            <p className="about-label">RUIBOTONG TRADING CO., LTD.</p>
            <p className="lead"><L en="Based in Guangzhou, RBT has worked with two-way radios and wireless communication accessories for more than 20 years." zh="瑞博通位于广州，二十多年来一直从事对讲机及无线通信配件的生产与销售。" /></p>
            <p><L en="Our range includes complete radios, earpieces, microphones, antennas, batteries, chargers, cables and replacement parts. We focus on consistent quality, dependable delivery and straightforward communication, with matching and custom solutions available when required." zh="产品包括对讲机整机、耳机麦克风、天线、电池、充电器、线材及其他配件。我们重视产品稳定性、交期和沟通效率，也可根据客户需求提供配套及定制服务。" /></p>
            <div className="quote"><span>“</span><p><L en={<>Built to Work. Made to Last.<br /><small>Reliable products and responsive service.</small></>} zh={<>把产品做好，把合作做久。<br /><small>稳定供货，及时响应。</small></>} /></p></div>
          </div>
        </div>
      </section>

      <section className="section certifications">
        <div className="section-title-row certification-heading"><div><h2><L en="Our Certifications." zh="我们的资质" /></h2></div></div>
        <CertificationShowcase />
      </section>

      <section className="section business" id="business">
        <div className="section-title-row"><div><h2><L en={<>Wireless Communication,<br />End to End.</>} zh={<>覆盖无线通信<br />完整产品链路。</>} /></h2></div><p><L en="From complete radios and accessories to antennas and supporting components, we provide flexible one-stop solutions for professional communication needs." zh="从对讲机整机、音频配件到天线和支撑组件，为专业通信需求提供灵活的一站式解决方案。" /></p></div>
        <div className="business-catalog"><div className="catalog-intro"><small><L en="PRODUCT TYPE DIRECTORY" zh="产品类型目录" /></small><h3><L en="Explore our complete product system." zh="探索完整的产品体系。" /></h3><p><L en="Radios, audio accessories, antennas, power products, cables and supporting components." zh="对讲机整机、音频配件、天线、电源产品、线材及相关组件。" /></p></div><div className="catalog-list">{catalogGroups.flatMap((group) => group.items).map(([en, zh]) => <span key={en}><L en={en} zh={zh} /></span>)}</div></div>
        <div className="business-grid">{businesses.map((item, i) => <article id={`line-${item.tag.toLowerCase()}`} key={item.title}><div className="business-image"><ProductCarousel images={item.images} label={item.label} /><span>0{i + 1}</span></div><p className="business-tag"><L en={item.tag} zh={item.tagZh} /></p><h3><L en={item.title} zh={item.titleZh} /></h3><p><L en={item.text} zh={item.textZh} /></p><a href="#contact"><L en="Enquire about this line ↗" zh="咨询此产品线 ↗" /></a></article>)}</div>
      </section>

      <section className="section brands" id="brands">
        <div className="section-title-row"><div><h2><L en={<>Connected with<br />Leading Brands.</>} zh={<>携手优秀品牌，<br />连接专业市场。</>} /></h2></div><p><L en="Long-standing channel relationships across the professional wireless communication industry." zh="与专业无线通信行业品牌建立长期、稳定的渠道合作关系。" /></p></div>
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
        <div className="contact-brand"><span className="footer-logo-wrap"><img src="/rbt-logo.png" alt="RBT Ruibotong company logo" /></span><p><L en="Wireless Communication Equipment & Accessories" zh="无线通信设备与配件" /></p></div>
        <div className="contact-grid">
          <div className="contact-card"><span className="contact-icon" aria-hidden="true">✉</span><h3><L en="Email" zh="邮箱" /></h3><a href="mailto:rbtradio@outlook.com">rbtradio@outlook.com</a></div>
          <div className="contact-card"><span className="contact-icon" aria-hidden="true">⌖</span><h3><L en="Address" zh="地址" /></h3><p><L en="Xingzhiguang Electronics City, Dashatou 3rd Road, Yuexiu District, Guangzhou, Guangdong, China" zh="中国广东省广州市越秀区大沙头三马路兴之光电器城" /></p></div>
          <div className="contact-card"><span className="contact-icon" aria-hidden="true">☎</span><h3><L en="Phone" zh="电话" /></h3><a href="tel:+8613822186571">+86 138 2218 6571</a></div>
        </div>
        <div className="contact-form-wrap">
          <div className="contact-form-title"><small>RBT / RUIBOTONG</small><h2><L en="Contact Us" zh="联系我们" /></h2><p><L en="Tell us what products or solutions you need. We will get back to you as soon as possible." zh="请告诉我们您需要的产品或方案，我们会尽快与您联系。" /></p></div>
          <form className="contact-form" action="mailto:rbtradio@outlook.com" method="post" encType="text/plain">
            <label><span><L en="Company Name" zh="公司名称" /></span><input type="text" name="company" autoComplete="organization" /></label>
            <label><span>* <L en="Email" zh="邮箱" /></span><input type="email" name="email" autoComplete="email" required /></label>
            <label><span>* <L en="Phone" zh="电话" /></span><input type="tel" name="phone" autoComplete="tel" required /></label>
            <label><span><L en="Website" zh="网站" /></span><input type="url" name="website" autoComplete="url" /></label>
            <label className="message-field"><span>* <L en="Message" zh="留言内容" /></span><textarea name="message" rows={6} required /></label>
            <button type="submit"><L en="Send Inquiry ↗" zh="发送咨询 ↗" /></button>
          </form>
        </div>
        <div className="contact-bottom"><span>© 2026 RUIBOTONG TRADING CO., LTD.</span><span>www.rbtradio.com</span><a href="#top"><L en="BACK TO TOP ↑" zh="返回顶部 ↑" /></a></div>
      </footer>
    </main>
  );
}
