import { useEffect, useState } from "react";

function Home({ cart, setCart, search  }) {
const [products, setProducts] = useState([]);
  
  const handleAddToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const isInCart = (item) => cart.some((p) => p.id === item.id);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const filteredProducts = products.filter((item) =>
  item.title.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{background: "lavender"}}>PRODUCTS</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {filteredProducts.map((item) => (
<div 
            key={item.id} 
            style={{ 
              width: "280px", 
              borderRadius: "12px", 
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)", 
              overflow: "hidden", 
              transition: "transform 0.2s, box-shadow 0.2s",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
            }}
          >
            <img 
              src={item.image} 
              alt={item.title}
              style={{ 
                width: "80%", 
                height: "220px", 
                //objectFit: "cover" 
              }} 
            />
            <div style={{ padding: "16px" }}>
              <h4 style={{ 
                fontSize: "14px", 
                margin: "0 0 8px 0", 
                lineHeight: "1.3",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden"
              }}>{item.title}</h4>
              
              <div style={{ display: "flex", alignItems: "center", marginBottom: "12px" }}>
                <div style={{ color: "#ffa500", fontSize: "12px" }}>
                  {'★'.repeat(Math.floor(item.rating?.rate || 0))}{'☆'.repeat(5 - Math.floor(item.rating?.rate || 0))}
                </div>
                <span style={{ fontSize: "12px", color: "#666", marginLeft: "8px" }}>
                  ({item.rating?.count || 0})
                </span>
              </div>
              
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                <span style={{ fontSize: "20px", fontWeight: "bold", color: "#333" }}>
                  ₹ {Math.round(item.price)}
                </span>
                <span style={{ fontSize: "14px", textDecoration: "line-through", color: "#999" }}>
                  ₹ {Math.round(item.price * 1.2)}
                </span>
              </div>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart(item);
                }}
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: isInCart(item) ? "#28a745" : "#bb5bef",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "14px",
                  fontWeight: "500",
                  cursor: "pointer",
                  transition: "background-color 0.2s"
                }}
                onMouseOver={(e) => {
                  if (!isInCart(item)) {
                    e.target.style.backgroundColor = "#ae79ee";
                  }
                }}
                onMouseOut={(e) => {
                  if (!isInCart(item)) {
                    e.target.style.backgroundColor = "#b772d2";
                  }
                }}
              >
                {isInCart(item) ? "✓ Added" : "Add to Cart"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;