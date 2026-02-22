// ============================================================
// THREAD & CO. - Complete Clothing Store React Application
// ============================================================
// This is a complete single-file version for demonstration.
// The full multi-file project structure is provided in the guide.

import { useState, useEffect, createContext, useContext } from "react";

// ============================================================
// 1. DATA LAYER - Dummy Products (normally in src/data/products.js)
// ============================================================
const PRODUCTS = [
  { id: 1, name: "Oversized Linen Shirt", price: 59.99, category: "Tops", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&q=80", description: "Breathable oversized linen shirt perfect for warm days. Features a relaxed fit and natural texture.", colors: ["#F5F0E8", "#8B7355", "#2C2C2C"], rating: 4.5, reviews: 128 },
  { id: 2, name: "High-Rise Straight Jeans", price: 89.99, category: "Bottoms", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80", description: "Classic high-rise straight leg jeans in premium denim. Timeless style meets modern comfort.", colors: ["#1a237e", "#37474f", "#000000"], rating: 4.8, reviews: 256 },
  { id: 3, name: "Ribbed Knit Cardigan", price: 74.99, category: "Tops", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&q=80", description: "Cozy ribbed knit cardigan with deep V-neck. Ideal layering piece for transitional weather.", colors: ["#E8D5B7", "#C4A882", "#704214"], rating: 4.6, reviews: 89 },
  { id: 4, name: "Pleated Midi Skirt", price: 69.99, category: "Bottoms", image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&q=80", description: "Elegant pleated midi skirt in flowing fabric. Pairs perfectly with tucked blouses or crop tops.", colors: ["#F8BBD0", "#CE93D8", "#000000"], rating: 4.3, reviews: 67 },
  { id: 5, name: "Tailored Blazer", price: 129.99, category: "Outerwear", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80", description: "Sharp tailored blazer for polished looks. Structured shoulders with a modern slim silhouette.", colors: ["#000000", "#37474f", "#5D4037"], rating: 4.7, reviews: 143 },
  { id: 6, name: "Slip Dress", price: 54.99, category: "Dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80", description: "Elegant satin-finish slip dress. Wear alone for evening or layer over a tee for day-to-night styling.", colors: ["#F5F5DC", "#C2185B", "#000000"], rating: 4.4, reviews: 112 },
  { id: 7, name: "Utility Cargo Pants", price: 84.99, category: "Bottoms", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80", description: "Functional cargo pants with multiple pockets. Relaxed fit with tapered leg for a modern utility look.", colors: ["#556B2F", "#8B7355", "#2C2C2C"], rating: 4.5, reviews: 98 },
  { id: 8, name: "Cropped Denim Jacket", price: 99.99, category: "Outerwear", image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&q=80", description: "Classic cropped denim jacket updated with a modern cut. The ultimate layering staple.", colors: ["#1565C0", "#37474f", "#000000"], rating: 4.6, reviews: 177 },
  { id: 9, name: "Wrap Midi Dress", price: 79.99, category: "Dresses", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80", description: "Flattering wrap dress in a flowy midi length. Adjustable tie waist for a custom fit.", colors: ["#FF7043", "#7B1FA2", "#1B5E20"], rating: 4.7, reviews: 204 },
  { id: 10, name: "Essential White Tee", price: 29.99, category: "Tops", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80", description: "The perfect white tee. 100% organic cotton with a slightly relaxed fit. Your new wardrobe workhorse.", colors: ["#FFFFFF", "#F5F5F5"], rating: 4.9, reviews: 512 },
  { id: 11, name: "Trench Coat", price: 189.99, category: "Outerwear", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&q=80", description: "Timeless double-breasted trench coat. Water-resistant finish with classic belt and storm flap.", colors: ["#C8A97E", "#37474f", "#000000"], rating: 4.8, reviews: 88 },
  { id: 12, name: "Knit Mini Dress", price: 64.99, category: "Dresses", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&q=80", description: "Stretchy ribbed knit mini dress that hugs in all the right places. Effortlessly chic.", colors: ["#000000", "#E91E63", "#FFF8E1"], rating: 4.4, reviews: 156 },
];

const CATEGORIES = ["All", "Tops", "Bottoms", "Dresses", "Outerwear"];

// ============================================================
// 2. CONTEXT - Global State Management (normally in src/context/)
// ============================================================

// AppContext holds cart, theme, and user state globally
const AppContext = createContext();

function AppProvider({ children }) {
  // --- Theme State ---
  const [darkMode, setDarkMode] = useState(() => {
    // Read from localStorage so theme persists across page refreshes
    return localStorage.getItem("darkMode") === "true";
  });

  // --- Cart State ---
  // Initialize cart from localStorage so items persist across sessions
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // --- Auth State ---
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("user");
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  // useEffect: Save cart to localStorage every time cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // useEffect: Save theme to localStorage
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // useEffect: Save user to localStorage
  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  // --- Cart Functions ---
  const addToCart = (product, size = "M", quantity = 1) => {
    setCart(prev => {
      // Check if same product with same size already in cart
      const existing = prev.find(item => item.id === product.id && item.size === size);
      if (existing) {
        // If exists, increase quantity
        return prev.map(item =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      // Otherwise add new item
      return [...prev, { ...product, size, quantity }];
    });
  };

  const removeFromCart = (id, size) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.size === size)));
  };

  const updateQuantity = (id, size, delta) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id && item.size === size
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const login = (userData) => setUser(userData);
  const logout = () => { setUser(null); localStorage.removeItem("user"); };

  return (
    <AppContext.Provider value={{
      darkMode, setDarkMode,
      cart, addToCart, removeFromCart, updateQuantity,
      cartCount, cartTotal,
      user, login, logout
    }}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook to use context (best practice: simplifies imports)
const useApp = () => useContext(AppContext);

// ============================================================
// 3. COMPONENTS
// ============================================================

// --- Navbar Component ---
function Navbar({ page, setPage }) {
  const { darkMode, setDarkMode, cartCount, user, logout } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Shop", id: "shop" },
    { label: user ? `Hi, ${user.name.split(" ")[0]}` : "Login", id: user ? "account" : "login" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: darkMode ? "rgba(10,10,10,0.95)" : "rgba(255,255,255,0.95)",
      backdropFilter: "blur(20px)",
      borderBottom: `1px solid ${darkMode ? "#2a2a2a" : "#f0f0f0"}`,
      padding: "0 5%",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: 64,
      transition: "background 0.3s"
    }}>
      {/* Logo */}
      <div
        onClick={() => setPage("home")}
        style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}
      >
        <span style={{ fontSize: 22, fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, letterSpacing: 1, color: darkMode ? "#fff" : "#111" }}>
          THREAD<span style={{ color: "#C9A96E" }}>&</span>CO
        </span>
      </div>

      {/* Desktop Nav Links */}
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        {navLinks.map(link => (
          <button key={link.id} onClick={() => { setPage(link.id === "account" ? "login" : link.id); }}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: 14, fontWeight: page === link.id ? 600 : 400,
              color: page === link.id ? "#C9A96E" : (darkMode ? "#ccc" : "#444"),
              letterSpacing: 1, textTransform: "uppercase", transition: "color 0.2s"
            }}>
            {link.label}
          </button>
        ))}
        {user && (
          <button onClick={logout} style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: 14, color: darkMode ? "#ccc" : "#444",
            letterSpacing: 1, textTransform: "uppercase"
          }}>Logout</button>
        )}

        {/* Dark Mode Toggle */}
        <button onClick={() => setDarkMode(!darkMode)} style={{
          background: darkMode ? "#2a2a2a" : "#f5f5f5",
          border: "none", borderRadius: 20, padding: "6px 12px",
          cursor: "pointer", fontSize: 16, transition: "all 0.2s"
        }}>
          {darkMode ? "☀️" : "🌙"}
        </button>

        {/* Cart Button */}
        <button onClick={() => setPage("cart")} style={{
          background: "#C9A96E", border: "none", borderRadius: 8,
          padding: "8px 16px", cursor: "pointer", color: "#fff",
          fontWeight: 600, fontSize: 14, display: "flex", alignItems: "center", gap: 6
        }}>
          🛒 <span>{cartCount}</span>
        </button>
      </div>
    </nav>
  );
}

// --- ProductCard Component ---
// This is reused on both Home and Shop pages
function ProductCard({ product, setPage, setSelectedProduct }) {
  const { addToCart, darkMode } = useApp();
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation(); // Prevent card click when clicking button
    addToCart(product, "M");
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleCardClick = () => {
    setSelectedProduct(product);
    setPage("product");
  };

  return (
    <div
      onClick={handleCardClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: darkMode ? "#1a1a1a" : "#fff",
        borderRadius: 16, overflow: "hidden", cursor: "pointer",
        border: `1px solid ${darkMode ? "#2a2a2a" : "#f0f0f0"}`,
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        transform: hovered ? "translateY(-6px)" : "none",
        boxShadow: hovered
          ? "0 20px 60px rgba(0,0,0,0.15)"
          : "0 2px 12px rgba(0,0,0,0.05)",
      }}
    >
      {/* Product Image */}
      <div style={{ position: "relative", overflow: "hidden", aspectRatio: "3/4" }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            transition: "transform 0.4s ease",
            transform: hovered ? "scale(1.05)" : "scale(1)"
          }}
        />
        {/* Category Badge */}
        <span style={{
          position: "absolute", top: 12, left: 12,
          background: "rgba(201,169,110,0.9)", color: "#fff",
          fontSize: 11, fontWeight: 600, padding: "4px 10px",
          borderRadius: 20, letterSpacing: 0.5, textTransform: "uppercase"
        }}>
          {product.category}
        </span>
      </div>

      {/* Product Info */}
      <div style={{ padding: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
          <h3 style={{
            margin: 0, fontSize: 15, fontWeight: 600,
            color: darkMode ? "#fff" : "#111",
            fontFamily: "'Playfair Display', Georgia, serif",
            lineHeight: 1.3
          }}>
            {product.name}
          </h3>
        </div>

        {/* Rating */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
          <span style={{ color: "#F59E0B", fontSize: 12 }}>
            {"★".repeat(Math.floor(product.rating))}{"☆".repeat(5 - Math.floor(product.rating))}
          </span>
          <span style={{ fontSize: 12, color: darkMode ? "#888" : "#999" }}>({product.reviews})</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: "#C9A96E" }}>
            ${product.price}
          </span>
          <button
            onClick={handleAdd}
            style={{
              background: added ? "#22c55e" : "#111",
              color: "#fff", border: "none",
              borderRadius: 8, padding: "8px 14px",
              cursor: "pointer", fontSize: 12, fontWeight: 600,
              transition: "all 0.2s", letterSpacing: 0.5
            }}
          >
            {added ? "✓ Added" : "+ Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 4. PAGES
// ============================================================

// --- HOME PAGE ---
function HomePage({ setPage, setSelectedProduct }) {
  const { darkMode } = useApp();
  const featured = PRODUCTS.slice(0, 4);

  return (
    <div>
      {/* Hero Banner */}
      <div style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        background: darkMode
          ? "linear-gradient(135deg, #0a0a0a 0%, #1a1008 50%, #0a0a0a 100%)"
          : "linear-gradient(135deg, #FFF8F0 0%, #FFF0DC 50%, #FFF8F0 100%)",
        position: "relative", overflow: "hidden", padding: "100px 5% 60px"
      }}>
        {/* Background decoration */}
        <div style={{
          position: "absolute", right: "-5%", top: "10%",
          width: "55%", height: "90%",
          background: "url('https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80') center/cover",
          borderRadius: "50% 0 0 50%", opacity: darkMode ? 0.3 : 0.6,
          filter: "saturate(0.8)"
        }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 560 }}>
          <p style={{
            fontSize: 12, fontWeight: 700, letterSpacing: 4,
            textTransform: "uppercase", color: "#C9A96E", marginBottom: 16
          }}>
            NEW COLLECTION 2025
          </p>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(42px, 6vw, 80px)", fontWeight: 700,
            color: darkMode ? "#fff" : "#111", lineHeight: 1.1, margin: "0 0 24px"
          }}>
            Dress the<br />
            <span style={{ color: "#C9A96E", fontStyle: "italic" }}>Story</span>
            <br />You Tell.
          </h1>
          <p style={{
            fontSize: 17, color: darkMode ? "#aaa" : "#666",
            lineHeight: 1.7, marginBottom: 36, maxWidth: 400
          }}>
            Curated essentials for the modern wardrobe.
            Quality fabrics, timeless silhouettes.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button onClick={() => setPage("shop")} style={{
              background: "#C9A96E", color: "#fff", border: "none",
              borderRadius: 10, padding: "14px 32px", fontSize: 15,
              fontWeight: 600, cursor: "pointer", letterSpacing: 1
            }}>
              Shop Now →
            </button>
            <button onClick={() => setPage("shop")} style={{
              background: "transparent",
              color: darkMode ? "#fff" : "#111",
              border: `2px solid ${darkMode ? "#444" : "#ddd"}`,
              borderRadius: 10, padding: "14px 32px", fontSize: 15,
              fontWeight: 600, cursor: "pointer"
            }}>
              View Lookbook
            </button>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div style={{ padding: "80px 5%", background: darkMode ? "#0f0f0f" : "#fafafa" }}>
        <h2 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 36, textAlign: "center", marginBottom: 8,
          color: darkMode ? "#fff" : "#111"
        }}>Shop by Category</h2>
        <p style={{ textAlign: "center", color: darkMode ? "#888" : "#999", marginBottom: 48 }}>
          Find exactly what you're looking for
        </p>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16, maxWidth: 900, margin: "0 auto"
        }}>
          {[
            { name: "Tops", emoji: "👚", img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&q=80" },
            { name: "Bottoms", emoji: "👖", img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=80" },
            { name: "Dresses", emoji: "👗", img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&q=80" },
            { name: "Outerwear", emoji: "🧥", img: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=300&q=80" },
          ].map(cat => (
            <button key={cat.name} onClick={() => setPage("shop")} style={{
              border: "none", borderRadius: 16, overflow: "hidden",
              cursor: "pointer", position: "relative", aspectRatio: "1",
              padding: 0
            }}>
              <img src={cat.img} alt={cat.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)",
                display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 20
              }}>
                <span style={{
                  color: "#fff", fontWeight: 700, fontSize: 16,
                  fontFamily: "'Playfair Display', Georgia, serif", letterSpacing: 1
                }}>
                  {cat.name}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div style={{ padding: "80px 5%", background: darkMode ? "#0a0a0a" : "#fff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 48 }}>
          <div>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 36, margin: 0, color: darkMode ? "#fff" : "#111"
            }}>Featured Items</h2>
            <p style={{ color: darkMode ? "#888" : "#999", marginTop: 8 }}>Hand-picked by our stylists</p>
          </div>
          <button onClick={() => setPage("shop")} style={{
            background: "none", border: `1px solid ${darkMode ? "#444" : "#ddd"}`,
            borderRadius: 8, padding: "10px 20px", cursor: "pointer",
            color: darkMode ? "#fff" : "#111", fontWeight: 500
          }}>
            View All →
          </button>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 24
        }}>
          {featured.map(p => (
            <ProductCard key={p.id} product={p} setPage={setPage} setSelectedProduct={setSelectedProduct} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        background: darkMode ? "#000" : "#111",
        color: "#888", padding: "40px 5%",
        textAlign: "center"
      }}>
        <p style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#C9A96E", fontSize: 20, marginBottom: 8 }}>
          THREAD & CO
        </p>
        <p style={{ fontSize: 13 }}>© 2025 Thread & Co. All rights reserved. Built with React.</p>
      </footer>
    </div>
  );
}

// --- SHOP PAGE ---
function ShopPage({ setPage, setSelectedProduct }) {
  const { darkMode } = useApp();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [priceRange, setPriceRange] = useState([0, 250]);

  // Filter logic: search + category + price
  const filtered = PRODUCTS
    .filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      const matchCat = selectedCategory === "All" || p.category === selectedCategory;
      const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchSearch && matchCat && matchPrice;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div style={{ padding: "80px 5% 60px", minHeight: "100vh", background: darkMode ? "#0a0a0a" : "#fafafa" }}>
      {/* Page Header */}
      <div style={{ marginBottom: 40, paddingTop: 20 }}>
        <h1 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 42, color: darkMode ? "#fff" : "#111", margin: "0 0 8px"
        }}>
          The Shop
        </h1>
        <p style={{ color: darkMode ? "#888" : "#999" }}>
          {filtered.length} items found
        </p>
      </div>

      {/* Filters Bar */}
      <div style={{
        background: darkMode ? "#1a1a1a" : "#fff",
        borderRadius: 16, padding: "20px 24px",
        marginBottom: 32, border: `1px solid ${darkMode ? "#2a2a2a" : "#f0f0f0"}`,
        display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center"
      }}>
        {/* Search */}
        <input
          type="text"
          placeholder="🔍  Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            flex: "1 1 220px",
            padding: "10px 16px", borderRadius: 10, fontSize: 14,
            border: `1px solid ${darkMode ? "#333" : "#e5e5e5"}`,
            background: darkMode ? "#0a0a0a" : "#fafafa",
            color: darkMode ? "#fff" : "#111", outline: "none"
          }}
        />

        {/* Category Pills */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CATEGORIES.map(cat => (
            <button key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: "8px 16px", borderRadius: 20, fontSize: 13,
                fontWeight: selectedCategory === cat ? 600 : 400,
                border: `1px solid ${selectedCategory === cat ? "#C9A96E" : (darkMode ? "#333" : "#e5e5e5")}`,
                background: selectedCategory === cat ? "#C9A96E" : "transparent",
                color: selectedCategory === cat ? "#fff" : (darkMode ? "#ccc" : "#555"),
                cursor: "pointer", transition: "all 0.2s"
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          style={{
            padding: "10px 14px", borderRadius: 10, fontSize: 13,
            border: `1px solid ${darkMode ? "#333" : "#e5e5e5"}`,
            background: darkMode ? "#0a0a0a" : "#fafafa",
            color: darkMode ? "#fff" : "#111", cursor: "pointer", outline: "none"
          }}
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0", color: darkMode ? "#888" : "#999" }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>🔍</div>
          <p style={{ fontSize: 18 }}>No products found. Try a different search.</p>
        </div>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 24
        }}>
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} setPage={setPage} setSelectedProduct={setSelectedProduct} />
          ))}
        </div>
      )}
    </div>
  );
}

