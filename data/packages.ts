// data/packages.ts
export interface DataPackage {
  id: string;
  provider: string;
  name: string;
  quota: number;
  price: number;
  weight: number; 
}

export const packageData: DataPackage[] = [
  // ================= TELKOMSEL =================
  { id: "T1", provider: "Telkomsel", name: "Super Seru Combo 6GB", quota: 6, price: 35000, weight: 350 },
  { id: "T2", provider: "Telkomsel", name: "Super Seru Internet 9GB", quota: 9, price: 40000, weight: 400 },
  { id: "T3", provider: "Telkomsel", name: "Super Seru 10GB", quota: 10, price: 42000, weight: 420 },
  { id: "T4", provider: "Telkomsel", name: "Super Seru Internet 5GB (7 Hari)", quota: 5, price: 15000, weight: 150 },
  { id: "T5", provider: "Telkomsel", name: "Super Seru Internet 9GB (7 Hari)", quota: 9, price: 20000, weight: 200 },
  { id: "T6", provider: "Telkomsel", name: "Super Seru Promo 5GB", quota: 5, price: 20000, weight: 200 },
  { id: "T7", provider: "Telkomsel", name: "Super Seru Promo 6GB", quota: 6, price: 25000, weight: 250 },
  { id: "T8", provider: "Telkomsel", name: "Super Seru Promo 7GB", quota: 7, price: 35000, weight: 350 },
  { id: "T9", provider: "Telkomsel", name: "Super Seru Promo 10GB", quota: 10, price: 42000, weight: 420 },
  { id: "T10", provider: "Telkomsel", name: "Super Seru Promo 16GB", quota: 16, price: 50000, weight: 500 },
  { id: "T11", provider: "Telkomsel", name: "Super Seru Promo 18GB", quota: 18, price: 55000, weight: 550 },
  { id: "T12", provider: "Telkomsel", name: "Super Seru Promo 60GB", quota: 60, price: 100000, weight: 1000 },
  { id: "T13", provider: "Telkomsel", name: "Super Seru Internet 12GB (7 Hari)", quota: 12, price: 25000, weight: 250 },
  { id: "T14", provider: "Telkomsel", name: "Super Seru Internet 15GB (7 Hari)", quota: 15, price: 30000, weight: 300 },
  { id: "T15", provider: "Telkomsel", name: "Super Seru Internet 6.5GB", quota: 6.5, price: 32000, weight: 320 },
  { id: "T16", provider: "Telkomsel", name: "Super Seru Internet 7.5GB", quota: 7.5, price: 35000, weight: 350 },
  { id: "T17", provider: "Telkomsel", name: "Super Seru Internet 13GB", quota: 13, price: 50000, weight: 500 },
  { id: "T18", provider: "Telkomsel", name: "Super Seru Internet 28GB", quota: 28, price: 75000, weight: 750 },
  { id: "T19", provider: "Telkomsel", name: "Super Seru Internet 40GB", quota: 40, price: 95000, weight: 950 },
  { id: "T20", provider: "Telkomsel", name: "Super Seru Internet 110GB", quota: 110, price: 230000, weight: 2300 },
  { id: "T21", provider: "Telkomsel", name: "Super Seru Internet 120GB", quota: 120, price: 250000, weight: 2500 },
  { id: "T22", provider: "Telkomsel", name: "Super Seru Internet 130GB", quota: 130, price: 270000, weight: 2700 },
  { id: "T23", provider: "Telkomsel", name: "Super Seru Internet 140GB", quota: 140, price: 290000, weight: 2900 },
  { id: "T24", provider: "Telkomsel", name: "Super Seru Internet 155GB", quota: 155, price: 320000, weight: 3200 },
  { id: "T25", provider: "Telkomsel", name: "Super Seru Internet 170GB", quota: 170, price: 350000, weight: 3500 },
  { id: "T26", provider: "Telkomsel", name: "Super Seru Internet 185GB", quota: 185, price: 380000, weight: 3800 },
  { id: "T27", provider: "Telkomsel", name: "Super Seru Internet 210GB", quota: 210, price: 430000, weight: 4300 },
  { id: "T28", provider: "Telkomsel", name: "Super Seru Internet 230GB", quota: 230, price: 450000, weight: 4500 },
  { id: "T29", provider: "Telkomsel", name: "Super Seru Combo 5.5GB", quota: 5.5, price: 32000, weight: 320 },
  { id: "T30", provider: "Telkomsel", name: "Super Seru Combo 8GB", quota: 8, price: 40000, weight: 400 },
  { id: "T31", provider: "Telkomsel", name: "Super Seru Combo 12GB", quota: 12, price: 50000, weight: 500 },
  { id: "T32", provider: "Telkomsel", name: "Super Seru Combo 27GB", quota: 27, price: 75000, weight: 750 },
  { id: "T33", provider: "Telkomsel", name: "Super Seru Combo 35GB", quota: 35, price: 95000, weight: 950 },
  { id: "T34", provider: "Telkomsel", name: "Super Seru Combo 89GB", quota: 89, price: 230000, weight: 2300 },
  { id: "T35", provider: "Telkomsel", name: "Super Seru Combo 100GB", quota: 100, price: 250000, weight: 2500 },
  { id: "T36", provider: "Telkomsel", name: "Super Seru Combo 108GB", quota: 108, price: 270000, weight: 2700 },
  { id: "T37", provider: "Telkomsel", name: "Super Seru Combo 119GB", quota: 119, price: 290000, weight: 2900 },
  { id: "T38", provider: "Telkomsel", name: "Super Seru Combo 132GB", quota: 132, price: 320000, weight: 3200 },
  { id: "T39", provider: "Telkomsel", name: "Super Seru Combo 145GB", quota: 145, price: 350000, weight: 3500 },
  { id: "T40", provider: "Telkomsel", name: "Super Seru Combo 160GB", quota: 160, price: 380000, weight: 3800 },
  { id: "T41", provider: "Telkomsel", name: "Super Seru Combo 180GB", quota: 180, price: 430000, weight: 4300 },
  { id: "T42", provider: "Telkomsel", name: "Super Seru Combo 190GB", quota: 190, price: 450000, weight: 4500 },
  { id: "T43", provider: "Telkomsel", name: "YouTube Premium 2GB", quota: 2, price: 65000, weight: 650 },
  { id: "T44", provider: "Telkomsel", name: "Nonton Drama 12GB", quota: 12, price: 70000, weight: 700 },
  { id: "T45", provider: "Telkomsel", name: "Nonton Fun 4GB", quota: 4, price: 35000, weight: 350 },
  { id: "T46", provider: "Telkomsel", name: "Paket Darurat 2GB", quota: 2, price: 15000, weight: 150 },
  { id: "T47", provider: "Telkomsel", name: "Paket Internet 3.5GB", quota: 3.5, price: 35000, weight: 350 },
  { id: "T48", provider: "Telkomsel", name: "Paket Internet 8GB", quota: 8, price: 70000, weight: 700 },
  { id: "T49", provider: "Telkomsel", name: "Paket Internet 13GB", quota: 13, price: 100000, weight: 1000 },

  // ================= XL =================
  { id: "X1", provider: "XL", name: "Xtra Combo Mini 1.5GB", quota: 1.5, price: 10300, weight: 103 },
  { id: "X2", provider: "XL", name: "Xtra Combo Mini 2.5GB", quota: 2.5, price: 15300, weight: 153 },
  { id: "X3", provider: "XL", name: "Xtra Combo Mini 4GB", quota: 4, price: 19300, weight: 193 },
  { id: "X4", provider: "XL", name: "Xtra Combo Mini 6GB", quota: 6, price: 25300, weight: 253 },
  { id: "X5", provider: "XL", name: "Xtra Combo Mini 10GB", quota: 10, price: 30000, weight: 300 },
  { id: "X6", provider: "XL", name: "Xtra Combo Mini 15GB", quota: 10, price: 40000, weight: 400 }, // Quota utama 10GB berdasarkan doc
  { id: "X7", provider: "XL", name: "Xtra Combo Flex S+ 7GB", quota: 7, price: 37000, weight: 370 },
  { id: "X8", provider: "XL", name: "Xtra Combo Flex M 10GB", quota: 10, price: 53000, weight: 530 },
  { id: "X9", provider: "XL", name: "Xtra Combo Flex M+ 14GB", quota: 14, price: 64000, weight: 640 },
  { id: "X10", provider: "XL", name: "Xtra Combo Flex L 18GB", quota: 18, price: 74000, weight: 740 },
  { id: "X11", provider: "XL", name: "Xtra Combo Plus L+ 26GB", quota: 26, price: 85000, weight: 850 },
  { id: "X12", provider: "XL", name: "Xtra Combo Flex XL 32GB", quota: 32, price: 110000, weight: 1100 },
  { id: "X13", provider: "XL", name: "Xtra Combo Flex XXL 65GB", quota: 65, price: 150000, weight: 1500 },
  { id: "X14", provider: "XL", name: "Xtra Combo Flex XXXL 120GB", quota: 120, price: 180000, weight: 1800 },
  { id: "X15", provider: "XL", name: "Xtra Combo Flex 4XL 150GB", quota: 150, price: 200000, weight: 2000 },
  { id: "X16", provider: "XL", name: "Xtra Combo Flex 5XL 90GB", quota: 90, price: 245000, weight: 2450 },
];