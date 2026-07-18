function Cart({ cart, setCart }) {

  const handleRemove = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleIncrease = (id) => {
    setCart(cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const handleDecrease = (id) => {
    setCart(cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
        : item
    ));
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "32px", fontWeight: "bold", color: "#333" }}>🛒 Shopping Cart</h1>
        <a 
          href="/" 
          style={{ 
            color: "#007bff", 
            textDecoration: "none", 
            fontWeight: "500",
            padding: "10px 20px",
            border: "2px solid #007bff",
            borderRadius: "8px",
            transition: "all 0.2s"
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = "#007bff";
            e.target.style.color = "white";
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.color = "#007bff";
          }}
        >
          ← Continue Shopping
        </a>
      </div>

      {cart.length === 0 ? (
        <div style={{ 
          textAlign: "center", 
          padding: "80px 20px",
          background: "linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%)",
          borderRadius: "20px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.1)"
        }}>
          <div style={{ fontSize: "64px", marginBottom: "20px" }}>🛍️</div>
          <h2 style={{ color: "#666", marginBottom: "16px" }}>Your cart is empty</h2>
          <p style={{ color: "#999", fontSize: "16px", marginBottom: "32px" }}>
            Looks like you haven't added anything to your cart yet.
          </p>
          <a href="/" style={{
            padding: "16px 32px",
            background: "#28a745",
            color: "white",
            textDecoration: "none",
            borderRadius: "12px",
            fontSize: "18px",
            fontWeight: "600"
          }}>
            Start Shopping →
          </a>
        </div>
      ) : (
        <div style={{ display: "flex", gap: "32px", flexWrap: "wrap" }}>
          {/* Cart Items */}
          <div style={{ flex: 1, minWidth: "600px" }}>
            {cart.map((item) => {
              const itemTotal = item.price * item.quantity;
              return (
                <div 
                  key={item.id}
                  style={{
                    display: "flex",
                    gap: "24px",
                    padding: "24px",
                    background: "white",
                    borderRadius: "16px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                    marginBottom: "20px",
                    transition: "all 0.2s"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.12)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <img 
                    src={item.image} 
                    alt={item.title}
                    style={{ 
                      width: "140px", 
                      height: "140px", 
                      objectFit: "cover",
                      borderRadius: "12px"
                    }} 
                  />
                  <div style={{ flex: 1 }}>
                    <h3 style={{ 
                      margin: "0 0 8px 0", 
                      fontSize: "20px",
                      lineHeight: "1.3",
                      color: "#333"
                    }}>{item.title}</h3>
                    <p style={{ margin: "0 0 16px 0", color: "#666", fontSize: "14px" }}>
                      Price: ₹ {Math.round(item.price)}
                    </p>
                    
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      marginBottom: "16px",
                      padding: "12px 20px",
                      background: "#f8f9fa",
                      borderRadius: "8px"
                    }}>
                      <button
                        onClick={() => handleDecrease(item.id)}
                        style={{
                          width: "40px",
                          height: "40px",
                          border: "2px solid #ddd",
                          background: "white",
                          borderRadius: "8px",
                          fontSize: "18px",
                          fontWeight: "bold",
                          cursor: "pointer",
                          transition: "all 0.2s"
                        }}
                        onMouseOver={(e) => {
                          e.target.style.backgroundColor = "#f8f9fa";
                          e.target.style.borderColor = "#007bff";
                        }}
                        onMouseOut={(e) => {
                          e.target.style.backgroundColor = "white";
                          e.target.style.borderColor = "#ddd";
                        }}
                      >
                        -
                      </button>
                      <span style={{ 
                        fontSize: "20px", 
                        fontWeight: "bold", 
                        minWidth: "40px",
                        textAlign: "center"
                      }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleIncrease(item.id)}
                        style={{
                          width: "40px",
                          height: "40px",
                          border: "2px solid #ddd",
                          background: "white",
                          borderRadius: "8px",
                          fontSize: "18px",
                          fontWeight: "bold",
                          cursor: "pointer",
                          transition: "all 0.2s"
                        }}
                        onMouseOver={(e) => {
                          e.target.style.backgroundColor = "#f8f9fa";
                          e.target.style.borderColor = "#007bff";
                        }}
                        onMouseOut={(e) => {
                          e.target.style.backgroundColor = "white";
                          e.target.style.borderColor = "#ddd";
                        }}
                      >
                        +
                      </button>
                    </div>

                    <div style={{ fontSize: "24px", fontWeight: "bold", color: "#28a745", marginBottom: "12px" }}>
                      ₹ {Math.round(itemTotal)}
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleRemove(item.id)}
                    style={{
                      padding: "12px 24px",
                      background: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      whiteSpace: "nowrap"
                    }}
                    onMouseOver={(e) => {
                      e.target.style.backgroundColor = "#c82333";
                    }}
                    onMouseOut={(e) => {
                      e.target.style.backgroundColor = "#dc3545";
                    }}
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div style={{
            width: "380px",
            background: "white",
            borderRadius: "16px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            padding: "32px"
          }}>
            <h3 style={{ fontSize: "24px", marginBottom: "24px", color: "#333" }}>Order Summary</h3>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px", fontSize: "18px" }}>
              <span>Total Items: {cart.reduce((acc, item) => acc + item.quantity, 0)}</span>
              <span></span>
            </div>
            <div style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              fontSize: "28px", 
              fontWeight: "bold", 
              color: "#333",
              padding: "20px 0",
              borderTop: "2px solid #eee",
              borderBottom: "2px solid #eee",
              margin: "20px 0"
            }}>
              <span>Total Amount:</span>
              <span>₹ {Math.round(total)}</span>
            </div>
            <button style={{
              width: "100%",
              padding: "20px",
              background: "linear-gradient(135deg, #28a745 0%, #20c997 100%)",
              color: "white",
              border: "none",
              borderRadius: "16px",
              fontSize: "20px",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 8px 24px rgba(40, 167, 69, 0.3)",
              transition: "all 0.2s",
              marginTop: "16px"
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 12px 32px rgba(40, 167, 69, 0.4)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 8px 24px rgba(40, 167, 69, 0.3)";
            }}
            >
              Proceed to Checkout →
            </button>
            <p style={{ textAlign: "center", marginTop: "24px", color: "#999", fontSize: "14px" }}>
              Free shipping on orders over ₹999
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;