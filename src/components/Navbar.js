import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar({ cart, search, setSearch }) {


  return (
    <div style={{
      background: "linear-gradient(135deg, #E9D5FF 0%, #C084FC 50%, #A78BFA 100%)",
      boxShadow: "0 8px 32px rgba(167, 139, 250, 0.4)",
      padding: "20px 60px",
      color: "#5B21B6",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      borderBottom: "1px solid rgba(255,255,255,0.2)"
    }}>
      {/* Logo */}
      <Link to="/" style={{ textDecoration: "none" }}>
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "12px",
          cursor: "pointer"
        }}>
          <div style={{
            width: "48px",
            height: "48px",
            background: "linear-gradient(135deg, #8B5CF6, #A78BFA)",
            borderRadius: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            boxShadow: "0 4px 16px rgba(139, 92, 246, 0.3)"
          }}>
            🛍️
          </div>
          <h1 style={{ 
            margin: 0, 
            fontSize: "32px", 
            fontWeight: "800",
            background: "linear-gradient(45deg, #5B21B6, #7C3AED)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            JO'S SHOP
          </h1>
        </div>
      </Link>

      {/* Search Bar */}
      <div style={{ position: "relative", width: "600px", maxWidth: "50vw" }}>
        <input
          type="text"
          placeholder="Search products, brands, categories..."
          value={search}
onChange={(e) => setSearch(e.target.value.toLowerCase())}
          style={{
            width: "100%",
            padding: "18px 24px 18px 60px",
            border: "2px solid transparent",
            borderRadius: "50px",
            fontSize: "16px",
            background: "rgba(255,255,255,0.9)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
            backdropFilter: "blur(20px)",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            outline: "none",
            color: "#5B21B6"
          }}
          onFocus={(e) => {
            e.target.parentElement.style.transform = "scale(1.02)";
            e.target.style.borderColor = "#A78BFA";
            e.target.style.boxShadow = "0 12px 40px rgba(167, 139, 250, 0.3)";
          }}
          onBlur={(e) => {
            e.target.parentElement.style.transform = "scale(1)";
            e.target.style.borderColor = "transparent";
            e.target.style.boxShadow = "0 8px 32px rgba(0,0,0,0.1)";
          }}
        />
        <div style={{
          position: "absolute",
          left: "24px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "24px",
          height: "24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#A78BFA",
          fontSize: "18px"
        }}>
          🔍
        </div>
      </div>

      {/* Right Section - Account & Cart */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        {/* Account */}
        <Link to="/account" style={{ 
          color: "#5B21B6", 
          textDecoration: "none",
          padding: "12px 20px",
          borderRadius: "25px",
          background: "rgba(255,255,255,0.7)",
          fontWeight: "600",
          transition: "all 0.3s",
          whiteSpace: "nowrap"
        }}
        onMouseOver={(e) => {
          e.target.style.background = "rgba(255,255,255,0.9)";
          e.target.style.transform = "translateY(-2px)";
        }}
        onMouseOut={(e) => {
          e.target.style.background = "rgba(255,255,255,0.7)";
          e.target.style.transform = "translateY(0)";
        }}
        >
          👤 Account
        </Link>

        {/* Cart Button */}
        <Link 
          to="/cart" 
          style={{ 
            position: "relative",
            textDecoration: "none",
            padding: "16px 24px",
            borderRadius: "32px",
            background: "linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,1))",
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontWeight: "700",
            fontSize: "16px",
            color: "#7C3AED"
          }}
          onMouseOver={(e) => {
            e.target.style.transform = "translateY(-4px) scale(1.02)";
            e.target.style.boxShadow = "0 16px 40px rgba(124, 58, 237, 0.3)";
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "translateY(0) scale(1)";
            e.target.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
          }}
        >
          🛒 Cart
          {cart && cart.length > 0 && (
            <span style={{
              position: "absolute",
              top: "-6px",
              right: "6px",
              background: "linear-gradient(45deg, #EF4444, #F87171)",
              color: "white",
              borderRadius: "50%",
              width: "32px",
              height: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "14px",
              fontWeight: "bold",
              boxShadow: "0 4px 16px rgba(239,68,68,0.4)",
              animation: "bounce 2s infinite"
            }}>
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          )}
        </Link>
      </div>
    </div>
  );
}

export default Navbar;