// --- PRODUCT DETAIL PAGE ---
function ProductDetailPage({ product, setPage }) {
  const { addToCart, darkMode } = useApp();
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  if (!product) {
    setPage("shop");
    return null;
  }

  const handleAdd = () => {
    addToCart(product, selectedSize, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div style={{ paddingTop: 80, minHeight: "100vh", background: darkMode ? "#0a0a0a" : "#fafafa" }}>
      {/* Breadcrumb */}
      <div style={{ padding: "20px 5%", display: "flex", gap: 8, alignItems: "center" }}>
        <button onClick={() => setPage("home")} style={{ background: "none", border: "none", cursor: "pointer", color: "#C9A96E", fontSize: 14 }}>Home</button>
        <span style={{ color: darkMode ? "#888" : "#ccc" }}>/</span>
        <button onClick={() => setPage("shop")} style={{ background: "none", border: "none", cursor: "pointer", color: "#C9A96E", fontSize: 14 }}>Shop</button>
        <span style={{ color: darkMode ? "#888" : "#ccc" }}>/</span>
        <span style={{ color: darkMode ? "#888" : "#999", fontSize: 14 }}>{product.name}</span>
      </div>

      {/* Main Content */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: 60, padding: "0 5% 60px", maxWidth: 1100, margin: "0 auto"
      }}>
        {/* Left - Image */}
        <div>
          <div style={{ borderRadius: 20, overflow: "hidden", aspectRatio: "3/4" }}>
            <img src={product.image} alt={product.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>

        {/* Right - Details */}
        <div style={{ paddingTop: 20 }}>
          <span style={{
            background: "#C9A96E22", color: "#C9A96E",
            fontSize: 12, fontWeight: 600, letterSpacing: 1,
            padding: "4px 12px", borderRadius: 20, textTransform: "uppercase"
          }}>
            {product.category}
          </span>

          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 38, color: darkMode ? "#fff" : "#111",
            margin: "16px 0 8px", lineHeight: 1.2
          }}>
            {product.name}
          </h1>

          {/* Rating */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <span style={{ color: "#F59E0B", fontSize: 18 }}>
              {"★".repeat(Math.floor(product.rating))}
            </span>
            <span style={{ color: darkMode ? "#888" : "#999" }}>
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          <p style={{ fontSize: 36, fontWeight: 700, color: "#C9A96E", marginBottom: 24 }}>
            ${product.price}
          </p>

          <p style={{ color: darkMode ? "#aaa" : "#666", lineHeight: 1.7, marginBottom: 28 }}>
            {product.description}
          </p>

          {/* Color Selection */}
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 14, fontWeight: 600, color: darkMode ? "#fff" : "#111", marginBottom: 10 }}>
              Color
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {product.colors.map((color, i) => (
                <button key={i} onClick={() => setSelectedColor(i)} style={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: color, border: selectedColor === i
                    ? "3px solid #C9A96E" : "3px solid transparent",
                  outline: `2px solid ${selectedColor === i ? "#C9A96E" : (darkMode ? "#333" : "#ddd")}`,
                  cursor: "pointer", transition: "all 0.2s"
                }} />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div style={{ marginBottom: 28 }}>
            <p style={{ fontSize: 14, fontWeight: 600, color: darkMode ? "#fff" : "#111", marginBottom: 10 }}>
              Size
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {["XS", "S", "M", "L", "XL"].map(size => (
                <button key={size} onClick={() => setSelectedSize(size)} style={{
                  width: 48, height: 48, borderRadius: 10,
                  background: selectedSize === size ? "#C9A96E" : "transparent",
                  color: selectedSize === size ? "#fff" : (darkMode ? "#ccc" : "#555"),
                  border: `2px solid ${selectedSize === size ? "#C9A96E" : (darkMode ? "#333" : "#ddd")}`,
                  cursor: "pointer", fontWeight: 600, fontSize: 13,
                  transition: "all 0.2s"
                }}>
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Add to Cart */}
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{
              display: "flex", alignItems: "center",
              border: `2px solid ${darkMode ? "#333" : "#e5e5e5"}`,
              borderRadius: 10, overflow: "hidden"
            }}>
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                style={{ background: "none", border: "none", width: 44, height: 52, cursor: "pointer", fontSize: 20, color: darkMode ? "#fff" : "#111" }}>
                −
              </button>
              <span style={{ padding: "0 16px", fontSize: 16, fontWeight: 600, color: darkMode ? "#fff" : "#111" }}>
                {quantity}
              </span>
              <button onClick={() => setQuantity(q => q + 1)}
                style={{ background: "none", border: "none", width: 44, height: 52, cursor: "pointer", fontSize: 20, color: darkMode ? "#fff" : "#111" }}>
                +
              </button>
            </div>

            <button onClick={handleAdd} style={{
              flex: 1, background: added ? "#22c55e" : "#111",
              color: "#fff", border: "none", borderRadius: 10,
              padding: "16px 24px", fontSize: 15, fontWeight: 600,
              cursor: "pointer", transition: "all 0.2s",
              letterSpacing: 0.5
            }}>
              {added ? "✓ Added to Cart!" : "Add to Cart"}
            </button>
          </div>

          {/* Trust badges */}
          <div style={{
            display: "flex", gap: 20, marginTop: 24, flexWrap: "wrap",
            borderTop: `1px solid ${darkMode ? "#2a2a2a" : "#f0f0f0"}`, paddingTop: 24
          }}>
            {["🚚 Free Shipping", "↩️ Free Returns", "🔒 Secure Checkout"].map(badge => (
              <span key={badge} style={{ fontSize: 13, color: darkMode ? "#888" : "#999" }}>
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- CART PAGE ---
function CartPage({ setPage }) {
  const { cart, removeFromCart, updateQuantity, cartTotal, darkMode } = useApp();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const applyCoupon = () => {
    if (coupon.toLowerCase() === "thread10") {
      setDiscount(0.1);
      alert("10% discount applied!");
    } else {
      alert('Invalid coupon. Try "THREAD10"');
    }
  };

  const finalTotal = cartTotal * (1 - discount);

  if (cart.length === 0) {
    return (
      <div style={{
        paddingTop: 80, minHeight: "100vh",
        background: darkMode ? "#0a0a0a" : "#fafafa",
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 80, marginBottom: 24 }}>🛒</div>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 32, color: darkMode ? "#fff" : "#111", marginBottom: 12
          }}>
            Your cart is empty
          </h2>
          <p style={{ color: darkMode ? "#888" : "#999", marginBottom: 32 }}>
            Add some items from the shop to get started.
          </p>
          <button onClick={() => setPage("shop")} style={{
            background: "#C9A96E", color: "#fff", border: "none",
            borderRadius: 10, padding: "14px 32px", fontSize: 15,
            fontWeight: 600, cursor: "pointer"
          }}>
            Start Shopping →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 80, minHeight: "100vh", background: darkMode ? "#0a0a0a" : "#fafafa" }}>
      <div style={{ padding: "40px 5%", maxWidth: 1100, margin: "0 auto" }}>
        <h1 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 42, color: darkMode ? "#fff" : "#111", marginBottom: 40
        }}>
          Shopping Cart
          <span style={{ fontSize: 18, color: "#C9A96E", marginLeft: 12 }}>
            ({cart.length} {cart.length === 1 ? "item" : "items"})
          </span>
        </h1>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 32, alignItems: "start" }}>
          {/* Cart Items */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {cart.map(item => (
              <div key={`${item.id}-${item.size}`} style={{
                background: darkMode ? "#1a1a1a" : "#fff",
                borderRadius: 16, padding: 20,
                border: `1px solid ${darkMode ? "#2a2a2a" : "#f0f0f0"}`,
                display: "grid", gridTemplateColumns: "100px 1fr",
                gap: 20, alignItems: "center"
              }}>
                <img src={item.image} alt={item.name}
                  style={{ width: 100, height: 120, objectFit: "cover", borderRadius: 10 }} />

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <h3 style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: 18, color: darkMode ? "#fff" : "#111", margin: 0
                    }}>
                      {item.name}
                    </h3>
                    <button onClick={() => removeFromCart(item.id, item.size)} style={{
                      background: "none", border: "none", cursor: "pointer",
                      color: "#ef4444", fontSize: 18, padding: 4
                    }}>✕</button>
                  </div>

                  <div style={{ display: "flex", gap: 16, margin: "8px 0", flexWrap: "wrap" }}>
                    <span style={{
                      fontSize: 12, color: darkMode ? "#888" : "#999",
                      background: darkMode ? "#2a2a2a" : "#f5f5f5",
                      padding: "2px 10px", borderRadius: 6
                    }}>
                      Size: {item.size}
                    </span>
                    <span style={{ color: "#C9A96E", fontWeight: 700 }}>
                      ${item.price}
                    </span>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    {/* Quantity Controls */}
                    <div style={{
                      display: "flex", alignItems: "center",
                      border: `1px solid ${darkMode ? "#333" : "#e5e5e5"}`,
                      borderRadius: 8, overflow: "hidden"
                    }}>
                      <button onClick={() => updateQuantity(item.id, item.size, -1)}
                        style={{ background: "none", border: "none", width: 36, height: 36, cursor: "pointer", fontSize: 18, color: darkMode ? "#fff" : "#111" }}>
                        −
                      </button>
                      <span style={{ padding: "0 12px", fontWeight: 600, color: darkMode ? "#fff" : "#111" }}>
                        {item.quantity}
                      </span>
                      <button onClick={() => updateQuantity(item.id, item.size, 1)}
                        style={{ background: "none", border: "none", width: 36, height: 36, cursor: "pointer", fontSize: 18, color: darkMode ? "#fff" : "#111" }}>
                        +
                      </button>
                    </div>

                    <span style={{ fontWeight: 700, fontSize: 16, color: darkMode ? "#fff" : "#111" }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div style={{
            background: darkMode ? "#1a1a1a" : "#fff",
            borderRadius: 16, padding: 28,
            border: `1px solid ${darkMode ? "#2a2a2a" : "#f0f0f0"}`,
            position: "sticky", top: 80
          }}>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 22, color: darkMode ? "#fff" : "#111", marginBottom: 24
            }}>
              Order Summary
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: darkMode ? "#888" : "#888" }}>Subtotal</span>
                <span style={{ color: darkMode ? "#fff" : "#111" }}>${cartTotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#22c55e" }}>Discount (10%)</span>
                  <span style={{ color: "#22c55e" }}>-${(cartTotal * discount).toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: darkMode ? "#888" : "#888" }}>Shipping</span>
                <span style={{ color: "#22c55e" }}>Free</span>
              </div>
              <div style={{
                display: "flex", justifyContent: "space-between",
                paddingTop: 12, borderTop: `1px solid ${darkMode ? "#2a2a2a" : "#f0f0f0"}`
              }}>
                <span style={{ fontWeight: 700, fontSize: 16, color: darkMode ? "#fff" : "#111" }}>Total</span>
                <span style={{ fontWeight: 700, fontSize: 20, color: "#C9A96E" }}>${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Coupon */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  type="text" placeholder='Coupon code ("THREAD10")'
                  value={coupon} onChange={e => setCoupon(e.target.value)}
                  style={{
                    flex: 1, padding: "10px 14px", borderRadius: 10, fontSize: 13,
                    border: `1px solid ${darkMode ? "#333" : "#e5e5e5"}`,
                    background: darkMode ? "#0a0a0a" : "#fafafa",
                    color: darkMode ? "#fff" : "#111", outline: "none"
                  }}
                />
                <button onClick={applyCoupon} style={{
                  background: "#C9A96E22", color: "#C9A96E",
                  border: `1px solid #C9A96E`, borderRadius: 10,
                  padding: "10px 14px", cursor: "pointer", fontWeight: 600, fontSize: 13
                }}>
                  Apply
                </button>
              </div>
            </div>

            <button onClick={() => alert("✅ Order placed! Thank you for shopping with Thread & Co.")} style={{
              width: "100%", background: "#C9A96E", color: "#fff",
              border: "none", borderRadius: 12, padding: "16px",
              fontSize: 16, fontWeight: 700, cursor: "pointer", letterSpacing: 0.5
            }}>
              Checkout →
            </button>

            <button onClick={() => setPage("shop")} style={{
              width: "100%", background: "transparent",
              color: darkMode ? "#888" : "#999",
              border: "none", borderRadius: 12, padding: "12px",
              fontSize: 14, cursor: "pointer", marginTop: 8
            }}>
              ← Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- LOGIN PAGE ---
function LoginPage({ setPage }) {
  const { login, darkMode, user } = useApp();
  const [mode, setMode] = useState("login"); // "login" or "register"
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect
  if (user) {
    return (
      <div style={{
        paddingTop: 80, minHeight: "100vh",
        background: darkMode ? "#0a0a0a" : "#fafafa",
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>👋</div>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, color: darkMode ? "#fff" : "#111" }}>
            Welcome back, {user.name}!
          </h2>
          <p style={{ color: darkMode ? "#888" : "#999", marginBottom: 24 }}>{user.email}</p>
          <button onClick={() => setPage("shop")} style={{
            background: "#C9A96E", color: "#fff", border: "none",
            borderRadius: 10, padding: "14px 32px", fontSize: 15,
            fontWeight: 600, cursor: "pointer"
          }}>
            Continue Shopping →
          </button>
        </div>
      </div>
    );
  }

  const validate = () => {
    const e = {};
    if (mode === "register" && !form.name.trim()) e.name = "Name is required";
    if (!form.email.includes("@")) e.email = "Enter a valid email";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      login({ name: form.name || form.email.split("@")[0], email: form.email });
      setLoading(false);
      setPage("home");
    }, 1000);
  };

  const inputStyle = (field) => ({
    width: "100%", padding: "14px 16px", borderRadius: 12, fontSize: 15,
    border: `2px solid ${errors[field] ? "#ef4444" : (darkMode ? "#333" : "#e5e5e5")}`,
    background: darkMode ? "#0a0a0a" : "#fafafa",
    color: darkMode ? "#fff" : "#111", outline: "none",
    boxSizing: "border-box", transition: "border-color 0.2s"
  });

  return (
    <div style={{
      paddingTop: 64, minHeight: "100vh",
      background: darkMode ? "#0a0a0a" : "#fafafa",
      display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      <div style={{
        background: darkMode ? "#1a1a1a" : "#fff",
        borderRadius: 24, padding: "48px 40px",
        width: "100%", maxWidth: 420,
        border: `1px solid ${darkMode ? "#2a2a2a" : "#f0f0f0"}`,
        boxShadow: "0 20px 60px rgba(0,0,0,0.1)"
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <p style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 28, fontWeight: 700, color: darkMode ? "#fff" : "#111",
            margin: "0 0 8px"
          }}>
            THREAD<span style={{ color: "#C9A96E" }}>&</span>CO
          </p>
          <p style={{ color: darkMode ? "#888" : "#999", fontSize: 15 }}>
            {mode === "login" ? "Sign in to your account" : "Create your account"}
          </p>
        </div>

        {/* Toggle */}
        <div style={{
          display: "flex", background: darkMode ? "#0a0a0a" : "#f5f5f5",
          borderRadius: 10, padding: 4, marginBottom: 28
        }}>
          {["login", "register"].map(m => (
            <button key={m} onClick={() => { setMode(m); setErrors({}); }}
              style={{
                flex: 1, padding: "10px", borderRadius: 8, border: "none",
                background: mode === m ? "#C9A96E" : "transparent",
                color: mode === m ? "#fff" : (darkMode ? "#888" : "#888"),
                fontWeight: 600, fontSize: 14, cursor: "pointer",
                textTransform: "capitalize", transition: "all 0.2s"
              }}>
              {m === "login" ? "Sign In" : "Register"}
            </button>
          ))}
        </div>

        {/* Form */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {mode === "register" && (
            <div>
              <input
                type="text" placeholder="Full Name"
                value={form.name}
                onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(e => ({ ...e, name: "" })); }}
                style={inputStyle("name")}
              />
              {errors.name && <p style={{ color: "#ef4444", fontSize: 12, margin: "4px 0 0 4px" }}>{errors.name}</p>}
            </div>
          )}

          <div>
            <input
              type="email" placeholder="Email address"
              value={form.email}
              onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(e => ({ ...e, email: "" })); }}
              style={inputStyle("email")}
            />
            {errors.email && <p style={{ color: "#ef4444", fontSize: 12, margin: "4px 0 0 4px" }}>{errors.email}</p>}
          </div>

          <div>
            <input
              type="password" placeholder="Password"
              value={form.password}
              onChange={e => { setForm(f => ({ ...f, password: e.target.value })); setErrors(e => ({ ...e, password: "" })); }}
              style={inputStyle("password")}
            />
            {errors.password && <p style={{ color: "#ef4444", fontSize: 12, margin: "4px 0 0 4px" }}>{errors.password}</p>}
          </div>

          <button onClick={handleSubmit} disabled={loading} style={{
            background: loading ? "#aaa" : "#C9A96E",
            color: "#fff", border: "none", borderRadius: 12,
            padding: "16px", fontSize: 16, fontWeight: 700,
            cursor: loading ? "not-allowed" : "pointer",
            marginTop: 8, transition: "background 0.2s"
          }}>
            {loading ? "⏳ Please wait..." : (mode === "login" ? "Sign In →" : "Create Account →")}
          </button>

          {/* Demo hint */}
          <p style={{ textAlign: "center", fontSize: 12, color: darkMode ? "#666" : "#bbb", marginTop: 8 }}>
            💡 Demo: any email + 6+ char password
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 5. APP - Root Component with Manual Routing
// ============================================================
// Note: In the real project, you'd use React Router instead of this manual approach

