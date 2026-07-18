"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { catalogProducts, productCategories, type CatalogProduct } from "./catalog-data";

const PAGE_SIZE = 24;
const fallbackImage = "/rbt-logo.avif";

function useInterfaceLanguage() {
  const [language, setLanguage] = useState<"en" | "zh">("en");

  useEffect(() => {
    const sync = () => setLanguage(document.documentElement.dataset.language === "zh" ? "zh" : "en");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-language"] });
    return () => observer.disconnect();
  }, []);

  return language;
}

export function ProductCatalog() {
  const language = useInterfaceLanguage();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<CatalogProduct | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const closeButton = useRef<HTMLButtonElement>(null);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return catalogProducts.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        product.name,
        product.category,
        product.categoryZh,
        product.summary,
        product.summaryZh,
        product.details,
        ...product.specs.flatMap((spec) => [spec.label, spec.value]),
      ].join(" ").toLocaleLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [category, query]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".catalog-product-item:not(.is-visible)"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: .08 });
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [visibleProducts.length]);

  useEffect(() => {
    if (!selected) return;
    document.body.classList.add("dialog-open");
    window.requestAnimationFrame(() => closeButton.current?.focus());
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("dialog-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selected]);

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setVisibleCount(PAGE_SIZE);
  };

  const openProduct = (product: CatalogProduct) => {
    setSelectedImage(0);
    setSelected(product);
  };

  return (
    <section className="product-directory" id="catalog">
      <div className="directory-heading">
        <div>
          <small>{language === "zh" ? "完整产品目录" : "THE COMPLETE CATALOG"}</small>
          <h2>{language === "zh" ? <>找到适合的<br />产品与配件。</> : <>Find the right product.<br />Build the right system.</>}</h2>
        </div>
        <p>{language === "zh" ? "整合老站 45 个产品类别与 162 款产品资料。输入型号、品牌或配件名称，即可快速查找。" : "Explore 162 products across 45 original product lines. Search by model, brand, accessory or technical keyword."}</p>
      </div>

      <div className="catalog-toolbar" aria-label={language === "zh" ? "产品筛选" : "Product filters"}>
        <label className="catalog-search">
          <span>{language === "zh" ? "搜索" : "SEARCH"}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => { setQuery(event.target.value); setVisibleCount(PAGE_SIZE); }}
            placeholder={language === "zh" ? "输入产品型号、品牌或关键词" : "Model, brand or keyword"}
          />
          <i aria-hidden="true">⌕</i>
        </label>
        <label className="catalog-category">
          <span>{language === "zh" ? "原站分类" : "PRODUCT LINE"}</span>
          <select value={category} onChange={(event) => { setCategory(event.target.value); setVisibleCount(PAGE_SIZE); }}>
            <option value="all">{language === "zh" ? "全部产品" : "All products"}</option>
            {productCategories.map((item) => (
              <option value={item.value} key={item.value}>
                {language === "zh" ? item.labelZh : item.label} · {item.count}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="catalog-result-line" aria-live="polite">
        <p><strong>{filteredProducts.length}</strong> {language === "zh" ? "款产品" : filteredProducts.length === 1 ? "product" : "products"}</p>
        {(query || category !== "all") && <button type="button" onClick={clearFilters}>{language === "zh" ? "清除筛选 ×" : "CLEAR FILTERS ×"}</button>}
      </div>

      {visibleProducts.length > 0 ? (
        <div className="catalog-product-grid">
          {visibleProducts.map((product, index) => (
            <article
              className="catalog-product-item"
              key={product.id}
              style={{ "--card-delay": `${Math.min(index % PAGE_SIZE, 9) * 55}ms` } as CSSProperties}
            >
              <button type="button" className="catalog-product-card" onClick={() => openProduct(product)} aria-label={`${language === "zh" ? "查看" : "View"} ${product.name}`}>
                <figure>
                  <img src={product.images[0] || fallbackImage} alt={product.name} loading={index < 4 ? "eager" : "lazy"} decoding="async" fetchPriority={index < 4 ? "high" : "low"} />
                  <span>{String(catalogProducts.indexOf(product) + 1).padStart(3, "0")}</span>
                </figure>
                <div className="catalog-card-copy">
                  <small>{language === "zh" ? product.categoryZh : product.category}</small>
                  <h3>{product.name}</h3>
                  <p>{language === "zh" ? product.summaryZh : product.summary}</p>
                  <span className="catalog-card-action">{language === "zh" ? "查看详情" : "VIEW DETAILS"}<b aria-hidden="true">↗</b></span>
                </div>
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalog-empty">
          <span>0</span>
          <h3>{language === "zh" ? "暂未找到匹配产品" : "No matching products"}</h3>
          <p>{language === "zh" ? "请尝试其他型号、品牌或关键词。" : "Try another model, brand or keyword."}</p>
          <button type="button" onClick={clearFilters}>{language === "zh" ? "查看全部产品" : "VIEW ALL PRODUCTS"}</button>
        </div>
      )}

      {visibleCount < filteredProducts.length && (
        <div className="catalog-load-more">
          <button type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
            <span>{language === "zh" ? "加载更多产品" : "LOAD MORE PRODUCTS"}</span>
            <small>{Math.min(visibleCount, filteredProducts.length)} / {filteredProducts.length}</small>
          </button>
        </div>
      )}

      {selected && (
        <div className="product-dialog-backdrop" onMouseDown={(event) => event.currentTarget === event.target && setSelected(null)}>
          <aside className="product-dialog" role="dialog" aria-modal="true" aria-labelledby="product-dialog-title">
            <button ref={closeButton} type="button" className="product-dialog-close" onClick={() => setSelected(null)} aria-label={language === "zh" ? "关闭产品详情" : "Close product details"}>×</button>
            <div className="product-dialog-gallery">
              <div className="product-dialog-main-image">
                <img src={selected.images[selectedImage] || fallbackImage} alt={`${selected.name} ${selectedImage + 1}`} />
                <span>{String(selectedImage + 1).padStart(2, "0")} / {String(Math.max(selected.images.length, 1)).padStart(2, "0")}</span>
              </div>
              {selected.images.length > 1 && (
                <div className="product-dialog-thumbnails">
                  {selected.images.map((image, index) => (
                    <button type="button" key={image} className={index === selectedImage ? "active" : ""} onClick={() => setSelectedImage(index)} aria-label={`${language === "zh" ? "查看图片" : "View image"} ${index + 1}`}>
                      <img src={image} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="product-dialog-copy">
              <small>{language === "zh" ? selected.categoryZh : selected.category}</small>
              <h2 id="product-dialog-title">{selected.name}</h2>
              <p className="product-dialog-intro">{language === "zh" ? selected.summaryZh : selected.summary}</p>
              {selected.details && <details><summary>{language === "zh" ? "查看老站产品说明" : "Original product notes"}</summary><p>{selected.details}</p></details>}
              {selected.specs.length > 0 && (
                <dl className="product-specs">
                  {selected.specs.map((spec, index) => <div key={`${spec.label}-${index}`}><dt>{spec.label || (language === "zh" ? "规格" : "Specification")}</dt><dd>{spec.value}</dd></div>)}
                </dl>
              )}
              <a className="product-enquiry" href={`/contact?product=${encodeURIComponent(selected.name)}`}>
                <span>{language === "zh" ? "咨询此产品" : "ENQUIRE ABOUT THIS PRODUCT"}</span><b aria-hidden="true">↗</b>
              </a>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
