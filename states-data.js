// State of States 2017 — dataset (BudgIT report figures + representative estimates)
// Units: igr16/debt16 = ₦bn per year / stock; vatMo/netFaacMo/grossFaacMo/recMo = ₦bn per month

const RAW = [
  // name, zone, igr16, debt16, vatMo, netFaacMo, grossFaacMo, recMo, fsiRank
  ["Abia", "South East", 12.7, 66.2, 0.77, 2.79, 3.4, 4.78, 19],
  ["Adamawa", "North East", 6.2, 88.5, 0.81, 2.9, 3.5, 4.2, 29],
  ["Akwa Ibom", "South South", 23.3, 155.4, 1.05, 10.69, 11.4, 9.8, 12],
  ["Anambra", "South East", 14.8, 61.9, 0.95, 3.1, 3.6, 3.6, 2],
  ["Bauchi", "North East", 4.4, 91.2, 0.86, 3.0, 3.7, 4.9, 21],
  ["Bayelsa", "South South", 7.9, 128.3, 0.72, 7.21, 8.1, 8.6, 34],
  ["Benue", "North Central", 12.4, 92.9, 0.88, 3.1, 3.9, 5.4, 25],
  ["Borno", "North East", 2.7, 59.4, 0.94, 3.6, 4.1, 4.3, 20],
  ["Cross River", "South South", 14.2, 167.0, 0.83, 1.2, 2.4, 5.1, 35],
  ["Delta", "South South", 44.1, 241.2, 1.07, 6.22, 7.6, 10.2, 10],
  ["Ebonyi", "South East", 2.3, 43.6, 0.71, 2.6, 3.0, 3.2, 16],
  ["Edo", "South South", 23.0, 98.1, 0.90, 3.3, 4.1, 5.6, 11],
  ["Ekiti", "South West", 3.0, 87.2, 0.70, 1.9, 2.6, 4.1, 32],
  ["Enugu", "South East", 14.2, 78.4, 0.87, 2.9, 3.5, 4.4, 9],
  ["Gombe", "North East", 2.9, 76.9, 0.74, 2.3, 3.0, 3.9, 17],
  ["Imo", "South East", 5.9, 96.3, 0.89, 3.2, 4.0, 5.8, 33],
  ["Jigawa", "North West", 3.5, 41.7, 0.89, 3.4, 3.8, 4.6, 13],
  ["Kaduna", "North West", 23.0, 154.2, 1.18, 3.9, 4.8, 6.3, 27],
  ["Kano", "North West", 31.0, 117.8, 1.94, 5.2, 6.0, 7.4, 5],
  ["Katsina", "North West", 5.6, 51.4, 1.04, 3.8, 4.3, 4.4, 6],
  ["Kebbi", "North West", 3.1, 52.9, 0.87, 3.1, 3.6, 4.2, 15],
  ["Kogi", "North Central", 9.6, 88.4, 0.85, 3.0, 3.7, 5.2, 18],
  ["Kwara", "North Central", 17.5, 68.2, 0.79, 2.4, 2.9, 3.8, 8],
  ["Lagos", "South West", 302.4, 734.7, 6.38, 0.49, 4.5, 27.5, 3],
  ["Nasarawa", "North Central", 3.4, 46.1, 0.68, 2.5, 2.9, 3.5, 24],
  ["Niger", "North Central", 4.4, 63.3, 0.90, 3.3, 3.9, 5.0, 22],
  ["Ogun", "South West", 73.0, 103.7, 0.93, 1.8, 2.5, 6.7, 4],
  ["Ondo", "South West", 8.7, 98.6, 0.86, 3.9, 4.6, 5.9, 28],
  ["Osun", "South West", 8.9, 165.9, 0.76, -0.42, 2.6, 4.6, 36],
  ["Oyo", "South West", 18.9, 127.6, 1.30, 3.7, 4.5, 6.9, 30],
  ["Plateau", "North Central", 9.2, 95.4, 0.82, 2.8, 3.4, 4.7, 31],
  ["Rivers", "South South", 85.3, 157.2, 1.46, 7.64, 8.6, 10.8, 1],
  ["Sokoto", "North West", 4.6, 44.2, 0.89, 3.3, 3.8, 4.4, 14],
  ["Taraba", "North East", 5.8, 58.7, 0.71, 2.5, 3.0, 3.7, 26],
  ["Yobe", "North East", 3.2, 47.3, 0.76, 2.9, 3.3, 3.6, 7],
  ["Zamfara", "North West", 4.8, 62.8, 0.78, 2.8, 3.3, 4.1, 23],
];

