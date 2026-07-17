import type { Metadata } from "next";
import { ProductCarousel } from "./ProductCarousel";

export const metadata: Metadata = {
  title: "瑞博通贸易有限公司｜无线通信设备与配件",
  description: "瑞博通贸易有限公司专注对讲机整机、无线通信配件、品牌代理与研发定制。",
};

const strengths = [
  ["01", "质量管理体系", "从原材料、半成品到成品，均经过严格测试与检验，确保产品稳定可靠。"],
  ["02", "多品牌合作渠道", "与国内外主流无线通信品牌建立长期代理合作关系，渠道覆盖广泛。"],
  ["03", "产品线齐全", "从对讲机整机到全系列配件，一站式满足客户的多样化采购需求。"],
  ["04", "资质认证齐备", "拥有 CE、RoHS、IP54 / IP56 防护等级及多项合规认证。"],
];

const productImages = {
  radios: Array.from({ length: 13 }, (_, i) => `/products/radios/image${i + 1}.png`),
  headsets: Array.from({ length: 10 }, (_, i) => `/products/headsets/image${i + 1}.png`),
  antennas: Array.from({ length: 12 }, (_, i) => `/products/antennas/image${i + 1}.png`),
};

const businesses = [
  { tag: "整机", title: "对讲机整机产品", text: "覆盖 KD-UV1、AR-152、RBT-777S、RBT-F8+、RBT-F9HP、RBT-8000D、RBT-888S，以及 UV9RPLUS、BF-UV10、BF 系列、UV-S9 与 DSJ 系列执法记录设备。", images: productImages.radios, label: "对讲机" },
  { tag: "配件", title: "耳机与麦克风配件", text: "提供 GP2000、GP360、CP040、CP185、CP200、CP200D、BF-888S、CLS1410、GP338-PLUS 及通用 3.5mm 等耳机麦克风方案，涵盖耳挂、透明空气导管、PTT 按键与多种接口。", images: productImages.headsets, label: "耳机麦克风" },
  { tag: "天线", title: "专业天线产品", text: "手持对讲机天线系列包括 RH775、RH660S、RH770、PHD-771、RH771、RH-205、AL-800、NH-31 等型号，覆盖伸缩式与柔性鞭状结构，满足不同设备与使用场景。", images: productImages.antennas, label: "天线" },
  { tag: "定制", title: "研发与定制", text: "研发、生产、销售一体，可按客户需求定制无线通信配件方案。", placeholder: "建议素材：研发 / 生产现场图", label: "研发定制" },
];

