// 定义 SKU（库存单位）类型
export interface SKU {
  id: string;
  combination: string[]; // 例如: ["Red", "256GB"]
  price: number;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  variants: {
    name: string; // 如 "Color", "Capacity"
    options: string[];
  }[];
  skus: SKU[];
}

// 模拟产品数据
export const mockProduct: Product = {
  id: "p1",
  name: "Mystic Wave Energy Core",
  description:
    "A high-performance energy core harvested from the waves of Elaria. Supports multiple output modes and capacities.",
  variants: [
    { name: "Color", options: ["Ocean Blue", "Void Black"] },
    { name: "Capacity", options: ["128GB", "512GB"] }
  ],
  skus: [
    { id: "s1", combination: ["Ocean Blue", "128GB"], price: 499, stock: 5 },
    { id: "s2", combination: ["Ocean Blue", "512GB"], price: 799, stock: 2 },
    { id: "s3", combination: ["Void Black", "128GB"], price: 549, stock: 0 }, // Out of stock
    { id: "s4", combination: ["Void Black", "512GB"], price: 849, stock: 10 }
  ]
};
