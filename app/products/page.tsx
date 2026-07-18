import { SiteHeader, SiteFooter, L } from "../SiteChrome";

const groups = [
  ["radios","Two-Way Radios","对讲机整机","Portable, mobile and professional radios for commercial, industrial and public-safety communication.","便携式、车载及专业对讲机，适用于商业、工业和公共安全通信。","/products/radios/image1.png"],
  ["audio","Audio Accessories","音频配件","Earpieces, speaker microphones, PTT controls and acoustic-tube solutions.","耳机、扬声器麦克风、PTT 按键及透明空气导管方案。","/products/headsets/image1.png"],
  ["antennas","Antennas","天线产品","Handheld, telescopic, flexible and vehicle antenna systems.","手持、伸缩、柔性及车载天线系统。","/products/antennas/image1.png"],
  ["accessories","Power & Components","电源与其他配件","Batteries, chargers, programming cables, housings, clips, adapters and replacement parts.","电池、充电器、写频线、外壳、背夹、转接头及替换零件。","/products/accessories/image1.png"],
];
export default function ProductsPage(){return <main><SiteHeader active="PRODUCTS"/><section className="subpage-hero"><small>RBT PRODUCT SYSTEM</small><h1><L en="Products for Every Connection." zh="覆盖每一种通信需求。"/></h1><p><L en="A complete wireless communication portfolio—from radios to the components that keep them working." zh="从整机到配件，提供完整的无线通信产品体系。"/></p></section><section className="product-page-grid">{groups.map(([id,en,zh,desc,descZh,img])=><article id={id} key={id}><div><img src={img} alt={en}/></div><small>RBT / {en}</small><h2><L en={en} zh={zh}/></h2><p><L en={desc} zh={descZh}/></p><a href="/contact"><L en="REQUEST PRODUCT DETAILS ↗" zh="索取产品资料 ↗"/></a></article>)}</section><SiteFooter/></main>}
