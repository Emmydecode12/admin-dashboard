// Stat cards
export const propertyStats = [
  { key: "total", label: "Total Properties", value: "1,240", change: "8%" },
  { key: "listed", label: "Listed", value: "832", change: "12%" },
  { key: "pending", label: "Pending Review", value: "124", change: "4%" },
  { key: "inactive", label: "Inactive", value: "284", change: "2%" },
];

// Property Trends chart, one entry per tab
export const trendRanges = {
  "12 Months": {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    total: [610, 650, 700, 745, 800, 850, 910, 980, 1040, 1100, 1170, 1240],
    active: [380, 410, 450, 490, 540, 590, 650, 700, 750, 790, 815, 832],
  },
  "6 Months": {
    labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    total: [910, 980, 1040, 1100, 1170, 1240],
    active: [650, 700, 750, 790, 815, 832],
  },
  "30 Days": {
    labels: ["Nov 10", "Nov 17", "Nov 24", "Dec 1", "Dec 9"],
    total: [1190, 1205, 1218, 1230, 1240],
    active: [800, 810, 818, 825, 832],
  },
};

// Property by Type donut (values are percentages)
export const propertyTypes = [
  { label: "Apartment", value: 42, color: "#5B4FE0" },
  { label: "Detached House", value: 34, color: "#60A5FA" },
  { label: "Terrace", value: 16, color: "#B8A9F7" },
  { label: "Studio", value: 8, color: "#7DD3FC" },
];

// All Properties table (12 sample rows)
export const properties = [
  { id: 1, title: "Modern 3 Bedroom Flat", area: "Marian Road", type: "Apartment", location: "Marian Road", price: 85000000, status: "Active", listedOn: "2026-12-08" },
  { id: 2, title: "Luxury Duplex", area: "Atimbo", type: "Duplex", location: "Atimbo", price: 150000000, status: "Active", listedOn: "2026-12-06" },
  { id: 3, title: "2 Bedroom Flat", area: "Ekorinim", type: "Flat", location: "Calabar", price: 45000000, status: "Pending", listedOn: "2026-12-04" },
  { id: 4, title: "4 Bedroom Terrace", area: "8 Miles", type: "Terrace", location: "8 Miles", price: 120000000, status: "Active", listedOn: "2026-12-02" },
  { id: 5, title: "Studio Apartment", area: "Marian Road", type: "Studio", location: "Marian Road", price: 35000000, status: "Inactive", listedOn: "2026-11-30" },
  { id: 6, title: "3 Bedroom Duplex", area: "Diamond Hill", type: "Duplex", location: "Calabar", price: 95000000, status: "Pending", listedOn: "2026-11-27" },
  { id: 7, title: "Mini Flat", area: "Atimbo", type: "Flat", location: "Atimbo", price: 18000000, status: "Active", listedOn: "2026-11-24" },
  { id: 8, title: "Executive Duplex", area: "Ikot Ansa", type: "Duplex", location: "Calabar", price: 210000000, status: "Active", listedOn: "2026-11-20" },
  { id: 9, title: "Self-contain Studio", area: "8 Miles", type: "Studio", location: "8 Miles", price: 12000000, status: "Inactive", listedOn: "2026-11-16" },
  { id: 10, title: "2 Bedroom Apartment", area: "Etta Agbor", type: "Apartment", location: "Calabar", price: 55000000, status: "Active", listedOn: "2026-11-12" },
  { id: 11, title: "3 Bedroom Terrace", area: "Marian Road", type: "Terrace", location: "Marian Road", price: 78000000, status: "Pending", listedOn: "2026-11-09" },
  { id: 12, title: "Newly Built Flat", area: "Atimbo", type: "Flat", location: "Atimbo", price: 40000000, status: "Active", listedOn: "2026-11-05" },
];

// Property Status card
export const statusSummary = [
  { label: "Active", value: 832, color: "#22C55E" },
  { label: "Pending Review", value: 124, color: "#F59E0B" },
  { label: "Inactive", value: 284, color: "#9CA3AF" },
];

// Recent Property Activity
export const recentActivity = [
  { id: 1, text: "New property listed: Luxury Duplex", time: "2m ago", type: "listed" },
  { id: 2, text: "Property updated: Modern 3 Bedroom Flat", time: "12m ago", type: "updated" },
  { id: 3, text: "Property marked as sold: 2 Bedroom Flat", time: "1h ago", type: "sold" },
  { id: 4, text: "Property reported: 4 Bedroom Terrace", time: "2h ago", type: "reported" },
  { id: 5, text: "Property approved: Studio Apartment", time: "3h ago", type: "approved" },
];

// Top Locations
export const topLocations = [
  { name: "Calabar", percent: 38 },
  { name: "Atimbo", percent: 28 },
  { name: "Marian Road", percent: 20 },
  { name: "8 Miles", percent: 14 },
];