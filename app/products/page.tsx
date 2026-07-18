import { L, SiteFooter, SiteHeader } from "../SiteChrome";
import { ProductCatalog } from "./ProductCatalog";
import { ProductsMotion } from "./ProductsMotion";

export default function ProductsPage() {
  return (
    <main className="products-page">
      <ProductsMotion />
      <SiteHeader active="PRODUCTS" />

      <section className="products-hero">
        <div className="products-hero-copy">
          <small className="products-hero-kicker"><L en="RBT PRODUCT SYSTEM · 162 PRODUCTS" zh="瑞博通产品体系 · 162 款产品" /></small>
          <h1>
            <L
              en={<><span className="products-hero-line"><i className="products-hero-word">Products for</i></span><span className="products-hero-line"><i className="products-hero-word accent">Every Connection.</i></span></>}
              zh={<><span className="products-hero-line"><i className="products-hero-word">连接每一种</i></span><span className="products-hero-line"><i className="products-hero-word accent">通信需求。</i></span></>}
            />
          </h1>
          <p><L en="From complete radios to the smallest replacement component, explore the product range we have built around professional wireless communication." zh="从对讲机整机到细小的替换配件，完整呈现我们围绕专业无线通信积累的产品体系。" /></p>
          <div className="products-hero-actions">
            <a href="#catalog"><L en="EXPLORE THE CATALOG" zh="浏览完整目录" /><span aria-hidden="true">↓</span></a>
            <a href="/contact"><L en="TALK TO OUR TEAM ↗" zh="联系产品顾问 ↗" /></a>
          </div>
        </div>

        <div className="products-hero-stage" aria-label="RBT product portfolio">
          <div className="products-stage-orbit" aria-hidden="true" />
          <figure className="products-stage-card"><img src="/catalog/p001/1.jpg" alt="RBT AP25 professional two-way radio" /><figcaption>RBT · AP25</figcaption></figure>
          <figure className="products-stage-card"><img src="/catalog/p015/1.jpg" alt="Baofeng UV-S9 two-way radio" /><figcaption>BAOFENG · UV-S9</figcaption></figure>
          <figure className="products-stage-card"><img src="/catalog/p037/1.jpg" alt="Professional radio earpiece" /><figcaption>AUDIO · CLS1410</figcaption></figure>
        </div>

        <div className="products-hero-stats">
          <div className="products-hero-stat"><strong>162</strong><span><L en="Products" zh="款产品" /></span></div>
          <div className="products-hero-stat"><strong>45</strong><span><L en="Product lines" zh="个产品类别" /></span></div>
          <div className="products-hero-stat"><strong>20+</strong><span><L en="Years focused" zh="年行业经验" /></span></div>
        </div>
      </section>

      <div className="product-line-marquee" aria-hidden="true">
        <div>
          <span>TWO-WAY RADIOS</span><i>·</i><span>EARPIECES</span><i>·</i><span>MICROPHONES</span><i>·</i><span>ANTENNAS</span><i>·</i><span>BATTERIES</span><i>·</i><span>CHARGERS</span><i>·</i><span>PROGRAMMING CABLES</span><i>·</i><span>COMPONENTS</span><i>·</i>
          <span>TWO-WAY RADIOS</span><i>·</i><span>EARPIECES</span><i>·</i><span>MICROPHONES</span><i>·</i><span>ANTENNAS</span><i>·</i><span>BATTERIES</span><i>·</i><span>CHARGERS</span><i>·</i><span>PROGRAMMING CABLES</span><i>·</i><span>COMPONENTS</span><i>·</i>
        </div>
      </div>

      <ProductCatalog />
      <SiteFooter />
    </main>
  );
}
