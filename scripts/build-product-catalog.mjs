import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { extname, resolve } from "node:path";

const projectRoot = resolve(import.meta.dirname, "..");
const sourceRoot = resolve(projectRoot, "老网站产品素材_2026-07-18");
const sourceFile = resolve(sourceRoot, "产品资料完整索引.json");
const publicRoot = resolve(projectRoot, "public/catalog");
const outputFile = resolve(projectRoot, "app/products/catalog-data.ts");

const categoryZh = {
  adapter: "转接头",
  ALINCO: "ALINCO 对讲机",
  "Baofeng Battery": "宝锋电池",
  "baofeng walkie talkie BF": "宝锋对讲机",
  Battery: "通用电池",
  "battery clip": "电池背夹",
  bracket: "安装支架",
  "car antenna": "车载天线",
  "car intercom": "车载对讲机",
  charger: "充电器",
  Connector: "连接器",
  earphone: "耳机",
  "Edge series": "Edge 系列",
  "handheld antenna": "手持天线",
  housing: "机身外壳",
  Hytera: "海能达对讲机",
  "Hytera Battery": "海能达电池",
  ICOM: "ICOM 对讲机",
  "ICOM  Battery": "ICOM 电池",
  Kenwood: "建伍对讲机",
  "KENWOOD Battery": "建伍电池",
  knob: "旋钮",
  "Law enforcement instrument": "执法记录设备",
  LCD: "显示屏",
  MAXTON: "MAXTON 对讲机",
  microphone: "麦克风",
  MOTOROLA: "摩托罗拉对讲机",
  MOTOROLABattery: "摩托罗拉电池",
  "Other Accessories": "其他配件",
  "power cable": "电源线",
  "power supply": "电源",
  PTTdustcover: "PTT 防尘盖",
  "Quan Sheng": "泉盛对讲机",
  QYT: "QYT 对讲机",
  "RBT POC": "RBT 公网对讲机",
  "RBTwalkie talkie": "RBT 对讲机",
  "six-charger 6": "六联充电器",
  speaker: "扬声器",
  sucker: "磁吸底座",
  TYT: "TYT 对讲机",
  "USB Programming Cable": "USB 写频线",
  Vertex: "Vertex 对讲机",
  "walkie-talkie leather case protection case": "对讲机保护套",
  WLN: "WLN 对讲机",
  YAESU: "YAESU 对讲机",
};

const radioCategories = new Set([
  "ALINCO", "baofeng walkie talkie BF", "car intercom", "Edge series", "Hytera", "ICOM", "Kenwood",
  "MAXTON", "MOTOROLA", "Quan Sheng", "QYT", "RBT POC", "RBTwalkie talkie", "TYT", "Vertex", "WLN", "YAESU",
]);
const batteryCategories = new Set(["Baofeng Battery", "Battery", "Hytera Battery", "ICOM  Battery", "KENWOOD Battery", "MOTOROLABattery"]);
const audioCategories = new Set(["earphone", "microphone", "speaker"]);
const antennaCategories = new Set(["car antenna", "handheld antenna", "sucker", "bracket", "Connector"]);
const powerCategories = new Set(["charger", "power cable", "power supply", "six-charger 6"]);

function copyForCategory(category) {
  if (radioCategories.has(category)) return {
    en: "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    zh: "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
  };
  if (batteryCategories.has(category)) return {
    en: "Replacement battery solution designed for compatible professional two-way radio models.",
    zh: "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
  };
  if (audioCategories.has(category)) return {
    en: "Professional audio accessory for clear listening, PTT operation and reliable field communication.",
    zh: "用于清晰收听、PTT 操作及现场通信的专业音频配件，可按接口与机型进行匹配。",
  };
  if (antennaCategories.has(category)) return {
    en: "RF and antenna component for portable, mobile or vehicle communication installations.",
    zh: "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
  };
  if (powerCategories.has(category)) return {
    en: "Power and charging accessory for professional radio equipment and supporting installations.",
    zh: "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
  };
  if (category === "Law enforcement instrument") return {
    en: "Professional body-worn recording equipment for evidence capture and field documentation.",
    zh: "用于现场取证与工作记录的专业执法记录设备，支持按应用需求选配。",
  };
  return {
    en: "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    zh: "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
  };
}

function cleanText(value = "") {
  return value
    .replace(/\s+/g, " ")
    .replace(/([a-z0-9])([A-Z][a-z])/g, "$1 · $2")
    .trim();
}

const source = JSON.parse(readFileSync(sourceFile, "utf8"));
rmSync(publicRoot, { recursive: true, force: true });
mkdirSync(publicRoot, { recursive: true });

const products = source.products.map((product, index) => {
  const id = `p${String(index + 1).padStart(3, "0")}`;
  const productDir = resolve(publicRoot, id);
  mkdirSync(productDir, { recursive: true });

  const images = [];
  for (const [imageIndex, relativePath] of (product.localImages || []).slice(0, 4).entries()) {
    const sourceImage = resolve(sourceRoot, relativePath);
    if (!existsSync(sourceImage)) continue;
    const extension = extname(sourceImage).toLowerCase() || ".jpg";
    const targetName = `${imageIndex + 1}${extension}`;
    copyFileSync(sourceImage, resolve(productDir, targetName));
    images.push(`/catalog/${id}/${targetName}`);
  }

  const copy = copyForCategory(product.category);
  return {
    id,
    name: cleanText(product.name),
    category: product.category,
    categoryZh: categoryZh[product.category] || product.category,
    summary: copy.en,
    summaryZh: copy.zh,
    details: cleanText(product.summary || product.description || ""),
    images,
    specs: (product.attributes || []).slice(0, 8).map((item) => ({
      label: cleanText(item.label),
      value: cleanText(item.value),
    })),
  };
});

const categories = source.categories
  .filter((category) => category.count > 0)
  .map((category) => ({
    value: category.name,
    label: category.name,
    labelZh: categoryZh[category.name] || category.name,
    count: category.count,
  }));

const output = `export type CatalogProduct = {\n  id: string;\n  name: string;\n  category: string;\n  categoryZh: string;\n  summary: string;\n  summaryZh: string;\n  details: string;\n  images: string[];\n  specs: { label: string; value: string }[];\n};\n\nexport const productCategories = ${JSON.stringify(categories, null, 2)} as const;\n\nexport const catalogProducts: CatalogProduct[] = ${JSON.stringify(products, null, 2)};\n`;
writeFileSync(outputFile, output);
console.log(`Prepared ${products.length} products, ${categories.length} categories and ${products.reduce((sum, product) => sum + product.images.length, 0)} images.`);
