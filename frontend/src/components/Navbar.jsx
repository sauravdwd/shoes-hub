// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { useCart } from "../context/CartContext";
// import "./Navbar.css";

// function Navbar() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [user, setUser] = useState(null);
//   const { cartCount } = useCart();

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     setUser(storedUser ? JSON.parse(storedUser) : null);
//   }, [location]);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//     navigate("/login");
//   };

//   const isAdmin = user?.role === "admin";

//   return (
//     <header className="navbar">
//       <div className="navbar-container">
//         <Link to="/" className="navbar-logo">
//           Shoes Hub
//         </Link>

//         <nav className="navbar-links">
//           <Link to="/">Home</Link>
//           <Link to="/products">Products</Link>

//           {user && <Link to="/my-orders">My Orders</Link>}
//           {isAdmin && <Link to="/admin/products">Admin</Link>}

//           {user && (
//             <Link to="/cart" className="cart-link">
//               Cart
//               {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
//             </Link>
//           )}

//           {!user ? (
//             <>
//               <Link to="/login" className="nav-btn login-btn">
//                 Login
//               </Link>
//               <Link to="/register" className="nav-btn register-btn">
//                 Register
//               </Link>
//             </>
//           ) : (
//             <div className="navbar-user">
//               <span className="user-name">
//                 {user.name} {isAdmin ? "(Admin)" : ""}
//               </span>
//               <button onClick={handleLogout} className="nav-btn logout-btn">
//                 Logout
//               </button>
//             </div>
//           )}
//         </nav>
//       </div>
//     </header>
//   );
// }

// export default Navbar;

import { Link, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

const megaMenuData = {
  Men: [
    {
      title: "Footwear",
      items: ["Running Shoes", "Casual Shoes", "Sneakers", "Sports Shoes"],
    },
    {
      title: "Top Wear",
      items: ["T-Shirts", "Shirts", "Jackets", "Hoodies"],
    },
    {
      title: "Bottom Wear",
      items: ["Jeans", "Track Pants", "Shorts", "Trousers"],
    },
    {
      title: "Accessories",
      items: ["Socks", "Caps", "Belts", "Wallets"],
    },
  ],
  Women: [
    {
      title: "Footwear",
      items: ["Sneakers", "Sports Shoes", "Sandals", "Flats"],
    },
    {
      title: "Top Wear",
      items: ["Tops", "T-Shirts", "Jackets", "Sweatshirts"],
    },
    {
      title: "Bottom Wear",
      items: ["Jeans", "Leggings", "Shorts", "Track Pants"],
    },
    {
      title: "Accessories",
      items: ["Bags", "Caps", "Socks", "Wallets"],
    },
  ],
  Accessories: [
    {
      title: "Must Have",
      items: ["Socks", "Caps", "Belts", "Wallets"],
    },
    {
      title: "Care",
      items: ["Shoe Cleaner", "Brush", "Shoe Bags", "Laces"],
    },
    {
      title: "Lifestyle",
      items: ["Backpacks", "Duffel Bags", "Water Bottles", "Gym Gear"],
    },
    {
      title: "Trending",
      items: ["Combo Packs", "Travel Kits", "Everyday Essentials", "Gift Sets"],
    },
  ],
  Sports: [
    {
      title: "Performance",
      items: ["Running", "Training", "Walking", "Gym Shoes"],
    },
    {
      title: "Outdoor",
      items: ["Hiking", "Trekking", "Trail Shoes", "Sandals"],
    },
    {
      title: "Active Wear",
      items: ["Tracksuits", "Dry Fit T-Shirts", "Shorts", "Joggers"],
    },
    {
      title: "Collections",
      items: ["New Arrivals", "Best Sellers", "Top Rated", "Deals"],
    },
  ],
};

function Navbar() {
  const navigate = useNavigate();
  const { cartItems } = useCart();

  const [user, setUser] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);
  const [searchText, setSearchText] = useState("");

  const cartCount = useMemo(() => {
    return cartItems.reduce((total, item) => total + (item.qty || 1), 0);
  }, [cartItems]);

  useEffect(() => {
    const syncUser = () => {
      const storedUser = localStorage.getItem("user");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };

    syncUser();

    window.addEventListener("storage", syncUser);
    return () => window.removeEventListener("storage", syncUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  const handleSearch = (e) => {
  e.preventDefault();

  if (searchText.trim()) {
    navigate(`/products?search=${encodeURIComponent(searchText.trim())}`);
  } else {
    navigate("/products");
  }
};

  // const handleSearch = (e) => {
  //   e.preventDefault();
  //   navigate("/products");
  // };

  const isAdmin = user?.isAdmin || user?.role === "admin";

  return (
    <header className="site-header">
      <div className="top-strip">
        <div className="top-strip-inner">
          <span>Store Locator</span>
          <span>Help</span>
        </div>
      </div>

      <div className="main-header">
        <div className="main-header-inner">
          <div className="brand-side">
            <Link to="/" className="brand-logo">
              Shoes Hub
            </Link>
            <p className="brand-tagline">Premium footwear & lifestyle</p>
          </div>

          <form className="header-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="What are you looking for?"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button type="submit">⌕</button>
          </form>

          <div className="header-actions">
            <Link to="/" className="action-link">
              Home
            </Link>
            <Link to="/products" className="action-link">
              Products
            </Link>
            <Link to="/my-orders" className="action-link">
              My Orders
            </Link>

            {isAdmin && (
              <Link to="/admin/products" className="action-link">
                Admin
              </Link>
            )}

            <Link to="/cart" className="action-link cart-link">
              Cart
              <span className="cart-badge">{cartCount}</span>
            </Link>

            {user ? (
              <>
                <span className="user-name">
                  {user.name || user.username}
                  {isAdmin ? " (Admin)" : ""}
                </span>
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="login-btn">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>

      <nav
        className="category-nav"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="category-nav-inner">
          {Object.keys(megaMenuData).map((menu) => (
            <div
              className="nav-item-wrap"
              key={menu}
              onMouseEnter={() => setOpenMenu(menu)}
            >
              <button
                className={`category-link ${openMenu === menu ? "active" : ""}`}
                type="button"
              >
                {menu}
                <span className="arrow">⌄</span>
              </button>
            </div>
          ))}
        </div>

        {openMenu && (
          <div className="mega-menu">
            <div className="mega-menu-inner">
              {megaMenuData[openMenu].map((section) => (
                <div className="mega-column" key={section.title}>
                  <h4>{section.title}</h4>
                  {section.items.map((item) => (
                    <Link to="/products" key={item} className="mega-item">
                      {item}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;