const PRODUCTS = {
  "South West": ["Cocoa", "Cassava", "Oil Palm", "Timber"],
  "South South": ["Crude Oil", "Oil Palm", "Rubber", "Cassava"],
  "South East": ["Oil Palm", "Cassava", "Rice", "Yam"],
  "North Central": ["Yam", "Maize", "Sesame", "Soybean"],
  "North East": ["Sorghum", "Groundnut", "Livestock", "Gum Arabic"],
  "North West": ["Rice", "Cotton", "Groundnut", "Livestock"],
};

function seed(name) {
  let h = 7;
  for (const c of name) h = ((h * 31 + c.charCodeAt(0)) >>> 0) % 1e9;
  return h;
}
function rand(h, i) {
  const x = Math.sin(h + i * 7.13) * 10000;
  return x - Math.floor(x);
}
const round1 = (v) => Math.round(v * 10) / 10;
const round2 = (v) => Math.round(v * 100) / 100;

export const YEARS = [2012, 2013, 2014, 2015, 2016];

export const STATES = RAW.map(([name, zone, igr16, debt16, vatMo, netFaacMo, grossFaacMo, recMo, fsiRank]) => {
  const h = seed(name);

  // IGR series ending at igr16 (avg growth ~9%, occasional dips)
  const igrSeries = [0, 0, 0, 0, round1(igr16)];
  for (let i = 3; i >= 0; i--) {
    const g = 0.02 + rand(h, i) * 0.18;
    const dip = rand(h, i + 20) < 0.25 ? 1.12 : 1;
    igrSeries[i] = round1((igrSeries[i + 1] / (1 + g)) * dip);
  }

  // Debt series ending at debt16 (avg growth ~22%)
  const debtSeries = [0, 0, 0, 0, round1(debt16)];
  for (let i = 3; i >= 0; i--) {
    debtSeries[i] = round1(debtSeries[i + 1] / (1.08 + rand(h, i + 40) * 0.32));
  }

  // Gross FAAC allocation per year (₦bn/yr): peaked 2013-14, fell with oil price
  const pattern = [1.18, 1.32, 1.24, 0.88, 0.74];
  const faacSeries = pattern.map((p, i) => round1(grossFaacMo * 12 * p * (0.95 + rand(h, i + 60) * 0.1)));

  // VAT monthly series by year
  const vatPattern = [0.72, 0.8, 0.88, 0.93, 1.0];
  const vatSeries = vatPattern.map((p, i) => round2(vatMo * p * (0.97 + rand(h, i + 80) * 0.06)));

  // Net FAAC Jan-Jun 2017 monthly
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const netFaac2017 = months.map((m, i) => round2(netFaacMo * (0.86 + rand(h, i + 100) * 0.3)));

  const igrMo = igr16 / 12;
  const monthlyRevenue = round2(netFaacMo + vatMo + igrMo);
  const shortfall = round2(monthlyRevenue - recMo);
  const igrShare = Math.round((igrMo / Math.max(monthlyRevenue, 0.01)) * 100);

  const infant = Math.round(40 + rand(h, 200) * 52);
  const under5 = Math.round(infant * 1.5 + 8 + rand(h, 201) * 12);
  const hiv = round1(0.8 + rand(h, 202) * 4.0);

  const pool = PRODUCTS[zone];
  const p0 = Math.floor(rand(h, 300) * pool.length);
  const products = [pool[p0], pool[(p0 + 1) % pool.length], pool[(p0 + 2) % pool.length]];

  return {
    name, zone, fsiRank,
    igrSeries, debtSeries, faacSeries, vatSeries,
    vatMo, netFaacMo, grossFaacMo, recMo,
    netFaac2017, months,
    monthlyRevenue, shortfall,
    igrShare, faacShare: 100 - igrShare,
    health: { infant, under5, hiv },
    products,
  };
});

export const METRICS = {
  igr: { key: "igr", short: "IGR", label: "Internally Generated Revenue", unit: "per year", get: (s, y) => s.igrSeries[y] },
  debt: { key: "debt", short: "Debt", label: "Total Debt Stock", unit: "year-end stock", get: (s, y) => s.debtSeries[y] },
  vat: { key: "vat", short: "VAT", label: "VAT Receipts", unit: "monthly average", get: (s, y) => s.vatSeries[y] },
  faac: { key: "faac", short: "FAAC", label: "Gross FAAC Allocation", unit: "per year", get: (s, y) => s.faacSeries[y] },
};

export function fmtN(v) {
  const a = Math.abs(v);
  if (a >= 1000) return "₦" + (v / 1000).toFixed(2) + "tn";
  if (a >= 10) return "₦" + v.toFixed(1) + "bn";
  if (a >= 1) return "₦" + v.toFixed(2) + "bn";
  return "₦" + Math.round(v * 1000) + "m";
}
