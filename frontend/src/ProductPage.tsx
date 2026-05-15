import React, { useState, useMemo } from "react";
import { mockProduct } from "./data";

const ProductPage: React.FC = () => {
  // 状态管理
  const [selectedOptions, setSelectedOptions] = useState<string[]>(
    mockProduct.variants.map(v => v.options[0])
  );
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // 计算当前选中的 SKU
  const currentSku = useMemo(() => {
    return mockProduct.skus.find(sku =>
      sku.combination.every(opt => selectedOptions.includes(opt))
    );
  }, [selectedOptions]);

  const handleAddToCart = async () => {
    if (!currentSku || currentSku.stock === 0) return;
    setLoading(true);

    // 模拟 Add-to-cart API
    await new Promise(resolve => setTimeout(resolve, 800));

    setCartCount(prev => prev + quantity);
    setLoading(false);
    alert("Successfully added to cart! 🚀");
  };

  return (
    <div
      className="pdp-container"
      style={{ display: "flex", gap: "40px", padding: "20px" }}
    >
      {/* 1) UI Display: 图片与基本信息 */}
      <div className="image-section">
        <div
          style={{
            width: "300px",
            height: "300px",
            background: "#eee",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          Product Image
        </div>
      </div>

      <div className="details-section">
        <h1>
          {mockProduct.name} (Cart: {cartCount})
        </h1>
        <p>{mockProduct.description}</p>

        {/* 价格随 SKU 更新  */}
        <h2 style={{ color: "#2563eb" }}>${currentSku?.price || "---"}</h2>

        {/* 2) Interaction: 变体选择 */}
        {mockProduct.variants.map((v, idx) => (
          <div key={v.name} style={{ margin: "15px 0" }}>
            <label>
              <b>{v.name}: </b>
            </label>
            {v.options.map(opt => (
              <button
                key={opt}
                onClick={() => {
                  const newOpts = [...selectedOptions];
                  newOpts[idx] = opt;
                  const newSku = mockProduct.skus.find(sku =>
                    sku.combination.every(opt => newOpts.includes(opt))
                  );

                  setSelectedOptions(newOpts);
                  if (newSku && quantity > newSku.stock) {
                    setQuantity(newSku.stock || 1);
                  }
                }}
                style={{
                  margin: "0 5px",
                  padding: "5px 15px",
                  border:
                    selectedOptions[idx] === opt
                      ? "2px solid #2563eb"
                      : "1px solid #ccc",
                  cursor: "pointer"
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        ))}

        {/* 库存状态 */}
        <p>
          Status:{" "}
          {currentSku && currentSku.stock > 0 ? (
            <span style={{ color: "green" }}>
              In Stock ({currentSku.stock})
            </span>
          ) : (
            <span style={{ color: "red" }}>Out of Stock</span>
          )}
        </p>

        {/* 数量控制 */}
        <div style={{ margin: "20px 0" }}>
          <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>
            -
          </button>
          <span style={{ margin: "0 15px" }}>{quantity}</span>
          <button
            onClick={() =>
              setQuantity(q => Math.min(currentSku?.stock || 1, q + 1))
            }
          >
            +
          </button>
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          disabled={loading || !currentSku || currentSku.stock === 0}
          style={{
            padding: "10px 30px",
            background: loading || currentSku?.stock === 0 ? "#ccc" : "#2563eb",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          {loading
            ? "Adding..."
            : currentSku?.stock === 0
              ? "Out of Stock"
              : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductPage;
