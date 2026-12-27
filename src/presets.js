/**
 * SlipPrintBench 三套热敏小票与装箱单排样预设 + 标准/异常打印路由 CSV 样本。
 */
export const ALLOWED_STATIONS = ['kitchen', 'bar', 'cold-prep', 'packing', 'front-desk', 'dispatch'];

export const PRESETS = [
  {
    id: 'takeout-80mm',
    labelEn: 'Takeout Kitchen 80mm',
    labelZh: '外卖后厨 80mm',
    storeName: 'Harbor Noodle Counter',
    orderRef: '#HD-4812',
    paperMm: 80,
    monthlyOrders: 1400,
    rollMeters: 80,
    rollCostUsd: 2.10,
    hidePrices: false,
    note: 'Pickup counter #2 · No utensils',
    items: [
      { sku: 'DMP-01', title: 'Crispy Pork Dumplings', qty: 2, price: 11.50, station: 'kitchen', copies: 1 },
      { sku: 'NDL-04', title: 'Spicy Sesame Noodles', qty: 1, price: 14.00, station: 'kitchen', copies: 1 },
      { sku: 'SLD-02', title: 'Cucumber Herb Salad', qty: 1, price: 8.50, station: 'cold-prep', copies: 1 },
      { sku: 'TEA-07', title: 'Roasted Oolong Tea', qty: 1, price: 4.50, station: 'bar', copies: 1 },
    ],
  },
  {
    id: 'coffee-58mm',
    labelEn: 'Coffee Bar 58mm',
    labelZh: '咖啡吧台 58mm',
    storeName: 'Cedar Roast Bar',
    orderRef: '#CR-1094',
    paperMm: 58,
    monthlyOrders: 2400,
    rollMeters: 50,
    rollCostUsd: 1.35,
    hidePrices: false,
    note: 'Name: Maya · Light ice',
    items: [
      { sku: 'ESP-12', title: 'Oat Flat White', qty: 2, price: 5.25, station: 'bar', copies: 1 },
      { sku: 'BKR-03', title: 'Cardamom Bun', qty: 1, price: 4.75, station: 'front-desk', copies: 1 },
      { sku: 'CLD-16', title: 'Cold Brew 16oz', qty: 1, price: 5.50, station: 'bar', copies: 1 },
      { sku: 'BKR-08', title: 'Almond Croissant', qty: 1, price: 5.00, station: 'front-desk', copies: 1 },
    ],
  },
  {
    id: 'packing-4x6',
    labelEn: 'Packing Slip 4×6"',
    labelZh: '发货装箱单 4×6"',
    storeName: 'Northwind Home Goods',
    orderRef: '#NW-90431',
    paperMm: 102,
    monthlyOrders: 900,
    rollMeters: 150,
    rollCostUsd: 4.50,
    hidePrices: true,
    note: 'Gift order — prices hidden on slip',
    items: [
      { sku: 'CRM-DRP', title: 'Ceramic Pour-Over Dripper', qty: 1, price: 38.00, station: 'packing', copies: 1 },
      { sku: 'FLT-100', title: 'Unbleached Paper Filters 100ct', qty: 2, price: 9.50, station: 'packing', copies: 1 },
      { sku: 'SCP-WAL', title: 'Walnut Measuring Scoop', qty: 1, price: 18.00, station: 'packing', copies: 1 },
      { sku: 'WRP-LIN', title: 'Linen Gift Wrap Sleeve', qty: 1, price: 12.00, station: 'dispatch', copies: 1 },
    ],
  },
];

export const CLEAN_CSV_SAMPLE = [
  'sku,title,category,station,paper_mm,copies,hide_price,notes',
  'DMP-01,Crispy Pork Dumplings,hot,kitchen,80,1,no,Chili oil side',
  'NDL-04,Spicy Sesame Noodles,hot,kitchen,80,1,no,Extra scallions',
  'SLD-02,Cucumber Herb Salad,cold,cold-prep,80,1,no,Chilled box',
  'TEA-07,Roasted Oolong Tea,drink,bar,58,1,no,Less sugar',
  'ESP-12,Oat Flat White,drink,bar,58,1,no,Warm cup',
  'BKR-03,Cardamom Bun,bakery,front-desk,58,1,no,Paper bag',
  'CRM-DRP,Ceramic Pour-Over Dripper,gift,packing,102,1,yes,Double wrap',
  'WRP-LIN,Linen Gift Wrap Sleeve,gift,dispatch,102,1,yes,No price slip',
].join('\n');

export const ISSUE_CSV_SAMPLE = [
  'sku,title,category,station,paper_mm,copies,hide_price,notes',
  'LONG-1,Extra Large Double-Shot Artisanal Seasonal Caramelized Oat Latte With Extra Foam And Vanilla Drizzle,drink,bar,58,1,no,Wrap overflow',
  'BAD-ST,Spicy Chicken Wrap,hot,rooftop-oven,80,1,no,Unknown station',
  'BAD-MM,Iced Matcha Tonic,drink,bar,72,1,no,Invalid roll width',
  'COPY-9,Party Catering Tray,hot,kitchen,80,9,no,Too many copies',
  'DUP-01,House Espresso Shot,drink,bar,58,1,no,First row',
  'dup-01,House Espresso Duplicate,drink,bar,58,1,no,Duplicate sku',
  'FORM-7,=CMD|\' /C calc\'!A0,gift,packing,102,1,yes,Formula risk',
  'MISS-8,,cold,cold-prep,80,1,no,Blank title',
].join('\n');
