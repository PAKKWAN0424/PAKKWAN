export type CatalogProduct = {
  id: string;
  name: string;
  category: string;
  categoryZh: string;
  summary: string;
  summaryZh: string;
  details: string;
  images: string[];
  specs: { label: string; value: string }[];
};

export const productCategories = [
  {
    "value": "adapter",
    "label": "adapter",
    "labelZh": "转接头",
    "count": 4
  },
  {
    "value": "ALINCO",
    "label": "ALINCO",
    "labelZh": "ALINCO 对讲机",
    "count": 4
  },
  {
    "value": "Baofeng Battery",
    "label": "Baofeng Battery",
    "labelZh": "宝锋电池",
    "count": 3
  },
  {
    "value": "baofeng walkie talkie BF",
    "label": "baofeng walkie talkie BF",
    "labelZh": "宝锋对讲机",
    "count": 4
  },
  {
    "value": "Battery",
    "label": "Battery",
    "labelZh": "通用电池",
    "count": 4
  },
  {
    "value": "battery clip",
    "label": "battery clip",
    "labelZh": "电池背夹",
    "count": 4
  },
  {
    "value": "bracket",
    "label": "bracket",
    "labelZh": "安装支架",
    "count": 1
  },
  {
    "value": "car antenna",
    "label": "car antenna",
    "labelZh": "车载天线",
    "count": 4
  },
  {
    "value": "car intercom",
    "label": "car intercom",
    "labelZh": "车载对讲机",
    "count": 1
  },
  {
    "value": "charger",
    "label": "charger",
    "labelZh": "充电器",
    "count": 4
  },
  {
    "value": "Connector",
    "label": "Connector",
    "labelZh": "连接器",
    "count": 4
  },
  {
    "value": "earphone",
    "label": "earphone",
    "labelZh": "耳机",
    "count": 4
  },
  {
    "value": "Edge series",
    "label": "Edge series",
    "labelZh": "Edge 系列",
    "count": 4
  },
  {
    "value": "handheld antenna",
    "label": "handheld antenna",
    "labelZh": "手持天线",
    "count": 4
  },
  {
    "value": "housing",
    "label": "housing",
    "labelZh": "机身外壳",
    "count": 4
  },
  {
    "value": "Hytera",
    "label": "Hytera",
    "labelZh": "海能达对讲机",
    "count": 4
  },
  {
    "value": "Hytera Battery",
    "label": "Hytera Battery",
    "labelZh": "海能达电池",
    "count": 4
  },
  {
    "value": "ICOM",
    "label": "ICOM",
    "labelZh": "ICOM 对讲机",
    "count": 4
  },
  {
    "value": "ICOM  Battery",
    "label": "ICOM  Battery",
    "labelZh": "ICOM 电池",
    "count": 4
  },
  {
    "value": "Kenwood",
    "label": "Kenwood",
    "labelZh": "建伍对讲机",
    "count": 2
  },
  {
    "value": "KENWOOD Battery",
    "label": "KENWOOD Battery",
    "labelZh": "建伍电池",
    "count": 4
  },
  {
    "value": "knob",
    "label": "knob",
    "labelZh": "旋钮",
    "count": 4
  },
  {
    "value": "Law enforcement instrument",
    "label": "Law enforcement instrument",
    "labelZh": "执法记录设备",
    "count": 2
  },
  {
    "value": "LCD",
    "label": "LCD",
    "labelZh": "显示屏",
    "count": 4
  },
  {
    "value": "MAXTON",
    "label": "MAXTON",
    "labelZh": "MAXTON 对讲机",
    "count": 4
  },
  {
    "value": "microphone",
    "label": "microphone",
    "labelZh": "麦克风",
    "count": 4
  },
  {
    "value": "MOTOROLA",
    "label": "MOTOROLA",
    "labelZh": "摩托罗拉对讲机",
    "count": 4
  },
  {
    "value": "MOTOROLABattery",
    "label": "MOTOROLABattery",
    "labelZh": "摩托罗拉电池",
    "count": 4
  },
  {
    "value": "Other Accessories",
    "label": "Other Accessories",
    "labelZh": "其他配件",
    "count": 4
  },
  {
    "value": "power cable",
    "label": "power cable",
    "labelZh": "电源线",
    "count": 4
  },
  {
    "value": "power supply",
    "label": "power supply",
    "labelZh": "电源",
    "count": 4
  },
  {
    "value": "PTTdust cover",
    "label": "PTTdust cover",
    "labelZh": "PTTdust cover",
    "count": 4
  },
  {
    "value": "Quan Sheng",
    "label": "Quan Sheng",
    "labelZh": "泉盛对讲机",
    "count": 1
  },
  {
    "value": "QYT",
    "label": "QYT",
    "labelZh": "QYT 对讲机",
    "count": 2
  },
  {
    "value": "RBT POC",
    "label": "RBT POC",
    "labelZh": "RBT 公网对讲机",
    "count": 4
  },
  {
    "value": "RBTwalkie talkie",
    "label": "RBTwalkie talkie",
    "labelZh": "RBT 对讲机",
    "count": 4
  },
  {
    "value": "six-charger 6",
    "label": "six-charger 6",
    "labelZh": "六联充电器",
    "count": 2
  },
  {
    "value": "speaker",
    "label": "speaker",
    "labelZh": "扬声器",
    "count": 4
  },
  {
    "value": "sucker",
    "label": "sucker",
    "labelZh": "磁吸底座",
    "count": 4
  },
  {
    "value": "TYT",
    "label": "TYT",
    "labelZh": "TYT 对讲机",
    "count": 4
  },
  {
    "value": "USB Programming Cable",
    "label": "USB Programming Cable",
    "labelZh": "USB 写频线",
    "count": 4
  },
  {
    "value": "Vertex",
    "label": "Vertex",
    "labelZh": "Vertex 对讲机",
    "count": 4
  },
  {
    "value": "walkie-talkie leather case protection case",
    "label": "walkie-talkie leather case protection case",
    "labelZh": "对讲机保护套",
    "count": 4
  },
  {
    "value": "WLN",
    "label": "WLN",
    "labelZh": "WLN 对讲机",
    "count": 4
  },
  {
    "value": "YAESU",
    "label": "YAESU",
    "labelZh": "YAESU 对讲机",
    "count": 4
  }
] as const;

