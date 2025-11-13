import React, { useState, useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";

function Products() {
  const { addToCart } = useContext(CartContext);

  // 🔹 สร้างสินค้าเริ่มต้น (mock data)
  const [products, setProducts] = useState([]);

  // 🔹 จำลองการโหลดสินค้า (จาก API)
  useEffect(() => {
    const sampleProducts = [
    { id: 1, name: "Glock 17", price: 15.13, color: "#7CFC00" },
    { id: 2, name: "Beretta 92FS", price: 9.36, color: "#9370DB" },
    { id: 3, name: "Desert Eagle", price: 41.83, color: "#FF69B4" },
    { id: 4, name: "SIG Sauer P320", price: 15.13, color: "#7CFC00" },
    { id: 5, name: "Colt 1911", price: 9.36, color: "#9370DB" },
    { id: 6, name: "Smith & Wesson M&P", price: 41.83, color: "#FF69B4" },
    { id: 7, name: "AK-47", price: 18.25, color: "#00CED1" },
    { id: 8, name: "AKM", price: 22.40, color: "#FFD700" },
    { id: 9, name: "AK-74", price: 17.90, color: "#708090" },
    { id: 10, name: "AR-15", price: 35.50, color: "#FF8C00" },
    { id: 11, name: "M16A4", price: 27.99, color: "#4682B4" },
    { id: 12, name: "M4 Carbine", price: 52.10, color: "#1E90FF" },
    { id: 13, name: "HK416", price: 48.75, color: "#A0522D" },
    { id: 14, name: "FN SCAR-L", price: 23.45, color: "#B8860B" },
    { id: 15, name: "FN SCAR-H", price: 29.60, color: "#D3D3D3" },
    { id: 16, name: "FN FAL", price: 16.20, color: "#2E8B57" },
    { id: 17, name: "Steyr AUG", price: 30.33, color: "#696969" },
    { id: 18, name: "Tavor TAR-21", price: 21.99, color: "#CD853F" },
    { id: 19, name: "Galil", price: 42.00, color: "#228B22" },
    { id: 20, name: "Uzi", price: 13.50, color: "#FF6347" },
    { id: 21, name: "MP5", price: 19.99, color: "#DC143C" },
    { id: 22, name: "P90", price: 25.50, color: "#8B4513" },
    { id: 23, name: "CZ 75", price: 31.20, color: "#DAA520" },
    { id: 24, name: "Browning Hi-Power", price: 28.70, color: "#8A2BE2" },
    { id: 25, name: "Ruger SR9", price: 40.15, color: "#483D8B" },
    { id: 26, name: "Ruger 10/22", price: 34.90, color: "#6B8E23" },
    { id: 27, name: "Remington 700", price: 18.60, color: "#BC8F8F" },
    { id: 28, name: "Winchester Model 1894", price: 22.99, color: "#CD5C5C" },
    { id: 29, name: "Mossberg 500", price: 37.50, color: "#A9A9A9" },
    { id: 30, name: "Remington 870", price: 26.40, color: "#32CD32" },
    { id: 31, name: "Barrett M82", price: 39.25, color: "#00BFFF" },
    { id: 32, name: "Accuracy International AW", price: 33.10, color: "#F0E68C" },
    { id: 33, name: "Dragunov SVD", price: 41.90, color: "#FF69B4" },
    { id: 34, name: "PKM", price: 17.00, color: "#FFA500" },
    { id: 35, name: "M249 SAW", price: 24.80, color: "#7B68EE" },
    { id: 36, name: "Bren", price: 14.99, color: "#20B2AA" },
    { id: 37, name: "Thompson M1928", price: 19.49, color: "#BA55D3" },
    { id: 38, name: "FN P90", price: 32.60, color: "#A0522D" },
    { id: 39, name: "Heckler & Koch G36", price: 43.75, color: "#708090" },
    { id: 40, name: "Heckler & Koch USP", price: 20.20, color: "#FF4500" },
    { id: 41, name: "SIG MCX", price: 36.60, color: "#87CEFA" },
    { id: 42, name: "Kel-Tec SUB-2000", price: 28.30, color: "#BDB76B" },
    { id: 43, name: "Marlin 1895", price: 49.50, color: "#EEE8AA" },
    { id: 44, name: "Browning BAR", price: 25.99, color: "#8FBC8F" },
    { id: 45, name: "Winchester Model 70", price: 27.15, color: "#E9967A" },
    { id: 46, name: "M14", price: 55.00, color: "#FF0000" },
    { id: 47, name: "M1 Garand", price: 47.30, color: "#A52A2A" },
    { id: 48, name: "Karabiner 98k", price: 19.75, color: "#2F4F4F" },
    { id: 49, name: "Mosquito (air rifle)", price: 38.40, color: "#87CEEB" },
    { id: 50, name: "Airsoft AEG (example)", price: 12.90, color: "#1E90FF" },
    ];
    setProducts(sampleProducts);
  }, []);
  
  // ✅ เมื่อกด Add to cart
  const handleAddToCart = (product) => {
    addToCart(product); // เพิ่มเข้าตะกร้า
    setProducts(products.filter((p) => p.id !== product.id)); // ลบออกจากหน้า products
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Products Page</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          maxWidth: "900px",
          margin: "20px auto",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: "150px",
                height: "150px",
                backgroundColor: product.color,
                margin: "0 auto 10px",
              }}
            ></div>

            <p>{product.name}</p>
            <p style={{ fontWeight: "bold" }}>${product.price.toFixed(2)}</p>
            <button
              onClick={() => handleAddToCart(product)}
              style={{
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>

      {/* ถ้าสินค้าหมด */}
      {products.length === 0 && <p style={{ marginTop: "30px" }}>🛒 All items are in your cart!</p>}
    </div>
  );
}

export default Products;