function App() {
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  // Render current page
  const renderPage = () => {
    switch (page) {
      case "home": return <HomePage setPage={setPage} setSelectedProduct={setSelectedProduct} />;
      case "shop": return <ShopPage setPage={setPage} setSelectedProduct={setSelectedProduct} />;
      case "product": return <ProductDetailPage product={selectedProduct} setPage={setPage} />;
      case "cart": return <CartPage setPage={setPage} />;
      case "login": return <LoginPage setPage={setPage} />;
      default: return <HomePage setPage={setPage} setSelectedProduct={setSelectedProduct} />;
    }
  };

  return (
    <AppProvider>
      <AppContent page={page} setPage={setPage} renderPage={renderPage} />
    </AppProvider>
  );
}

// Separate component so it can access AppContext
function AppContent({ page, setPage, renderPage }) {
  const { darkMode } = useApp();

  return (
    <div style={{
      minHeight: "100vh",
      background: darkMode ? "#0a0a0a" : "#fafafa",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      transition: "background 0.3s"
    }}>
      {/* Import Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #C9A96E; border-radius: 3px; }
        button:focus-visible { outline: 2px solid #C9A96E; outline-offset: 2px; }
        input:focus { border-color: #C9A96E !important; }
      `}</style>

      <Navbar page={page} setPage={setPage} />
      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
