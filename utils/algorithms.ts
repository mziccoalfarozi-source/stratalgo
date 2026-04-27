import { DataPackage } from "../data/packages";

export interface AlgorithmResult {
  selectedPackages: DataPackage[];
  totalQuota: number;
  totalCost: number;
  executionTime: number;
}

// 1. ALGORITMA GREEDY
export function solveGreedy(budget: number, packages: DataPackage[]): AlgorithmResult {
  const start = performance.now();
  
  // PENTING: Dibagi 100 agar sinkron dengan dataset packages.ts
  const scaledBudget = Math.floor(budget / 100); 
  
  // Sort berdasarkan density (quota / weight) terbesar
  const sortedPackages = [...packages].sort((a, b) => {
    return (b.quota / b.weight) - (a.quota / a.weight);
  });

  let currentWeight = 0;
  let totalQuota = 0;
  const selectedPackages: DataPackage[] = [];

  for (const pkg of sortedPackages) {
    if (currentWeight + pkg.weight <= scaledBudget) {
      selectedPackages.push(pkg);
      currentWeight += pkg.weight;
      totalQuota += pkg.quota;
    }
  }

  const end = performance.now();
  
  return {
    selectedPackages,
    totalQuota,
    totalCost: currentWeight * 100, // Dikali 100 lagi untuk kembali ke harga Rupiah asli
    executionTime: end - start,
  };
}

// 2. ALGORITMA DYNAMIC PROGRAMMING (0/1 Knapsack)
export function solveDP(budget: number, packages: DataPackage[]): AlgorithmResult {
  const start = performance.now();
  
  // PENTING: Dibagi 100 agar sinkron dengan dataset packages.ts
  const W = Math.floor(budget / 100);
  const n = packages.length;

  // Buat tabel DP 2D
  const dp: number[][] = Array(n + 1).fill(0).map(() => Array(W + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    for (let w = 1; w <= W; w++) {
      if (packages[i - 1].weight <= w) {
        dp[i][w] = Math.max(
          packages[i - 1].quota + dp[i - 1][w - packages[i - 1].weight],
          dp[i - 1][w]
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  // Traceback untuk mencari paket apa saja yang dipilih
  let res = dp[n][W];
  let w = W;
  const selectedPackages: DataPackage[] = [];
  let totalCost = 0;

  for (let i = n; i > 0 && res > 0; i--) {
    if (res === dp[i - 1][w]) {
      continue;
    } else {
      selectedPackages.push(packages[i - 1]);
      res -= packages[i - 1].quota;
      w -= packages[i - 1].weight;
      totalCost += packages[i - 1].price;
    }
  }

  const end = performance.now();

  return {
    selectedPackages,
    // Perbaikan floating point di totalQuota agar tidak panjang desimalnya
    totalQuota: Number(dp[n][W].toFixed(1)), 
    totalCost,
    executionTime: end - start,
  };
}