export const catalogProducts: CatalogProduct[] = [
  {
    "id": "p001",
    "name": "RBT-AP25",
    "category": "RBTwalkie talkie",
    "categoryZh": "RBT 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "AP25 · Frequency range 136~174MHz.350~400MHz400~470MHz,450~520MHz · Channel spacing 6.25KHz (NXDN digital)/12.5KHz/25KHz · Channel capacity 2000 · Regional capaci…",
    "images": [
      "/catalog/p001/1.jpg",
      "/catalog/p001/2.jpg",
      "/catalog/p001/3.jpg",
      "/catalog/p001/4.jpg"
    ],
    "specs": [
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p002",
    "name": "RBT-S99walkie talkie",
    "category": "RBTwalkie talkie",
    "categoryZh": "RBT 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Model: RBT-S99 Lightning Power: <5WChannel: 16 · Battery capacity: 2800m · AhR size: 22/6/3.5cm · Use scenarios: catering service/hotel service/beauty salon/KT…",
    "images": [
      "/catalog/p002/1.jpg",
      "/catalog/p002/2.jpg",
      "/catalog/p002/3.jpg",
      "/catalog/p002/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "RBT-S99"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p003",
    "name": "RBT-S66",
    "category": "RBTwalkie talkie",
    "categoryZh": "RBT 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Model: RBT-S66 Lightning Power: <5WChannel: 16 · Battery capacity: 2800m · AhR size: 22/6/3.5cm · Use scenarios: catering service/hotel service/beauty salon/KT…",
    "images": [
      "/catalog/p003/1.jpg",
      "/catalog/p003/2.jpg",
      "/catalog/p003/3.jpg",
      "/catalog/p003/4.jpg"
    ],
    "specs": [
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p004",
    "name": "RBT-T1",
    "category": "RBTwalkie talkie",
    "categoryZh": "RBT 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Basic parameters · Frequency range 400-470MHz · Number of channels 16 · Weight 110GPower 3WDistance 2-8 kilometers2-8 kilometers1500m · Ah polymer carp battery · Sta…",
    "images": [
      "/catalog/p004/1.jpg",
      "/catalog/p004/2.jpg",
      "/catalog/p004/3.jpg",
      "/catalog/p004/4.jpg"
    ],
    "specs": [
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p005",
    "name": "RBT DFJ-F7A1",
    "category": "Law enforcement instrument",
    "categoryZh": "执法记录设备",
    "summary": "Professional body-worn recording equipment for evidence capture and field documentation.",
    "summaryZh": "用于现场取证与工作记录的专业执法记录设备，支持按应用需求选配。",
    "details": "Performance · Display 2.0-inch IPS FHD LCD display · Lens angle of view F2.0 aperture, high-resolution multi-layer filter wide-angle lens · Video frame rate 30…",
    "images": [
      "/catalog/p005/1.jpg",
      "/catalog/p005/2.jpg",
      "/catalog/p005/3.jpg",
      "/catalog/p005/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "DFJ-F7A1"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p006",
    "name": "DSJ-M8DLaw enforcement instrument",
    "category": "Law enforcement instrument",
    "categoryZh": "执法记录设备",
    "summary": "Professional body-worn recording equipment for evidence capture and field documentation.",
    "summaryZh": "用于现场取证与工作记录的专业执法记录设备，支持按应用需求选配。",
    "details": "video compressiondigitalzoom · Flash warning · Battery life · Supports up to 40 million pixels · Approximately 79x57X X 23(mm · About 125g1920X1080/1280X720/800X600M…",
    "images": [
      "/catalog/p006/1.jpg",
      "/catalog/p006/2.jpg",
      "/catalog/p006/3.jpg",
      "/catalog/p006/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "DSJ-M8D"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p007",
    "name": "APX6000 · Charger",
    "category": "charger",
    "categoryZh": "充电器",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "Adaptive Single Unit Charger NNTN8845 NNTN8860 for Motorola Radio without IMPRES Compatible with Mototrbo Radio:APX6000 APX7000 APX8000 SRX2000 P25 Ra…",
    "images": [
      "/catalog/p007/1.jpg",
      "/catalog/p007/2.jpg",
      "/catalog/p007/3.jpg",
      "/catalog/p007/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "APX6000"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p008",
    "name": "CP200DCharger",
    "category": "charger",
    "categoryZh": "充电器",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "About this item Battery Charger with Adapter Replacement for WPLN4137BR WPLN4137AR WPLN4137 WPLN4138 Compatible with Motorola Radio:R2 CP040 CP140 CP1…",
    "images": [
      "/catalog/p008/1.jpg",
      "/catalog/p008/2.jpg",
      "/catalog/p008/3.jpg",
      "/catalog/p008/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "CP200D"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "110000 pcs per Month"
      }
    ]
  },
  {
    "id": "p009",
    "name": "DTR410 Charge",
    "category": "charger",
    "categoryZh": "充电器",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "Product Dimensions 6\"D x 4.5\"W x 3.5\"HInput Voltage 240 Volts",
    "images": [
      "/catalog/p009/1.jpg",
      "/catalog/p009/2.jpg",
      "/catalog/p009/3.jpg",
      "/catalog/p009/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "DTR410"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 set per Month"
      }
    ]
  },
  {
    "id": "p010",
    "name": "FT-70DRCharger",
    "category": "charger",
    "categoryZh": "充电器",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "Product Dimensions 4.13\"D x 3.74\"W x 2.36\"H Input Voltage 240 Volts",
    "images": [
      "/catalog/p010/1.jpg",
      "/catalog/p010/2.jpg",
      "/catalog/p010/3.jpg",
      "/catalog/p010/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "FT-70DR"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p011",
    "name": "Yaesu FT-7800 · Rpower cable",
    "category": "power cable",
    "categoryZh": "电源线",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "About this item T Shape DC Car Power Cable for Mobile Radio ICOM Kenwood YAESU Cable Length: 3 m With inline fuse and terminals for mobile radio insta…",
    "images": [
      "/catalog/p011/1.jpg",
      "/catalog/p011/2.jpg",
      "/catalog/p011/3.jpg",
      "/catalog/p011/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "FT-7800R"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "Other,D/P"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Shipping：",
        "value": "Sea freight"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p012",
    "name": "Yaesu FT-847power cable",
    "category": "power cable",
    "categoryZh": "电源线",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "About this item 12AWG cable, 30A fuse, made by high temperature and anti-combustion materials With a special fuse to protect the love machine from hig…",
    "images": [
      "/catalog/p012/1.jpg",
      "/catalog/p012/2.jpg",
      "/catalog/p012/3.jpg",
      "/catalog/p012/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "Yaesu FT-847"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "D/P,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 article per Month"
      }
    ]
  },
  {
    "id": "p013",
    "name": "FT-450D power cable",
    "category": "power cable",
    "categoryZh": "电源线",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "About this item 4 Pin Connected, 12AWG cable, dual 30A fuse, stronger than other's 16awg, cable length: approx 3.4' Input: 12~14V, Length: 1M; Fuse: 3…",
    "images": [
      "/catalog/p013/1.jpg",
      "/catalog/p013/2.jpg",
      "/catalog/p013/3.jpg",
      "/catalog/p013/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "FT-450D"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "D/P,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p014",
    "name": "KTC-23M",
    "category": "power cable",
    "categoryZh": "电源线",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "About this item KTC-23M DC Power Cable for Kenwood Mobile Radio KCT-23 Real OEM DC Cords POWER CABLE Cable Length: 3 m Rated for 15 amp service and ha…",
    "images": [
      "/catalog/p014/1.jpg",
      "/catalog/p014/2.jpg",
      "/catalog/p014/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "KTC-23M"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "D/P,D/A,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 article per Month"
      }
    ]
  },
  {
    "id": "p015",
    "name": "Baofeng UV-S9 walkie-talkie",
    "category": "baofeng walkie talkie BF",
    "categoryZh": "宝锋对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Model UV-S9 · Distance 3-15 kilometers · Transmitting power 20WChannel 128 · Standby time 30 days · Battery 9900m · AhVoltage 7.4 · Vpolymer battery · Multiple charging me…",
    "images": [
      "/catalog/p015/1.jpg",
      "/catalog/p015/2.jpg",
      "/catalog/p015/3.jpg",
      "/catalog/p015/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "UV-S9"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p016",
    "name": "BF-UV10",
    "category": "baofeng walkie talkie BF",
    "categoryZh": "宝锋对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Port: Guangzhou, China · Brand: Baofeng · Model：BF-UV10 · Frequency range:136-174/400-520MHz · Transmit power: ≤5WChannel:128CHCharging method: Type-COperating vo…",
    "images": [
      "/catalog/p016/1.jpg",
      "/catalog/p016/2.jpg",
      "/catalog/p016/3.jpg",
      "/catalog/p016/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BF-UV10"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p017",
    "name": "Baofeng BF-UV9R PLUS walkie-talkie",
    "category": "baofeng walkie talkie BF",
    "categoryZh": "宝锋对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Baofeng UV-9R Plus UHF/VHF Dual Band Radio Waterproof IP67 Ham Radio Handheld Long Range Walkie Talkie Rechargeable Two Way Radio · Features:1.IP67 water…",
    "images": [
      "/catalog/p017/1.jpg",
      "/catalog/p017/2.jpg",
      "/catalog/p017/3.jpg",
      "/catalog/p017/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BF-UV9R PLUS"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p018",
    "name": "Baofeng Baofeng BF-H7 walkie-talkie",
    "category": "baofeng walkie talkie BF",
    "categoryZh": "宝锋对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Baofeng Baofeng BF-H7 walkie-talkie 10W high power 136-174/400-520MHZs10w65-108 (FM Radio)battery capacity2200m · AhOperating temperature-20~+60°Cweight2…",
    "images": [
      "/catalog/p018/1.jpg",
      "/catalog/p018/2.webp",
      "/catalog/p018/3.webp",
      "/catalog/p018/4.webp"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BF-H7"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p019",
    "name": "walkie talkie hand lanyard",
    "category": "Other Accessories",
    "categoryZh": "其他配件",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "walkie talkie mobile phone camera lanyard walkie talkie hand lanyard sling rope durable lanyard hand rope",
    "images": [
      "/catalog/p019/1.jpg",
      "/catalog/p019/2.jpg"
    ],
    "specs": [
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 article per Month"
      }
    ]
  },
  {
    "id": "p020",
    "name": "lightning arrester",
    "category": "Other Accessories",
    "categoryZh": "其他配件",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Product Specifications · Product name: Coaxial arrester CA-23RPVoltage standing wave ratio: below 1.1 · Nominal impedance: 502 · Connector Model: N-JK/N-KKPeak…",
    "images": [
      "/catalog/p020/1.jpg",
      "/catalog/p020/2.jpg",
      "/catalog/p020/3.jpg",
      "/catalog/p020/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "CA-23RP"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p021",
    "name": "CA-201 Antenna Switcher",
    "category": "Other Accessories",
    "categoryZh": "其他配件",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "CA-201 Antenna Switcher UHF Manual Aerial Female Connector Adapter Converter CB Radio Antenna Coax Switch · Feature:Zinc alloy is integrally formed, the …",
    "images": [
      "/catalog/p021/1.jpg",
      "/catalog/p021/2.jpg",
      "/catalog/p021/3.jpg",
      "/catalog/p021/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "CA-201"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p022",
    "name": "GFQ-450-3 · Splitters",
    "category": "Other Accessories",
    "categoryZh": "其他配件",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Two-way power splitter/three-way power splitter · Model:GFQ-450-3 · Frequency: customizable · Suitable for repeaters, evenly distributed power",
    "images": [
      "/catalog/p022/1.jpg",
      "/catalog/p022/2.jpg",
      "/catalog/p022/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "GFQ-450-3"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p023",
    "name": "HH-VM10 · Acar antenna",
    "category": "car antenna",
    "categoryZh": "车载天线",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "Frequency 136-174 400-474UV double stage",
    "images": [
      "/catalog/p023/1.jpg",
      "/catalog/p023/2.jpg",
      "/catalog/p023/3.jpg",
      "/catalog/p023/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "HH-VM10A"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p024",
    "name": "CBC-435car antenna",
    "category": "car antenna",
    "categoryZh": "车载天线",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "Frequency : 145~435MHz · Impedance : 50V.S.W.R : Less than 1.5 · Gain : 3.5d · BiPower : 120w · Length : 39cm · Weight : 168g",
    "images": [
      "/catalog/p024/1.jpg",
      "/catalog/p024/2.jpg",
      "/catalog/p024/3.jpg",
      "/catalog/p024/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "CBC-435"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p025",
    "name": "SG7500car antenna",
    "category": "car antenna",
    "categoryZh": "车载天线",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "SG7500 Frequency : 134 - 174MHZGain : 3.4 dBMax.power rating:200W(SSB)Connector : MPLength : 1m ~ 1.4m",
    "images": [
      "/catalog/p025/1.jpg",
      "/catalog/p025/2.jpg",
      "/catalog/p025/3.jpg",
      "/catalog/p025/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "SG7500"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 article per Month"
      }
    ]
  },
  {
    "id": "p026",
    "name": "M-285 (Black)car antenna",
    "category": "car antenna",
    "categoryZh": "车载天线",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "Product Series: Vehicle Antenna Series · Product Name: M-285(Black) Product Description: Model: M-285 (Black)Frequency: 144MHz · Gain: 3.0d · BiLength: 1150mmW…",
    "images": [
      "/catalog/p026/1.jpg",
      "/catalog/p026/2.jpg",
      "/catalog/p026/3.jpg",
      "/catalog/p026/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "M-285 (Black)"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 article per Month"
      }
    ]
  },
  {
    "id": "p027",
    "name": "GP328 · Surface shell",
    "category": "housing",
    "categoryZh": "机身外壳",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Walkie-talkie GP328 GP340 HT750 PRO5150 shell",
    "images": [
      "/catalog/p027/1.jpg",
      "/catalog/p027/2.jpg",
      "/catalog/p027/3.jpg",
      "/catalog/p027/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "GP328 face shell"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "D/P,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "United Arab Emirates"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p028",
    "name": "NX-320",
    "category": "housing",
    "categoryZh": "机身外壳",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "for · Kenwood walkie-talkie shell · Compatible with NX-320",
    "images": [
      "/catalog/p028/1.jpg",
      "/catalog/p028/2.jpg",
      "/catalog/p028/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "NX-320"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "D/P,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p029",
    "name": "Hytera TC-580 Face Shell",
    "category": "housing",
    "categoryZh": "机身外壳",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "for · Hytera walkie-talkieTC-580 Face Shell",
    "images": [
      "/catalog/p029/1.jpg"
    ],
    "specs": [
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "D/P,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 pcs per Month"
      }
    ]
  },
  {
    "id": "p030",
    "name": "Motorola GP328 face shell",
    "category": "housing",
    "categoryZh": "机身外壳",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Motorola Two way radioGP328 face shell",
    "images": [
      "/catalog/p030/1.jpg",
      "/catalog/p030/2.jpg",
      "/catalog/p030/3.jpg",
      "/catalog/p030/4.jpg"
    ],
    "specs": [
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "D/P,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 pcs per Month"
      }
    ]
  },
  {
    "id": "p031",
    "name": "Mag One A10",
    "category": "USB Programming Cable",
    "categoryZh": "USB 写频线",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "About this item100% Brand New, High Quality · Aftermarket Interface Cable. Length: 1M (3.3 feet)No programming software included.USB port version program…",
    "images": [
      "/catalog/p031/1.jpg",
      "/catalog/p031/2.jpg",
      "/catalog/p031/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "A10"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 article per Month"
      }
    ]
  },
  {
    "id": "p032",
    "name": "APX-4000 cable",
    "category": "USB Programming Cable",
    "categoryZh": "USB 写频线",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "About this item 100% Brand New, High Quality No programming software included. USB port version programming cable High quality diameter PU cable For 3…",
    "images": [
      "/catalog/p032/1.jpg",
      "/catalog/p032/2.jpg",
      "/catalog/p032/3.jpg",
      "/catalog/p032/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "APX-4000"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p033",
    "name": "CM300 · Cable",
    "category": "USB Programming Cable",
    "categoryZh": "USB 写频线",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Connector Type USB Type ACable Type USBCompatible Devices Server · Compatible Phone Models RKN4081 USB Programming Cable for Motorola CM200 CM300 EM200 E…",
    "images": [
      "/catalog/p033/1.jpg",
      "/catalog/p033/2.jpg",
      "/catalog/p033/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "CM300"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p034",
    "name": "CT-17 Cable",
    "category": "USB Programming Cable",
    "categoryZh": "USB 写频线",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Connector Type USB Type ACable Type USBCompatible Devices Server · Compatible Phone Models Ci-v icom cable ct-17 cable ct-17",
    "images": [
      "/catalog/p034/1.jpg",
      "/catalog/p034/2.jpg",
      "/catalog/p034/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "CT-17"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 article per Month"
      }
    ]
  },
  {
    "id": "p035",
    "name": "3.5mmearphone",
    "category": "earphone",
    "categoryZh": "耳机",
    "summary": "Professional audio accessory for clear listening, PTT operation and reliable field communication.",
    "summaryZh": "用于清晰收听、PTT 操作及现场通信的专业音频配件，可按接口与机型进行匹配。",
    "details": "About this item 3.5mm Listen Only Earphone Left Ear and Right Ear Medium Size Silicon Ear pier Polyurethane jacketed, Heavy Duty Material, Superb Audi…",
    "images": [
      "/catalog/p035/1.jpg",
      "/catalog/p035/2.jpg",
      "/catalog/p035/3.jpg",
      "/catalog/p035/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "3.5mm"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p036",
    "name": "BF-888 · Searphone",
    "category": "earphone",
    "categoryZh": "耳机",
    "summary": "Professional audio accessory for clear listening, PTT operation and reliable field communication.",
    "summaryZh": "用于清晰收听、PTT 操作及现场通信的专业音频配件，可按接口与机型进行匹配。",
    "details": "D shape earpiece for two way radios; with D ring design for stay in ears well without drops frequency; it’s comfortable hygienic and lightweight and w…",
    "images": [
      "/catalog/p036/1.jpg",
      "/catalog/p036/2.jpg",
      "/catalog/p036/3.jpg",
      "/catalog/p036/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "r BF-888S"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p037",
    "name": "CLS1410earphone",
    "category": "earphone",
    "categoryZh": "耳机",
    "summary": "Professional audio accessory for clear listening, PTT operation and reliable field communication.",
    "summaryZh": "用于清晰收听、PTT 操作及现场通信的专业音频配件，可按接口与机型进行匹配。",
    "details": "Product details · Package Dimensions ‏ : ‎ 7.6 x 4.53 x 0.71 inches; 1.45 Ounces · Item model number ‏ : ‎ P115-PM01B-G4-SManufacturer ‏ :RBTASIN ‏ : ‎ B0BJ…",
    "images": [
      "/catalog/p037/1.jpg",
      "/catalog/p037/2.jpg",
      "/catalog/p037/3.jpg",
      "/catalog/p037/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "‎P115-PM01B-G4-S"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p038",
    "name": "CP040 earphone",
    "category": "earphone",
    "categoryZh": "耳机",
    "summary": "Professional audio accessory for clear listening, PTT operation and reliable field communication.",
    "summaryZh": "用于清晰收听、PTT 操作及现场通信的专业音频配件，可按接口与机型进行匹配。",
    "details": "Product Description Compatible Models : CLS Series: CLS446,CLS1110, CLS1410, CLS1413, CLS1450, CLS1450C, CLS1453CH CP Series:CP88, CP040. CP100, CP11…",
    "images": [
      "/catalog/p038/1.jpg",
      "/catalog/p038/2.jpg",
      "/catalog/p038/3.jpg",
      "/catalog/p038/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "P109-PM01-G4"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p039",
    "name": "HM-98 Cable",
    "category": "microphone",
    "categoryZh": "麦克风",
    "summary": "Professional audio accessory for clear listening, PTT operation and reliable field communication.",
    "summaryZh": "用于清晰收听、PTT 操作及现场通信的专业音频配件，可按接口与机型进行匹配。",
    "details": "Connector Type RJ45 Cable Type Coaxial Compatible Devices ICOM MICROPHONE CABLE ICOM MIC CABLE Compatible Phone Models ICOM HM 133 HM 133V HM 98S",
    "images": [
      "/catalog/p039/1.jpg",
      "/catalog/p039/2.jpg",
      "/catalog/p039/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "HM-98"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "D/P,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "50000 article per Month"
      }
    ]
  },
  {
    "id": "p040",
    "name": "KMC-32",
    "category": "microphone",
    "categoryZh": "麦克风",
    "summary": "Professional audio accessory for clear listening, PTT operation and reliable field communication.",
    "summaryZh": "用于清晰收听、PTT 操作及现场通信的专业音频配件，可按接口与机型进行匹配。",
    "details": "About this item KMC32 DTMF keypad Microphone for Kenwood Mobile Radio Compatible with that require Modular 8-pin plug* TK-768G/TK-868G, TK-768GC/TK-86…",
    "images": [
      "/catalog/p040/1.jpg",
      "/catalog/p040/2.jpg",
      "/catalog/p040/3.jpg",
      "/catalog/p040/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "KMC-32"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "Other,D/A,D/P"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p041",
    "name": "HM152",
    "category": "microphone",
    "categoryZh": "麦克风",
    "summary": "Professional audio accessory for clear listening, PTT operation and reliable field communication.",
    "summaryZh": "用于清晰收听、PTT 操作及现场通信的专业音频配件，可按接口与机型进行匹配。",
    "details": "About this item Heavy duty Mobile Radio Hand Microphone Self-ground type hunger for on-hook function PTT function with positive click and more durable…",
    "images": [
      "/catalog/p041/1.jpg",
      "/catalog/p041/2.jpg",
      "/catalog/p041/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "HM152"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "D/P,Other,T/T"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p042",
    "name": "PMMN4090",
    "category": "microphone",
    "categoryZh": "麦克风",
    "summary": "Professional audio accessory for clear listening, PTT operation and reliable field communication.",
    "summaryZh": "用于清晰收听、PTT 操作及现场通信的专业音频配件，可按接口与机型进行匹配。",
    "details": "MMN4090 RJ45 8-Pin Modular Connector Compact Palm Microphone Mic clip hanger and 2 screws are included Built-in PTT and microphone is very handy Can w…",
    "images": [
      "/catalog/p042/1.jpg",
      "/catalog/p042/2.jpg",
      "/catalog/p042/3.jpg",
      "/catalog/p042/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "PMMN4090"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "D/P,T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p043",
    "name": "MH48 · Microphone Hang Up Clip",
    "category": "battery clip",
    "categoryZh": "电池背夹",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Color Black · Special Feature 重量轻Age Range (Description) Adult · Item Dimensions Lx · WxH 1.69 x 1.18 x 0.39 inches · Item Weight 0.81 Ounces · Compatible Devices Fo…",
    "images": [
      "/catalog/p043/1.jpg",
      "/catalog/p043/2.jpg",
      "/catalog/p043/3.jpg",
      "/catalog/p043/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "MH48"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p044",
    "name": "APX7000 · Clip",
    "category": "battery clip",
    "categoryZh": "电池背夹",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "About this item · Holster for Motorola PMLN5331A APX7000radio holster constructed by You can carry your radio on your waist, it leaves your hands free · It …",
    "images": [
      "/catalog/p044/1.jpg",
      "/catalog/p044/2.jpg",
      "/catalog/p044/3.jpg",
      "/catalog/p044/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "APX7000"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p045",
    "name": "CP110 Clip",
    "category": "battery clip",
    "categoryZh": "电池背夹",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "RBT Color Black Age Range (Description) Adult Water Resistance Level Waterproof Item Weight 8 Grams Compatible Devices Motorola walkie talkie clips,mo…",
    "images": [
      "/catalog/p045/1.jpg",
      "/catalog/p045/2.jpg",
      "/catalog/p045/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "CP110"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p046",
    "name": "EP450",
    "category": "battery clip",
    "categoryZh": "电池背夹",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Special Feature Portable · Age Range (Description) Adult · Water Resistance Level Waterproof · Item Weight 20 Grams · Compatible Devices Motorola walkie talkie cl…",
    "images": [
      "/catalog/p046/1.jpg",
      "/catalog/p046/2.jpg",
      "/catalog/p046/3.jpg",
      "/catalog/p046/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "EP450"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p047",
    "name": "UV9 · Rwalkie talkie leather case",
    "category": "walkie-talkie leather case protection case",
    "categoryZh": "对讲机保护套",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Place of Origin:Guangdong, China · Brand Name:Model Number:UV9RType:Handheld · Supply Ability10000 Bag/Bags per Month · Packaging & delivery · Packaging Details · Po…",
    "images": [
      "/catalog/p047/1.jpg",
      "/catalog/p047/2.jpg",
      "/catalog/p047/3.jpg",
      "/catalog/p047/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "UV9R"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p048",
    "name": "UV82walkie talkie leather case",
    "category": "walkie-talkie leather case protection case",
    "categoryZh": "对讲机保护套",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Place of Origin:Guangdong, China · Brand Name:Model Number:BAOFENG UV-82 bag · Type:Case · Walkie Talkie Type:Portable · Dimensions:22.5cm*17.5*6.7cm · Material:Nylo…",
    "images": [
      "/catalog/p048/1.jpg",
      "/catalog/p048/2.jpg",
      "/catalog/p048/3.jpg",
      "/catalog/p048/4.jpg"
    ],
    "specs": [
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "L/C,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p049",
    "name": "EP450walkie talkie leather case",
    "category": "walkie-talkie leather case protection case",
    "categoryZh": "对讲机保护套",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Essential details · Material:PUCompatible Brand:For motorola, other brand · Design:Sportstype:leather · Product Type:Mobile Phone bags · Feature:Shockproof · Support…",
    "images": [
      "/catalog/p049/1.jpg",
      "/catalog/p049/2.jpg",
      "/catalog/p049/3.jpg",
      "/catalog/p049/4.jpg"
    ],
    "specs": [
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p050",
    "name": "HT750walkie talkie leather case",
    "category": "walkie-talkie leather case protection case",
    "categoryZh": "对讲机保护套",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Model Number:HT750 · Type:Handheld · Frequency Range:156-163.275MHZStorage Channel:16 · Talk Range:5KMWalkie Talkie Type:Walkie talkie accessories · Water Resista…",
    "images": [
      "/catalog/p050/1.jpg",
      "/catalog/p050/2.jpg"
    ],
    "specs": [
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p051",
    "name": "C1 · Six-connected charger",
    "category": "six-charger 6",
    "categoryZh": "六联充电器",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "Suitable for WALLIN C1 six-charger",
    "images": [
      "/catalog/p051/1.jpg",
      "/catalog/p051/2.jpg",
      "/catalog/p051/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "C1"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p052",
    "name": "6 in 1 radio box",
    "category": "six-charger 6",
    "categoryZh": "六联充电器",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "6 in 1 radio box · Version; 1.3.1V_202307 · Supported models: XIEGU G90/G90S;ICOM IC-2730A/IC-2730EYAESU FTM-6000R, FTM-100D, FTM-200D, FTM-300DOverall weig…",
    "images": [
      "/catalog/p052/1.jpg",
      "/catalog/p052/2.jpg",
      "/catalog/p052/3.jpg",
      "/catalog/p052/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "6 in 1 radio box"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 pcs per Month"
      }
    ]
  },
  {
    "id": "p053",
    "name": "SMA-JKWConnector",
    "category": "Connector",
    "categoryZh": "连接器",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "In strict accordance with national standards, IEC standards, national standards, industry standards and other product standards, the products develope…",
    "images": [
      "/catalog/p053/1.jpg",
      "/catalog/p053/2.jpg",
      "/catalog/p053/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "SMA-JKW"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p054",
    "name": "BNC（Q9)Connector",
    "category": "Connector",
    "categoryZh": "连接器",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "Product name: BNC female to SMA male disc plated Material: nickel-plated copper Weight: 10.3g/pc",
    "images": [
      "/catalog/p054/1.jpg",
      "/catalog/p054/2.jpg",
      "/catalog/p054/3.jpg",
      "/catalog/p054/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BNC（Q9)"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p055",
    "name": "75 ohm N-JKConnector",
    "category": "Connector",
    "categoryZh": "连接器",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "In strict accordance with national standards, IEC standards, national standards, industry standards and other product standards, the products develope…",
    "images": [
      "/catalog/p055/1.jpg",
      "/catalog/p055/2.jpg",
      "/catalog/p055/3.jpg",
      "/catalog/p055/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "75 ohm N-JK"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p056",
    "name": "BNC-KJK t · Connector",
    "category": "Connector",
    "categoryZh": "连接器",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "In strict accordance with national standards, IEC standards, national standards, industry standards and other product standards, the products develope…",
    "images": [
      "/catalog/p056/1.jpg",
      "/catalog/p056/2.jpg",
      "/catalog/p056/3.jpg",
      "/catalog/p056/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BNC-KJK"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p057",
    "name": "sucker",
    "category": "sucker",
    "categoryZh": "磁吸底座",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "Walkie-talkie car antenna suction cup base fixed seat suction cup type clip edge seat empty suction cup strong magnetic suction seat",
    "images": [
      "/catalog/p057/1.jpg",
      "/catalog/p057/2.jpg",
      "/catalog/p057/3.jpg",
      "/catalog/p057/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "X100"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p058",
    "name": "Walkie-talkie car antenna suction cup base",
    "category": "sucker",
    "categoryZh": "磁吸底座",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "1 suction cup with one large and one small hexagonal tools · Large weight: 0.321KG Small weight: 0.233KG",
    "images": [
      "/catalog/p058/1.jpg",
      "/catalog/p058/2.jpg",
      "/catalog/p058/3.jpg",
      "/catalog/p058/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "K200"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p059",
    "name": "Feeder SC-5MS car walkie-talkie 50-5 Teflon to -1.5 SC316 thin line",
    "category": "sucker",
    "categoryZh": "磁吸底座",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "Model: SC-5MSLine length: 5 meters · Connector: M type · Features: MS series thick and thin combined feeder (-5 to -1.5), special design for passing through…",
    "images": [
      "/catalog/p059/1.jpg",
      "/catalog/p059/2.jpg",
      "/catalog/p059/3.jpg",
      "/catalog/p059/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "SC-5MS"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p060",
    "name": "RC5 · Mblack",
    "category": "sucker",
    "categoryZh": "磁吸底座",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "product information · Radio station communication feeder Century Gold wire diameter, -5 wires · Cable connector: MJ (female) type at the antenna base end, M…",
    "images": [
      "/catalog/p060/1.jpg",
      "/catalog/p060/2.jpg",
      "/catalog/p060/3.jpg",
      "/catalog/p060/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "RC5M"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p061",
    "name": "WLNC1 · Walkie Talkie",
    "category": "WLN",
    "categoryZh": "WLN 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Model: C1 · Frequency range: 400-470MHz · Storage channel: 16 · Talking range: 3-5 kilometers · Size 135.8*56*21mmhandled",
    "images": [
      "/catalog/p061/1.jpg",
      "/catalog/p061/2.jpg",
      "/catalog/p061/3.jpg",
      "/catalog/p061/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "C1"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p062",
    "name": "WLNKD-C6walkie talkie",
    "category": "WLN",
    "categoryZh": "WLN 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Essential details Private Mold: Yes Place of Origin: Fujian, China Brand Name: WLN Model Number: KD-C6 Type: Handheld Dimensions: 135.8*56*21mm Freque…",
    "images": [
      "/catalog/p062/1.jpg",
      "/catalog/p062/2.jpg",
      "/catalog/p062/3.jpg",
      "/catalog/p062/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "KD-C6"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "Other,T/T"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p063",
    "name": "WLNKD-C50 Walkie Talkie",
    "category": "WLN",
    "categoryZh": "WLN 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Essential details Private Mold: Yes Place of Origin: Fujian, China Brand Name: WLN Model Number: C50 Type: Handheld Dimensions: 136*59*21mm Frequency …",
    "images": [
      "/catalog/p063/1.jpg",
      "/catalog/p063/2.jpg",
      "/catalog/p063/3.jpg",
      "/catalog/p063/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "KD-C50"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p064",
    "name": "WLNKD-C51 Two way radio",
    "category": "WLN",
    "categoryZh": "WLN 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Essential details Private Mold: Yes Place of Origin: Fujian, China Brand Name: WLN Model Number: C51 Type: Handheld Dimensions: 136*59*21mm Frequency …",
    "images": [
      "/catalog/p064/1.jpg",
      "/catalog/p064/2.jpg",
      "/catalog/p064/3.jpg",
      "/catalog/p064/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "KD-C51"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p065",
    "name": "HytraAP588",
    "category": "Hytera",
    "categoryZh": "海能达对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Switching Power Adapter(American standard), 1500m · AhBattery,Charger,Strap,Belt Clip,Documentation Kit,Antenna",
    "images": [
      "/catalog/p065/1.jpg",
      "/catalog/p065/2.jpg",
      "/catalog/p065/3.jpg",
      "/catalog/p065/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "AP588"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p066",
    "name": "HytraBD558",
    "category": "Hytera",
    "categoryZh": "海能达对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Switching Power Adapter(European standard), 1500m · Ah battery(Li),charger,Strap,Belt Clip,Documentation Kit,Antenna,",
    "images": [
      "/catalog/p066/1.jpg",
      "/catalog/p066/2.jpg",
      "/catalog/p066/3.jpg",
      "/catalog/p066/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BD558"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p067",
    "name": "HytraBD618",
    "category": "Hytera",
    "categoryZh": "海能达对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Switching Power Adapter(European standard), 1500m · Ah battery(Li),charger,Strap,Belt Clip,Documentation Kit,Antenna",
    "images": [
      "/catalog/p067/1.jpg",
      "/catalog/p067/2.jpg",
      "/catalog/p067/3.jpg",
      "/catalog/p067/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BD618"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p068",
    "name": "HytraBP558",
    "category": "Hytera",
    "categoryZh": "海能达对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Rich channel resources · Provide 256 channels, group communication is more flexible · HyteraDMGroup · Zone 1 · High energy battery · Using high-performance batteries…",
    "images": [
      "/catalog/p068/1.jpg",
      "/catalog/p068/2.jpg",
      "/catalog/p068/3.jpg",
      "/catalog/p068/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BP558"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p069",
    "name": "XiR P6600i · Battery",
    "category": "Battery",
    "categoryZh": "通用电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Brand Name:Ecome · Model Number:PMNN4543, XiR P6600i series and XiR P8600i series walkie talkie · Type:Li-ion Battery · Walkie Talkie Type:walkie talkie batter…",
    "images": [
      "/catalog/p069/1.jpg",
      "/catalog/p069/2.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "PMNN4543"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p070",
    "name": "FNBV104LI Battery",
    "category": "Battery",
    "categoryZh": "通用电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Model Number:FNBV104LIType:Battery · Walkie Talkie Type:Walkie talkie accessories · Warranty:1 Year · Model No:FNBV104LCell Type:Li-ion · Voltage:7.4VCapacity:220…",
    "images": [
      "/catalog/p070/1.jpg",
      "/catalog/p070/2.jpg",
      "/catalog/p070/3.jpg",
      "/catalog/p070/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "FNBV104LI"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p071",
    "name": "PMNN4066AC Battery",
    "category": "Battery",
    "categoryZh": "通用电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Essential details Model Number: PMNN4066AC Type: PMNN4066AC Name: PMNN4066AC Color: Black Power: 7.4V 11.1WH 1500mah MOQ: 50pcs Supply Ability Supply …",
    "images": [
      "/catalog/p071/1.jpg",
      "/catalog/p071/2.jpg",
      "/catalog/p071/3.jpg",
      "/catalog/p071/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "PMNN4066AC"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p072",
    "name": "FNB-V133LI",
    "category": "Battery",
    "categoryZh": "通用电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Model Number:FNB-V133LIRechargeable:RECHARGABLE, Yes · Use:walkie talkie · Type:Li-Ion, Rechargeable Batteries · Place of Origin:China · Color:black, Black · Compati…",
    "images": [
      "/catalog/p072/1.jpg",
      "/catalog/p072/2.jpg",
      "/catalog/p072/3.jpg",
      "/catalog/p072/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "FNB-V133LI"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p073",
    "name": "NH-31handheld antenna",
    "category": "handheld antenna",
    "categoryZh": "手持天线",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "Product Series: Handheld Antenna Series · Product name: NH-31 · Product Description:Frequency: 144MHz · Gain: 2.15d · BiLength: 1300mm · Weight: 380g · Interface: BNC, …",
    "images": [
      "/catalog/p073/1.jpg",
      "/catalog/p073/2.jpg",
      "/catalog/p073/3.jpg",
      "/catalog/p073/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "NH-31"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 article per Month"
      }
    ]
  },
  {
    "id": "p074",
    "name": "AL-800handheld antenna",
    "category": "handheld antenna",
    "categoryZh": "手持天线",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "Product Name: Twist Antenna for Handset · Category: High Gain Dual Segment Antenna Model: AL-800 Gain: 3.2DB(VHF)/5.6DB(UHF)Withstanding voltage: 10WImpe…",
    "images": [
      "/catalog/p074/1.jpg",
      "/catalog/p074/2.jpg",
      "/catalog/p074/3.jpg",
      "/catalog/p074/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "AL-800"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 article per Month"
      }
    ]
  },
  {
    "id": "p075",
    "name": "RH770",
    "category": "handheld antenna",
    "categoryZh": "手持天线",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "Model RH770144/430MHZ Profit: 3.0db (144MHZ) 5.5DB (430MHZ) Input resistance: 20W Impedance: 50 ohms Overall length: 93CM21.5cm (shortest)Weight: 85g …",
    "images": [
      "/catalog/p075/1.jpg",
      "/catalog/p075/2.jpg",
      "/catalog/p075/3.jpg",
      "/catalog/p075/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "RH770handheld antenna"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 article per Month"
      }
    ]
  },
  {
    "id": "p076",
    "name": "RH205handheld antenna",
    "category": "handheld antenna",
    "categoryZh": "手持天线",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "Product model: RH205 · Frequency of use: 144MHZ 50MHZ (can only receive · Length: 0.93m · Quantity: 90g (gram) weight · Interface: BNC-P interface",
    "images": [
      "/catalog/p076/1.jpg",
      "/catalog/p076/2.jpg",
      "/catalog/p076/3.jpg",
      "/catalog/p076/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "RH205"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 article per Month"
      }
    ]
  },
  {
    "id": "p077",
    "name": "K33 · Edge series",
    "category": "Edge series",
    "categoryZh": "Edge 系列",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Product parametersRODUCTPARAMETEBrand: RBTModel: K33 · Type: quick variable angle clip edge type · Product size: width 90x height 60x depth 63mm · Card slot de…",
    "images": [
      "/catalog/p077/1.jpg",
      "/catalog/p077/2.jpg",
      "/catalog/p077/3.jpg",
      "/catalog/p077/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "K33"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p078",
    "name": "RB400 Vehicle universal clip edge",
    "category": "Edge series",
    "categoryZh": "Edge 系列",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "product information · New name RB-400 · Colour: Black · Card slot width: 6 cm · Card slot thickness: 5mm · Applicable: trunk lid, trunk door · Adjustable axis: two axes…",
    "images": [
      "/catalog/p078/1.jpg",
      "/catalog/p078/2.jpg",
      "/catalog/p078/3.jpg",
      "/catalog/p078/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "RB400"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p079",
    "name": "car intercom antenna clip edge",
    "category": "Edge series",
    "categoryZh": "Edge 系列",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "product information · Card edge size: about W99.5XH58XD30.5mm · Card slot thickness: about 5.5mm · Adjustable axis: two axes · Quality: stainless steel",
    "images": [
      "/catalog/p079/1.jpg",
      "/catalog/p079/2.jpg",
      "/catalog/p079/3.jpg",
      "/catalog/p079/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "K400"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "D/A,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p080",
    "name": "Name 50W coaxial load",
    "category": "Edge series",
    "categoryZh": "Edge 系列",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Name 50W coaxial load · Model 50WOperating frequency bandDC~3GHZAverage power ≥50WImpedance Ω50VSWR <1.2 · Third order intermodulation ≤-120d · Bc 2x43d · BmAmbie…",
    "images": [
      "/catalog/p080/1.jpg",
      "/catalog/p080/2.jpg",
      "/catalog/p080/3.jpg",
      "/catalog/p080/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "Model 50W"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p081",
    "name": "ICOM SSB IC-718 Radio",
    "category": "ICOM",
    "categoryZh": "ICOM 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "General indicators · Frequency Range(according to different versions)model · Maximum current consumptionpower requirementsantenna connectornumber of channel…",
    "images": [
      "/catalog/p081/1.jpg",
      "/catalog/p081/2.jpg",
      "/catalog/p081/3.jpg",
      "/catalog/p081/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "IC-718"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "Japan"
      },
      {
        "label": "Supply Ability：",
        "value": "100 unit per Month"
      }
    ]
  },
  {
    "id": "p082",
    "name": "ICOM IC-2730E",
    "category": "ICOM",
    "categoryZh": "ICOM 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "IC-2730EProduct Information:- Frequency range: transmit 137-174/400-470MHz; receive 118-174/375-550MHz- Number of channels: 1000- Transmitting power: …",
    "images": [
      "/catalog/p082/1.jpg",
      "/catalog/p082/2.jpg",
      "/catalog/p082/3.jpg",
      "/catalog/p082/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "IC-2730E"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p083",
    "name": "ICOM IC-2730A",
    "category": "ICOM",
    "categoryZh": "ICOM 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "ICOM IC-2730AFrequency: Transmit: 144–148, 430–450MHz / Receive: 118–174, 375–550MHz · Memory Channels: 1052 channels (including 50 scan edges and 2 call…",
    "images": [
      "/catalog/p083/1.jpg",
      "/catalog/p083/2.jpg",
      "/catalog/p083/3.jpg",
      "/catalog/p083/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "ICOM IC-2730A"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p084",
    "name": "ICOM IC-8000",
    "category": "ICOM",
    "categoryZh": "ICOM 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "COM IC-8000 · Frequency: 144 – 148 MHz 136 – 174 MHz · Mode: FM (F3E, F2D)Number of memory channels: 207 (including 6 scan edges and 1 call channel)Operatin…",
    "images": [
      "/catalog/p084/1.jpg",
      "/catalog/p084/2.jpg",
      "/catalog/p084/3.jpg",
      "/catalog/p084/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "ICOM IC-8000"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p085",
    "name": "GM300 car stand",
    "category": "bracket",
    "categoryZh": "安装支架",
    "summary": "RF and antenna component for portable, mobile or vehicle communication installations.",
    "summaryZh": "适用于手持、移动或车载通信系统的天线及射频组件，可按频段与接口进行匹配。",
    "details": "car radio bracketGM3688 GM31...detailssend screw · Style: car stand (MOTOROLA) Applicable models: GM300 GM950 GM3188 GM3688 SM20 SM50M8268M8260M4550 etc.…",
    "images": [
      "/catalog/p085/1.jpg",
      "/catalog/p085/2.jpg",
      "/catalog/p085/3.jpg",
      "/catalog/p085/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "GM300"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p086",
    "name": "CP1660PTT",
    "category": "PTTdust cover",
    "categoryZh": "PTTdust cover",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Rubber PTT Bezel and Transmitter Button Replacement Accessories for Motorola Walkie Talkie CP1660 CP1300 CP1200 CP1308",
    "images": [
      "/catalog/p086/1.jpg",
      "/catalog/p086/2.jpg",
      "/catalog/p086/3.jpg",
      "/catalog/p086/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "CP1660"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,D/A,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p087",
    "name": "CP200 Earphone Dust Cover",
    "category": "PTTdust cover",
    "categoryZh": "PTTdust cover",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Audio Jack Dust Cover for Motorola Radio CP200 CP040 CP140 CP150 CP160 CP180 EP450 PR400 GP3688 Earphone Dust Cover",
    "images": [
      "/catalog/p087/1.jpg",
      "/catalog/p087/2.jpg",
      "/catalog/p087/3.jpg",
      "/catalog/p087/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "CP200"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p088",
    "name": "CP200D Radio Earpiece Dust Cover",
    "category": "PTTdust cover",
    "categoryZh": "PTTdust cover",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Item Weight ‎12.8 ounces · Product Dimensions ‎4 x 3.5 x 0.3 inches · Country of Origin ‎China · Warranty ‎1 year",
    "images": [
      "/catalog/p088/1.jpg",
      "/catalog/p088/2.jpg",
      "/catalog/p088/3.jpg",
      "/catalog/p088/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "CP200D"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p089",
    "name": "DEP450 · Radio Walkie Talkie Replacement Accessories",
    "category": "PTTdust cover",
    "categoryZh": "PTTdust cover",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "About this item · Two Way Radio Launch Button · Type: Talk PTT Button · Perfect to replace the old PTT Button · Mounts quickly and securely to your radio robust a…",
    "images": [
      "/catalog/p089/1.jpg",
      "/catalog/p089/2.jpg",
      "/catalog/p089/3.jpg",
      "/catalog/p089/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "DEP450PTT"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p090",
    "name": "CP200 Knob",
    "category": "knob",
    "categoryZh": "旋钮",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Item Weight ‎0.705 ounces · Package Dimensions ‎7.56 x 4.53 x 0.75 inches · Country of Origin ‎China · Item model number ‎KB-GP328",
    "images": [
      "/catalog/p090/1.jpg",
      "/catalog/p090/2.jpg",
      "/catalog/p090/3.jpg",
      "/catalog/p090/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "‎KB-GP328"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p091",
    "name": "DGP4150 Knob",
    "category": "knob",
    "categoryZh": "旋钮",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Volume Control Knob Channel Selector Knob Compatible with Motorola Two Way Radio DGP4150 DGP6150 XIR P8200 P8260 P8268",
    "images": [
      "/catalog/p091/1.jpg",
      "/catalog/p091/2.jpg",
      "/catalog/p091/3.jpg",
      "/catalog/p091/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "DGP4150 Knob"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p092",
    "name": "DP4800knob",
    "category": "knob",
    "categoryZh": "旋钮",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "About this item · Two Way Radio For Motorola Xir P8600 P8608 P8668 DGP8050 Volume knob + Channel selector knob Walkie Talkie Replacement Accessories · Mount…",
    "images": [
      "/catalog/p092/1.jpg",
      "/catalog/p092/2.jpg",
      "/catalog/p092/3.jpg",
      "/catalog/p092/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "DP4800knob"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p093",
    "name": "RDV5100knob",
    "category": "knob",
    "categoryZh": "旋钮",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Item Weight ‎0.317 ounces · Package Dimensions ‎5.75 x 3.94 x 0.51 inches · Country of Origin ‎China · Item model number ‎KB-EP150",
    "images": [
      "/catalog/p093/1.jpg",
      "/catalog/p093/2.jpg",
      "/catalog/p093/3.jpg",
      "/catalog/p093/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "‎KB-EP150"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p094",
    "name": "DGP4150",
    "category": "adapter",
    "categoryZh": "转接头",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "escription:Audio Adaptor for Motorola MOTOTRBO radio as HLN9783 · Radio APX series: APX-1000, APX-2000, APX-4000, APX-4000 P25, APX-6000, APX-6000 P25, A…",
    "images": [
      "/catalog/p094/1.jpg",
      "/catalog/p094/2.jpg",
      "/catalog/p094/3.jpg",
      "/catalog/p094/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "ADP-PM11-2"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p095",
    "name": "GP328adapter",
    "category": "adapter",
    "categoryZh": "转接头",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Audio Adapter for Earpiece Headset PTT Mic 、 HT750 HT1250 HT1250 LS HT1550 GP340 GP360 Gp328 pro5150 to 2 Pin CP040 DEP450 Connector · Plug on and use, n…",
    "images": [
      "/catalog/p095/1.jpg",
      "/catalog/p095/2.jpg",
      "/catalog/p095/3.jpg",
      "/catalog/p095/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "ADP-PM03-2"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p096",
    "name": "GP328 · Plus",
    "category": "adapter",
    "categoryZh": "转接头",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Package Dimensions 3.03 x 2.36 x 1.06 inches · Item Weight 1.02 pounds · Item model number ADP-PM04-2",
    "images": [
      "/catalog/p096/1.jpg",
      "/catalog/p096/2.jpg",
      "/catalog/p096/3.jpg",
      "/catalog/p096/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "ADP-PM04-2"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p097",
    "name": "GP388adapter",
    "category": "adapter",
    "categoryZh": "转接头",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "About this item · This adapter allows the use of any for Motorola 2 pin (2.5/3.5mm) accessory to be used on radios .Plug on and use, no driver/software i…",
    "images": [
      "/catalog/p097/1.jpg",
      "/catalog/p097/2.jpg",
      "/catalog/p097/3.jpg",
      "/catalog/p097/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "ADP-PM04-2"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p098",
    "name": "T8000power supply",
    "category": "power supply",
    "categoryZh": "电源",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "Category: vehicle power supply / marine power supply 45A (power supply 24V to 13.8V)Model: T8000 · Input voltage: DC 18V-40VOutput voltage: DC 13.8V ± 0 …",
    "images": [
      "/catalog/p098/1.jpg",
      "/catalog/p098/2.jpg",
      "/catalog/p098/3.jpg",
      "/catalog/p098/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "T8000"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 unit per Month"
      }
    ]
  },
  {
    "id": "p099",
    "name": "PS1220-MS",
    "category": "power supply",
    "categoryZh": "电源",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "PS1220-RB regulated power supply · Dimensions: 295*180*85(m)Total weight: 6.8kg · Input voltage AC220V±10%, output voltage DC13.8V02, output current 20A, sm…",
    "images": [
      "/catalog/p099/1.jpg",
      "/catalog/p099/2.jpg",
      "/catalog/p099/3.jpg",
      "/catalog/p099/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "PS1220-MS"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p100",
    "name": "QJE PS30SWIV switching DC power supply",
    "category": "power supply",
    "categoryZh": "电源",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "QJE PS30SWIV switching DC power supply · Input voltage: 110-220V ACOutput Voltage: 9 – 15 V DC variable · Dimensions: 155 x 70 x 205mm · Weight 1.5 kg · Panel Fea…",
    "images": [
      "/catalog/p100/1.jpg",
      "/catalog/p100/2.jpg",
      "/catalog/p100/3.jpg",
      "/catalog/p100/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "PS30SWIV"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 pcs per Month"
      }
    ]
  },
  {
    "id": "p101",
    "name": "KDW-230A Car Radio Power Supply Feature: 1. The size is small, with streamlined shape, and whole body is fully sealed. Meanwhi",
    "category": "power supply",
    "categoryZh": "电源",
    "summary": "Power and charging accessory for professional radio equipment and supporting installations.",
    "summaryZh": "面向专业无线通信设备的供电与充电配件，具体电压、接口及兼容性可按型号确认。",
    "details": "KDW-230A Car Radio Power Supply Feature:1. The size is small, with streamlined shape, and whole body is fully sealed. Meanwhile, it is easy to carry.2…",
    "images": [
      "/catalog/p101/1.jpg",
      "/catalog/p101/2.jpg",
      "/catalog/p101/3.jpg",
      "/catalog/p101/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "KDW-230A Car Radio Power Supply Feature: 1. The"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p102",
    "name": "QYT CB-27",
    "category": "car intercom",
    "categoryZh": "车载对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "QYT CB-27 · General Specifications:Modulation Mode: AM/FMFrequency range: 26.965-27.405 MHz · Channels: 40 · Power output: 4W AM/FMInput voltage: 12/24VDimensi…",
    "images": [
      "/catalog/p102/1.jpg",
      "/catalog/p102/2.jpg",
      "/catalog/p102/3.jpg",
      "/catalog/p102/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "QYT CB-27"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p103",
    "name": "YAESU FT-2980R",
    "category": "YAESU",
    "categoryZh": "YAESU 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "YAESU FT-2980RFrequency range: Tx 136 – 174 MHz (Asia version) 144 – 148 MHz (US version)Rx 136 – 174 MHz · Channel step: 5/10/12.5/15/20/25/50/100 k · HzSt…",
    "images": [
      "/catalog/p103/1.jpg",
      "/catalog/p103/2.jpg",
      "/catalog/p103/3.jpg",
      "/catalog/p103/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "YAESU FT-2980R"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p104",
    "name": "YAESU FT-7900R/E",
    "category": "YAESU",
    "categoryZh": "YAESU 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "YAESU FT-7900R/Efeature1. Five one-button ultra-memory2.1000 memories3.50 W output (430 W @ 45 MHz)4. DCS5. Backlit DTMF Microphone6. Large Full Glow™…",
    "images": [
      "/catalog/p104/1.jpg",
      "/catalog/p104/2.jpg",
      "/catalog/p104/3.jpg",
      "/catalog/p104/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "YAESU FT-7900R/E"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p105",
    "name": "FT-65R",
    "category": "YAESU",
    "categoryZh": "YAESU 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Port: Guangzhou, China · Brand: YAESUModel: FT-65RFrequency range:Launch: 136-174 MHZ / 400-480 MHZReception: 65-108 MHZ / 136-174 MHZ / 400-480 MHZNumbe…",
    "images": [
      "/catalog/p105/1.jpg",
      "/catalog/p105/2.jpg",
      "/catalog/p105/3.jpg",
      "/catalog/p105/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "FT-65R"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "Japan"
      },
      {
        "label": "Supply Ability：",
        "value": "100 unit per Month"
      }
    ]
  },
  {
    "id": "p106",
    "name": "YAESUFT-3000M",
    "category": "YAESU",
    "categoryZh": "YAESU 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Port: Guangzhou, China · Brand: YAESUModel: FT-3000MFrequency range reception:110 - 180/300 - 500 MHz/800 - 999 MHz (cellular blocking)Transmit frequency…",
    "images": [
      "/catalog/p106/1.jpg",
      "/catalog/p106/2.jpg",
      "/catalog/p106/3.jpg",
      "/catalog/p106/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "FT-3000M"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100 unit per Month"
      }
    ]
  },
  {
    "id": "p107",
    "name": "DP1400",
    "category": "MOTOROLA",
    "categoryZh": "摩托罗拉对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Port: Guangzhou, China · Brand: Motorola · Model: DP1400 · Type:Digital · Power: 5WMemory channel: 16 CHFrequency Range:VHF: 136-174MHzUHF: 403-470MHz · Output frequ…",
    "images": [
      "/catalog/p107/1.jpg",
      "/catalog/p107/2.jpg",
      "/catalog/p107/3.jpg",
      "/catalog/p107/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "DP1400"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p108",
    "name": "DP-2400E",
    "category": "MOTOROLA",
    "categoryZh": "摩托罗拉对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Port: Guangzhou, China · Brand: Motorola · Model: DP-2400EFrequency: 146-174MHz/403-527MHz · Channel: 16 · Grid spacing: 12.5/20/25 k · HzOperating temperature range…",
    "images": [
      "/catalog/p108/1.jpg",
      "/catalog/p108/2.jpg",
      "/catalog/p108/3.jpg",
      "/catalog/p108/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "DP-2400E"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 pcs per Month"
      }
    ]
  },
  {
    "id": "p109",
    "name": "EVX261",
    "category": "MOTOROLA",
    "categoryZh": "摩托罗拉对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Port: Guangzhou, China · Brand：MOTOROLAModel: EVX261 · Frequency：VHF:136-174MHzUHF:403-470MHz · Channel spacing :25*/12.5k · HzNumber of Channels:16 · Programmable k…",
    "images": [
      "/catalog/p109/1.jpg",
      "/catalog/p109/2.jpg",
      "/catalog/p109/3.jpg",
      "/catalog/p109/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "EVX261"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p110",
    "name": "Motorola R7",
    "category": "MOTOROLA",
    "categoryZh": "摩托罗拉对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Motorola R71. UHF and VHF2. Digital and analog transmission3. 1000 channels (display) or 64 channels (non-display)4.4W (UHF) and 5W (VHF) maximum powe…",
    "images": [
      "/catalog/p110/1.jpg",
      "/catalog/p110/2.jpg",
      "/catalog/p110/3.jpg",
      "/catalog/p110/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "R7"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "Malaysia"
      },
      {
        "label": "Supply Ability：",
        "value": "200 unit per Month"
      }
    ]
  },
  {
    "id": "p111",
    "name": "MAXTON8800",
    "category": "MAXTON",
    "categoryZh": "MAXTON 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Port: Guangzhou, China · Brand: MXTModel：MXT-8800 · Frequency Range：136-174MHz/400-480MHz · Channel capacity: 200 channels · Channel spacing: 25KHz, 20KHz, 12.5KH…",
    "images": [
      "/catalog/p111/1.jpg",
      "/catalog/p111/2.jpg",
      "/catalog/p111/3.jpg",
      "/catalog/p111/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "：MXT-8800"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p112",
    "name": "MAXTONMXT-8R analog hand walkie-talkie is small and light for hotel security property",
    "category": "MAXTON",
    "categoryZh": "MAXTON 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Model: MXT-8RFrequency range: 137-174MHz/403-470MHZOperating temperature range: 20°C~+60°CNumber of channels: 16 channels · Working mode: same frequency …",
    "images": [
      "/catalog/p112/1.jpg",
      "/catalog/p112/2.jpg",
      "/catalog/p112/3.jpg",
      "/catalog/p112/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "MXT-8R"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p113",
    "name": "MAXTON MXT-A8 · Iwalkie-talkie",
    "category": "MAXTON",
    "categoryZh": "MAXTON 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Technical Specifications: Model: MXTA8I Frequency Range: VHF:136-174MHzUHF: 400-520MHz · Number of channels: 16 · Working voltage \"7.4VFrequency Stability: …",
    "images": [
      "/catalog/p113/1.jpg",
      "/catalog/p113/2.jpg",
      "/catalog/p113/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "MXT-A8I"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p114",
    "name": "MXTON MXT-T8 walkie-talkie",
    "category": "MAXTON",
    "categoryZh": "MAXTON 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Model: MXT-T8 · Frequency range: VHF 136-174MHz 245-246MHZUHF 400-480MHz 350-390MHZ465-520MHz · Frequency stability: +25PPm · Rated voltage: DC7.2V (rechargeab…",
    "images": [
      "/catalog/p114/1.jpg",
      "/catalog/p114/2.jpg",
      "/catalog/p114/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "MXT-T8"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p115",
    "name": "TM-281A",
    "category": "Kenwood",
    "categoryZh": "建伍对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Model Number:TM-281AType:Vehicle Mouted · Dimensions:160 x 43 x 137 mm · Frequency Range:136-174 MHz · Storage Channel:128 · Talk Range:1-25km · Mode:F3E (FM)Power R…",
    "images": [
      "/catalog/p115/1.jpg",
      "/catalog/p115/2.jpg",
      "/catalog/p115/3.jpg",
      "/catalog/p115/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "TM-281A"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "500 unit per Month"
      }
    ]
  },
  {
    "id": "p116",
    "name": "Kenwood TK-3107",
    "category": "Kenwood",
    "categoryZh": "建伍对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Kenwood TK-31071. Frequency range: 400-470MHz2. Channel: 163.Output power: 4W/1W4. Built-in CTCSS/DCS5. Wide and narrow channel bandwidth6. Time-out t…",
    "images": [
      "/catalog/p116/1.jpg",
      "/catalog/p116/2.jpg",
      "/catalog/p116/3.jpg",
      "/catalog/p116/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "TK-3107"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p117",
    "name": "TYT TH-8600",
    "category": "TYT",
    "categoryZh": "TYT 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "TYT TH-8600 Mini 25W Dual Band Ham Radio Dock · Frequency Range (MHz): VHF: 144-148 MHz / UHF: 420-450 MHz · Frequency stability: ±1ppm · Rated voltage: DC 13.…",
    "images": [
      "/catalog/p117/1.jpg",
      "/catalog/p117/2.jpg",
      "/catalog/p117/3.jpg",
      "/catalog/p117/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "TYT TH-8600"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p118",
    "name": "TYT TH-9000D Plus",
    "category": "TYT",
    "categoryZh": "TYT 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "月英cici:TYT TH-9000D Plus · Function:1. Frequency range: 144-148MHz2. Output power: 10W/25W/60W3.8 groups of scramblers4. Tone: CTCSS/DCS Setup and Scan 0…",
    "images": [
      "/catalog/p118/1.jpg",
      "/catalog/p118/2.jpg",
      "/catalog/p118/3.jpg",
      "/catalog/p118/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "TYT TH-9000D Plus"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p119",
    "name": "MD-795",
    "category": "TYT",
    "categoryZh": "TYT 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "MD-795 · Features of DMR digital walkie-talkie · Monitor · 4 areas with a total of 64 channels · Online upgrade function · Power saving / low voltage ala…",
    "images": [
      "/catalog/p119/1.jpg",
      "/catalog/p119/2.png",
      "/catalog/p119/3.jpg",
      "/catalog/p119/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "MD-795"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p120",
    "name": "TYTMD - 680",
    "category": "TYT",
    "categoryZh": "TYT 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Port: Guangzhou, China · Brand: TYTModel: MD - 680 · Frequency Range: UHF400~480MHz / VHF 136-174MHz · Memory Channel: 32 · Battery Capacity: 2200 · Mah supplies lon…",
    "images": [
      "/catalog/p120/1.jpg",
      "/catalog/p120/2.jpg",
      "/catalog/p120/3.jpg",
      "/catalog/p120/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "MD - 680"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p121",
    "name": "ALINCODJ-VX46walkie talkie",
    "category": "ALINCO",
    "categoryZh": "ALINCO 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "STANDARD ACCESSORIESStandard AccessoriesEBP-101 Li-ion battery pack(7.4V1800m · Ah)EDC-219 Rapid charger standEDC-221ACAdapterEBC-51 Belt Cilp · Instruction…",
    "images": [
      "/catalog/p121/1.jpg",
      "/catalog/p121/2.jpg",
      "/catalog/p121/3.jpg",
      "/catalog/p121/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "ALINCODJ-VX46"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Year"
      }
    ]
  },
  {
    "id": "p122",
    "name": "ALINCOEBP-101LI-lon BATTERY",
    "category": "ALINCO",
    "categoryZh": "ALINCO 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "ALINCOEBP-101LI-lon BATTERYDJ-VX46DC7.4V =-=1800m · Ah(13.32 · Wh)LIMITED CHARGE VOLTAGE:8.4VCHARGING TEMPERATURE RANGE:0C-40C(32F-113F)MODEL:643960ALINCO.I…",
    "images": [
      "/catalog/p122/1.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "EBP-101"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p123",
    "name": "ALINCODJ-W10",
    "category": "ALINCO",
    "categoryZh": "ALINCO 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Brand：ALINCOmodel ：DJ-W10 · Frequency : [TX/RX] 136.000 – 173.995 MHz[RX Only] 76-108 MHz · Mode : F3E (16K0F3E/11K0F3E / RX Only WFM)Progammable Channels :…",
    "images": [
      "/catalog/p123/1.jpg",
      "/catalog/p123/2.jpg",
      "/catalog/p123/3.jpg",
      "/catalog/p123/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "DJ-W10"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p124",
    "name": "ALINCO EBP-88 Li-ion battery",
    "category": "ALINCO",
    "categoryZh": "ALINCO 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "ALINCO walkie-talkie EBP-88 Li-ion battery · Compatible with DJ-A10/DJ-A40/DJ-100/DJ-500",
    "images": [
      "/catalog/p124/1.jpg",
      "/catalog/p124/2.jpg",
      "/catalog/p124/3.jpg",
      "/catalog/p124/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "EBP-88 Li-ion battery"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p125",
    "name": "Vertex StandardVX231",
    "category": "Vertex",
    "categoryZh": "Vertex 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Port: Guangzhou, China · Brand: VERTEXModel: VX231 · Frequency Range :VHF: 134 - 174 MHzUHF: 400 - 470 MHz · Channel : 16 · Power supply: 7.4 · Vdirect current. Curr…",
    "images": [
      "/catalog/p125/1.jpg",
      "/catalog/p125/2.jpg",
      "/catalog/p125/3.jpg",
      "/catalog/p125/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "VX231"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p126",
    "name": "FNB-83 battery",
    "category": "Vertex",
    "categoryZh": "Vertex 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Vertex walkie-talkie FNB-83 battery · Compatible with VX-168/VX-160/VX-418/VX-428/VX-210A/VX-218/VX-400",
    "images": [
      "/catalog/p126/1.jpg",
      "/catalog/p126/2.jpg",
      "/catalog/p126/3.jpg",
      "/catalog/p126/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "FNB-83"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 pcs per Month"
      }
    ]
  },
  {
    "id": "p127",
    "name": "FNB-110LI Battery",
    "category": "Vertex",
    "categoryZh": "Vertex 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Marantz Walkie Talkie FNB-110LI Battery · Compatible with HX290/HX290S",
    "images": [
      "/catalog/p127/1.jpg",
      "/catalog/p127/2.jpg",
      "/catalog/p127/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "FNB-110LI"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p128",
    "name": "FNB-V103 LI battery",
    "category": "Vertex",
    "categoryZh": "Vertex 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Vertex walkie-talkie FNB-V103 LI battery · Adapt to VX228/VX231VX230",
    "images": [
      "/catalog/p128/1.jpg",
      "/catalog/p128/2.jpg",
      "/catalog/p128/3.jpg",
      "/catalog/p128/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "FNB-V103 LI"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p129",
    "name": "NSP-150VProduct name: car walkie-talkie speaker/car radio speaker/speaker",
    "category": "speaker",
    "categoryZh": "扬声器",
    "summary": "Professional audio accessory for clear listening, PTT operation and reliable field communication.",
    "summaryZh": "用于清晰收听、PTT 操作及现场通信的专业音频配件，可按接口与机型进行匹配。",
    "details": "Product name: car walkie-talkie speaker/car radio speaker/speaker · Model: NSP-150VApplicable: YAESU/ICOM/KENWOOD/MOTOROLA car radio · Power: 3WCable length…",
    "images": [
      "/catalog/p129/1.jpg",
      "/catalog/p129/2.jpg",
      "/catalog/p129/3.jpg",
      "/catalog/p129/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "NSP-150V"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "100000 pcs per Month"
      }
    ]
  },
  {
    "id": "p130",
    "name": "P600 · Product name: car walkie-talkie speaker/car radio speaker/speaker",
    "category": "speaker",
    "categoryZh": "扬声器",
    "summary": "Professional audio accessory for clear listening, PTT operation and reliable field communication.",
    "summaryZh": "用于清晰收听、PTT 操作及现场通信的专业音频配件，可按接口与机型进行匹配。",
    "details": "Product name: car walkie-talkie speaker/car radio speaker/speaker · Model: P600 · Applicable: YAESU/ICOM/KENWOOD/MOTOROLA car radio · Power: 3WCable length: 3.…",
    "images": [
      "/catalog/p130/1.jpg",
      "/catalog/p130/2.jpg",
      "/catalog/p130/3.jpg",
      "/catalog/p130/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "P600"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p131",
    "name": "SP-35 · External speaker for walkie-talkie",
    "category": "speaker",
    "categoryZh": "扬声器",
    "summary": "Professional audio accessory for clear listening, PTT operation and reliable field communication.",
    "summaryZh": "用于清晰收听、PTT 操作及现场通信的专业音频配件，可按接口与机型进行匹配。",
    "details": "SP-35 · External speaker for walkie-talkie",
    "images": [
      "/catalog/p131/1.png",
      "/catalog/p131/2.png",
      "/catalog/p131/3.png",
      "/catalog/p131/4.png"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "SP-35"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p132",
    "name": "TS-750 · Product name: car walkie-talkie speaker/car radio speaker/speaker",
    "category": "speaker",
    "categoryZh": "扬声器",
    "summary": "Professional audio accessory for clear listening, PTT operation and reliable field communication.",
    "summaryZh": "用于清晰收听、PTT 操作及现场通信的专业音频配件，可按接口与机型进行匹配。",
    "details": "Product name: car walkie-talkie speaker/car radio speaker/speaker · Model: TS-750 · Applicable: YAESU/ICOM/KENWOOD/MOTOROLA car radio · Power: 3 · Winput: 3WMaxim…",
    "images": [
      "/catalog/p132/1.jpg",
      "/catalog/p132/2.jpg",
      "/catalog/p132/3.jpg",
      "/catalog/p132/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "TS-750"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p133",
    "name": "DJ-W10 LCD",
    "category": "LCD",
    "categoryZh": "显示屏",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Suitable for Alinco walkie-talkie DJ-W10 LCD",
    "images": [
      "/catalog/p133/1.jpg",
      "/catalog/p133/2.jpg",
      "/catalog/p133/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "DJ-W10 LCD"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p134",
    "name": "GP338LCD",
    "category": "LCD",
    "categoryZh": "显示屏",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "GP338LCD",
    "images": [
      "/catalog/p134/1.jpg",
      "/catalog/p134/2.jpg",
      "/catalog/p134/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "GP338LCD"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Refuse"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p135",
    "name": "GP338LCD",
    "category": "LCD",
    "categoryZh": "显示屏",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Applicable to GP338LCD",
    "images": [
      "/catalog/p135/1.jpg",
      "/catalog/p135/2.jpg",
      "/catalog/p135/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "Applicable to GP338LCD"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p136",
    "name": "For GP338/GP380/PTX760/MTX960LCD",
    "category": "LCD",
    "categoryZh": "显示屏",
    "summary": "Supporting component for two-way radios, mobile installations and wireless communication systems.",
    "summaryZh": "用于对讲机、车载安装及无线通信系统的配套组件，可按型号与使用场景进行匹配。",
    "details": "Suitable for Motorola walkie-talkie LCDFor GP338/GP380/PTX760/MTX960",
    "images": [
      "/catalog/p136/1.jpg",
      "/catalog/p136/2.jpg",
      "/catalog/p136/3.jpg",
      "/catalog/p136/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "MTX960"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p137",
    "name": "RBT-D828",
    "category": "RBT POC",
    "categoryZh": "RBT 公网对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "D828CUTeH4G Te · St GUPNational coverage · No distance limitGPS/Big Dipper positioning4G ALL NETWORK CONNECTEDVEHICLE TERMINAL",
    "images": [
      "/catalog/p137/1.jpg",
      "/catalog/p137/2.jpg",
      "/catalog/p137/3.jpg",
      "/catalog/p137/4.jpg"
    ],
    "specs": [
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p138",
    "name": "RBT-G8800",
    "category": "RBT POC",
    "categoryZh": "RBT 公网对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Light and stylish · Small and stylish · Small body, easy and portable · Breaking the size line, the overall height is only 11.5cm · Small size, easy and portable.…",
    "images": [
      "/catalog/p138/1.jpg",
      "/catalog/p138/2.jpg",
      "/catalog/p138/3.jpg",
      "/catalog/p138/4.jpg"
    ],
    "specs": [
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p139",
    "name": "RBT-R3",
    "category": "RBT POC",
    "categoryZh": "RBT 公网对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Model RBT-R3 · Function: 4G public network machine All over the world regardless of distance 72 hours standby",
    "images": [
      "/catalog/p139/1.jpg",
      "/catalog/p139/2.jpg",
      "/catalog/p139/3.jpg",
      "/catalog/p139/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "RBT-R3"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p140",
    "name": "RBT-G9 public network intercom",
    "category": "RBT POC",
    "categoryZh": "RBT 公网对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "MD-795DMR digital walkie-talkie · Monitoring/low battery reminder/dual-mode communication mode 4 areas with a total of 64 channels/transmission high and …",
    "images": [
      "/catalog/p140/1.jpg",
      "/catalog/p140/2.jpg",
      "/catalog/p140/3.jpg",
      "/catalog/p140/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "RBT-G9"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p141",
    "name": "Model TK11(8)",
    "category": "Quan Sheng",
    "categoryZh": "泉盛对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Model TK11(8)Transmitting power 10w · Channel 999 · Channel 10 · Receive frequency band 0.153~1160MHZTransmit frequency band 50~54MHz, 136~174MHz, 350~490MHZFM…",
    "images": [
      "/catalog/p141/1.jpg",
      "/catalog/p141/2.jpg",
      "/catalog/p141/3.jpg",
      "/catalog/p141/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "TK11(8)"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 unit per Month"
      }
    ]
  },
  {
    "id": "p142",
    "name": "CB-27 shortwave radio 26-27MHz intercom ship QYT shortwave CB radio fishing boat vehicle station",
    "category": "QYT",
    "categoryZh": "QYT 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "CB-27 shortwave radio 26-27MHz intercom ship QYT shortwave CB radio fishing boat vehicle station",
    "images": [
      "/catalog/p142/1.jpg",
      "/catalog/p142/2.jpg",
      "/catalog/p142/3.jpg",
      "/catalog/p142/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "Model: BC27"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "Other,T/T"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p143",
    "name": "KT-WP12 · Car walkie-talkie",
    "category": "QYT",
    "categoryZh": "QYT 对讲机",
    "summary": "Professional radio equipment for dependable voice communication in commercial, industrial and field environments.",
    "summaryZh": "面向商业、工业及户外作业场景的专业无线通信设备，具体频段、功率与配置可按型号确认。",
    "details": "Model: KT-WP12 · Frequency range: VHF: 136-174MHZUHF: 400-480MHz · Number of channels: 200 · Channel channel spacing: 25KHz (wide) 20K (medium) 12.5 · Operating v…",
    "images": [
      "/catalog/p143/1.jpg",
      "/catalog/p143/2.jpg",
      "/catalog/p143/3.jpg",
      "/catalog/p143/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "Model: KT-WP12"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 unit per Month"
      }
    ]
  },
  {
    "id": "p144",
    "name": "HNN9010A Explosion-proof battery",
    "category": "MOTOROLABattery",
    "categoryZh": "摩托罗拉电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Model: HNN9010A Explosion-Proof Battery · Battery Type: Lithium-ion battery · Capacity: 1600 m · AhWeight: 150 grams · Voltage: 7.4 Volts · Compatible with: Two-way …",
    "images": [
      "/catalog/p144/1.jpg",
      "/catalog/p144/2.jpg",
      "/catalog/p144/3.jpg",
      "/catalog/p144/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "HNN9010A"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p145",
    "name": "DP1400 Battery",
    "category": "MOTOROLABattery",
    "categoryZh": "摩托罗拉电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Number:NNTN4970 · Rechargeable:Use:Walkie talkie · Type:Standard Battery, Battery Pack, Li-Ion, Rechargeable Batteries · Place of Origin:China · Color:black · Produc…",
    "images": [
      "/catalog/p145/1.jpg",
      "/catalog/p145/2.jpg",
      "/catalog/p145/3.jpg",
      "/catalog/p145/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "NNTN4970"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p146",
    "name": "DP4400 Battery",
    "category": "MOTOROLABattery",
    "categoryZh": "摩托罗拉电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Overview · Essential details · Brand Name:Ecome · Model Number:NNTN8129 · Rechargeable · Use:Walkie talkie · Type:Standard Battery, Battery Pack, Li-Ion, Rechargeable B…",
    "images": [
      "/catalog/p146/1.jpg",
      "/catalog/p146/2.jpg",
      "/catalog/p146/3.jpg",
      "/catalog/p146/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "NNTN8129"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p147",
    "name": "GP328 · Battery",
    "category": "MOTOROLABattery",
    "categoryZh": "摩托罗拉电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "GP328 GP338 GP380 OEM 1800MAH Li ion walkie talkie Battery HNN9013",
    "images": [
      "/catalog/p147/1.jpg",
      "/catalog/p147/2.jpg",
      "/catalog/p147/3.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "HNN9013D"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p148",
    "name": "BP-196",
    "category": "ICOM  Battery",
    "categoryZh": "ICOM 电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Number:BP-196 · Rechargeable:Use:Walkie talkie · Type:Standard Battery, Battery Pack, Li-Ion, Rechargeable Batteries · Place of Origin:China · Color:black · Products…",
    "images": [
      "/catalog/p148/1.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BP-196"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p149",
    "name": "BP210battery",
    "category": "ICOM  Battery",
    "categoryZh": "ICOM 电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "ICOM battery · Adapt to F26/F16/F43/F4230/F4161/F4263",
    "images": [
      "/catalog/p149/1.jpg",
      "/catalog/p149/2.jpg",
      "/catalog/p149/3.jpg",
      "/catalog/p149/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BP210"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p150",
    "name": "BP-266 battery",
    "category": "ICOM  Battery",
    "categoryZh": "ICOM 电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Applicable to ICOM walkie-talkie BP-266 battery · Compatible with IC-M23/IC-M24",
    "images": [
      "/catalog/p150/1.jpg",
      "/catalog/p150/2.jpg",
      "/catalog/p150/3.jpg",
      "/catalog/p150/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BP-266"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p151",
    "name": "BP-279battery",
    "category": "ICOM  Battery",
    "categoryZh": "ICOM 电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Model: BP-279 · Core: Japan Sanyoelectricity · Voltage: 7.4V electricity · Applicable models: ICT10 IC-A16IC-F10001C-F2000IC-V881C-U881C-G88 · Beiji Quanbao packa…",
    "images": [
      "/catalog/p151/1.jpg",
      "/catalog/p151/2.jpg",
      "/catalog/p151/3.jpg",
      "/catalog/p151/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BP-279"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p152",
    "name": "BL1719",
    "category": "Hytera Battery",
    "categoryZh": "海能达电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Number:BL1719 · Rechargeable:Use:Walkie talkie · Type:Standard Battery, Battery Pack, Li-Ion, Rechargeable Batteries · Place of Origin:China · Color:black · Products…",
    "images": [
      "/catalog/p152/1.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BL1719"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p153",
    "name": "HyerraAP518",
    "category": "Hytera Battery",
    "categoryZh": "海能达电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Switching Power Adapter(American standard), 4000m · Ah Li-Polymer battery,Type-C cable,Strap,Belt Clip,Documentation Kit,Antenna",
    "images": [],
    "specs": [
      {
        "label": "Product Code：",
        "value": "AP518"
      },
      {
        "label": "OEM：",
        "value": "Refuse"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "110000 unit per Month"
      }
    ]
  },
  {
    "id": "p154",
    "name": "HyteraAP510",
    "category": "Hytera Battery",
    "categoryZh": "海能达电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Hytera Polymer Battery Pack Model: BP401011CPSU39T Nominal Voltage: 3.85V Charging Limit Battery: 4.4V Rated Capacity: 4000m · Ah/15.4 · Wh Warning: Please …",
    "images": [
      "/catalog/p154/1.jpg",
      "/catalog/p154/2.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BP401011CPSU39T"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p155",
    "name": "BL2020 Hytera battery",
    "category": "Hytera Battery",
    "categoryZh": "海能达电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "BL2020 Hytera walkie-talkie battery · Compatible with PD500, PD560, and PD660",
    "images": [
      "/catalog/p155/1.jpg",
      "/catalog/p155/2.jpg",
      "/catalog/p155/3.jpg",
      "/catalog/p155/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BL2020"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p156",
    "name": "UV-5R Battery",
    "category": "Baofeng Battery",
    "categoryZh": "宝锋电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Baofeng UV-5R UV-5RE walkie-talkie mobile phone black camouflage large capacity lengthened thickened lithium battery battery box 3800MA",
    "images": [
      "/catalog/p156/1.jpg",
      "/catalog/p156/2.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "UV-5R U"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p157",
    "name": "Baofeng BL-5 battery",
    "category": "Baofeng Battery",
    "categoryZh": "宝锋电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Baofeng BL-5 battery · For UV-5R. UV-5X3.BF-F8HPCan be charged with TYPE C",
    "images": [
      "/catalog/p157/1.jpg",
      "/catalog/p157/2.jpg",
      "/catalog/p157/3.jpg",
      "/catalog/p157/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BL-5"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p158",
    "name": "BFUV5RLi-ion Battery",
    "category": "Baofeng Battery",
    "categoryZh": "宝锋电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Li-ion BatteryMODEL: BL-5 13.32 · WhDC7:4V1800m · Ahcharge Limit Voltage 8.4VCAUTIONS IN USEDo not disassemble · Do not dispose ofin fire · Do not change of charg…",
    "images": [
      "/catalog/p158/1.jpg",
      "/catalog/p158/2.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "BL-5"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p159",
    "name": "PB-43N",
    "category": "KENWOOD Battery",
    "categoryZh": "建伍电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Number:PB-43NRechargeable:Use:Walkie talkie · Type:Standard Battery, Battery Pack, Li-Ion, Rechargeable Batteries · Place of Origin:China · Color:black · Products…",
    "images": [
      "/catalog/p159/1.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "NNTN4970"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p160",
    "name": "KNB-29N Ni battery",
    "category": "KENWOOD Battery",
    "categoryZh": "建伍电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Suitable for Kenwood Walkie Talkie KNB-29N Ni battery 7.2VCompatible with TK-2206/TK-3206/TK-2306/TK-3306/TK-2212/TK-3212/TK-3201/TK-2307/TK-3307/TK-2…",
    "images": [
      "/catalog/p160/1.jpg",
      "/catalog/p160/2.jpg",
      "/catalog/p160/3.jpg",
      "/catalog/p160/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "KNB-29N"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  },
  {
    "id": "p161",
    "name": "KNB-65L LI-Battery 7.4v",
    "category": "KENWOOD Battery",
    "categoryZh": "建伍电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Suitable for Kenwood Walkie Talkie KNB-65L LI-Battery 7.4v · Compatible with TH-K20/TH-K40/TK-2000/TK-3000/TK-3501",
    "images": [
      "/catalog/p161/1.jpg",
      "/catalog/p161/2.jpg",
      "/catalog/p161/3.jpg",
      "/catalog/p161/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "KNB-65L"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "1000 pcs per Week"
      }
    ]
  },
  {
    "id": "p162",
    "name": "TK-U100/TK-3000/TK-U100D battery",
    "category": "KENWOOD Battery",
    "categoryZh": "建伍电池",
    "summary": "Replacement battery solution designed for compatible professional two-way radio models.",
    "summaryZh": "适配专业对讲机型号的替换电池方案，容量、接口与兼容型号请以具体产品为准。",
    "details": "Suitable for Kenwood walkie-talkie KNB-63L lithium battery · Compatible with TK-U100/TK-3000/TK-U100D",
    "images": [
      "/catalog/p162/1.jpg",
      "/catalog/p162/2.jpg",
      "/catalog/p162/3.jpg",
      "/catalog/p162/4.jpg"
    ],
    "specs": [
      {
        "label": "Product Code：",
        "value": "TK-U100"
      },
      {
        "label": "OEM：",
        "value": "Available"
      },
      {
        "label": "Sample：",
        "value": "Available"
      },
      {
        "label": "Payment：",
        "value": "T/T,Other"
      },
      {
        "label": "Place of Origin：",
        "value": "China"
      },
      {
        "label": "Supply Ability：",
        "value": "10000 pcs per Month"
      }
    ]
  }
];