const brands = ["Hytera 海能达", "Motorola 摩托罗拉", "icom", "Kenwood 建伍", "Baofeng 宝峰", "MAXTON 美斯通", "YAESU", "Mag One", "BFDX 北峰", "Vertex Standard", "Kirisun 科立讯", "TYT 特易通", "QUANSHENG"];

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
          <a href="#about">关于我们</a><a href="#advantages">核心优势</a><a href="#business">核心业务</a><a href="#brands">合作品牌</a>
        </nav>
        <a className="header-contact" href="#contact">联系我们 <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow">WIRELESS COMMUNICATION · SINCE 2000</p>
          <h1>让每一次通信<br />稳定而可靠</h1>
          <p className="hero-lead">专业无线通信设备与配件制造商<br />研发 · 生产 · 销售 · 渠道服务</p>
          <div className="hero-actions"><a className="button primary" href="#business">探索产品</a><a className="button ghost" href="#about">了解瑞博通</a></div>
        </div>
        <div className="hero-visual"><ImageSlot dark label="Hero 产品图 / 视频背景 · 建议 1920 × 1080" ratio="16:10" /><span className="visual-note">PRODUCT VISUAL</span></div>
        <div className="hero-stats"><div><strong>20+</strong><span>年行业经验</span></div><div><strong>13+</strong><span>合作品牌</span></div><div><strong>1-STOP</strong><span>整机与配件供应</span></div></div>
        <a className="scroll" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <section className="section about" id="about">
        <video className="about-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
          <source src="/about-background.mp4" type="video/mp4" />
        </video>
        <div className="about-shade" aria-hidden="true" />
        <div className="about-content">
          <div className="about-title"><p className="kicker">01 · ABOUT US</p><h2><span>20+ Years</span><br />of Focus in Wireless<br />Communications.</h2></div>
          <div className="about-glass">
            <p className="about-label">RUIBOTONG TRADING CO., LTD.</p>
            <p className="lead">A professional manufacturer of wireless communication accessories based in Guangzhou, China.</p>
            <p>With integrated R&amp;D, production and sales capabilities, our product portfolio covers two-way radios and a complete range of accessories. We put quality first to deliver stable, dependable products for long-term partnerships.</p>
            <div className="quote"><span>“</span><p>Quality First<br /><small>The foundation of every lasting partnership.</small></p></div>
          </div>
        </div>
      </section>

      <section className="section advantages" id="advantages">
        <div className="section-head light"><p className="kicker">02 · WHY RBT</p><h2>以可靠，建立<br />长期合作。</h2><p>稳定的产品、完整的体系与灵活的服务，是瑞博通持续成长的基础。</p></div>
        <div className="advantage-grid">{strengths.map(([n, title, text]) => <article key={n}><span>{n}</span><div className="icon-box" aria-hidden="true">＋</div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="section certifications">
        <div className="section-title-row"><div><p className="kicker">03 · CERTIFICATIONS</p><h2>国际标准，可靠验证</h2></div><p>严格遵循行业质量与安全标准，持续完善产品合规体系。</p></div>
        <div className="cert-grid"><div className="cert-main"><ImageSlot label="认证证书组合图 · 建议透明 PNG / 高清扫描件" ratio="16:9" /></div>{["CE", "RoHS", "IP54", "IP56"].map((x) => <div className="cert-badge" key={x}><strong>{x}</strong><small>CERTIFIED</small></div>)}</div>
      </section>

      <section className="section business" id="business">
        <div className="section-title-row"><div><p className="kicker">04 · OUR BUSINESS</p><h2>覆盖无线通信全链路</h2></div><p>从整机、配件到品牌渠道和定制研发，为客户提供灵活的一站式解决方案。</p></div>
        <div className="business-grid">{businesses.map((item, i) => <article key={item.title}><div className="business-image">{item.images ? <ProductCarousel images={item.images} label={item.label} /> : <ImageSlot label={item.placeholder ?? "图片素材"} ratio="4:3" />}<span>0{i + 1}</span></div><p className="business-tag">{item.tag}</p><h3>{item.title}</h3><p>{item.text}</p><a href="#contact">咨询此业务 ↗</a></article>)}</div>
      </section>

      <section className="section brands" id="brands">
        <div className="section-title-row"><div><p className="kicker">05 · PARTNERS</p><h2>与优秀品牌，共同连接</h2></div><p>每个卡片均已预留独立 Logo 位置，后续可直接替换品牌素材。</p></div>
        <div className="brand-grid">{brands.map((brand) => <div className="brand-card" key={brand}><span className="brand-logo-slot">LOGO</span><strong>{brand}</strong></div>)}</div>
      </section>

      <footer className="contact" id="contact">
        <div className="contact-top"><div><p className="kicker">06 · CONTACT</p><span className="footer-logo-wrap"><img src="/rbt-logo.png" alt="RBT 瑞博通公司标志" /></span></div><p>无线通信设备与配件<br />制造 · 贸易 · 定制</p></div>
        <h2>期待与您<br />建立连接<span>。</span></h2>
        <div className="contact-grid"><div><small>PHONE</small><a href="tel:+8613822186571">+86 138 2218 6571</a></div><div><small>EMAIL</small><a href="mailto:rbtradio@outlook.com">rbtradio@outlook.com</a></div><div><small>WEBSITE</small><a href="https://www.rbtradio.com">www.rbtradio.com</a></div><div><small>ADDRESS</small><p>中国广东省广州市越秀区<br />大沙头三马路兴之光电器城</p></div></div>
        <div className="contact-bottom"><span>© 2026 RUIBOTONG TRADING CO., LTD.</span><span>RBT / 桦通电子</span><a href="#top">返回顶部 ↑</a></div>
      </footer>
    </main>
  );
}
