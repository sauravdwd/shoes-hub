// import { Link } from "react-router-dom";
// import "./Home.css";

// function Home() {
//   return (
//     <div className="home-page">
//       <section className="redtape-style-hero">
//         <div className="hero-left">
//           <span className="hero-badge">New Collection 2026</span>
//           <h1>Premium Shoes & Fashion For Everyday Style</h1>
//           <p>
//             Explore sneakers, sports shoes, casual wear, and trending
//             accessories with a clean premium shopping experience.
//           </p>

//           <div className="hero-buttons">
//             <Link to="/products" className="hero-dark-btn">
//               Shop Now
//             </Link>
//             <Link to="/my-orders" className="hero-light-btn">
//               My Orders
//             </Link>
//           </div>
//         </div>

//         <div className="hero-right">
//           <img
//             src="https://mynicefootwear.com/wp-content/uploads/2024/09/RSO3624_2_jpg_fa01870e-3a51-43d1-85bd-233d58e309fe.webp"
//             alt="shoe banner"
//           />
//         </div>
//       </section>

//       <section className="home-categories">
//         <div className="category-box">
//           <h3>Men Collection</h3>
//           <p>Running, sneakers, casuals and daily essentials.</p>
//           <Link to="/products">Explore</Link>
//         </div>

//         <div className="category-box">
//           <h3>Women Collection</h3>
//           <p>Fresh styles with comfort and modern design.</p>
//           <Link to="/products">Explore</Link>
//         </div>

//         <div className="category-box">
//           <h3>Accessories</h3>
//           <p>Socks, bags, caps and shoe-care products.</p>
//           <Link to="/products">Explore</Link>
//         </div>

//         <div className="category-box">
//           <h3>Sports Zone</h3>
//           <p>Performance-first shoes for training and active wear.</p>
//           <Link to="/products">Explore</Link>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Home;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products added by admin
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/products"
        );

        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        const data = await response.json();

        setProducts(data);
      } catch (err) {
        console.error("Product fetch error:", err);
        setError("Unable to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="home-page">

      {/* ================= HERO SECTION ================= */}

      <section className="redtape-style-hero">

        {/* LEFT SIDE */}
        <div className="hero-left">

          <span className="hero-badge">
            New Collection 2026
          </span>

          <h1>
            Premium Shoes &<br />
            Fashion For<br />
            Everyday Style
          </h1>

          <p>
            Explore sneakers, sports shoes, casual wear, and
            trending accessories with a clean premium shopping
            experience.
          </p>

          <div className="hero-buttons">

            <Link
              to="/products"
              className="hero-dark-btn"
            >
              Shop Now
            </Link>

            <Link
              to="/products"
              className="hero-light-btn"
            >
              Explore Collection
            </Link>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="hero-right">

          {products.length > 0 ? (
            <img
              src={products[0].image}
              alt={products[0].name}
            />
          ) : (
            <div
              style={{
                height: "470px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#777",
              }}
            >
              No product image
            </div>
          )}

        </div>

      </section>


      {/* ================= CATEGORIES ================= */}

      <section className="home-categories">

        <div className="category-box">
          <h3>Men</h3>

          <p>
            Discover premium men's shoes, sneakers
            and everyday footwear.
          </p>

          <Link to="/products">
            Shop Men →
          </Link>
        </div>


        <div className="category-box">
          <h3>Women</h3>

          <p>
            Explore stylish footwear designed for
            comfort and everyday fashion.
          </p>

          <Link to="/products">
            Shop Women →
          </Link>
        </div>


        <div className="category-box">
          <h3>Accessories</h3>

          <p>
            Complete your look with our collection
            of trending accessories.
          </p>

          <Link to="/products">
            Shop Accessories →
          </Link>
        </div>


        <div className="category-box">
          <h3>Sports</h3>

          <p>
            Performance shoes made for running,
            training and sports.
          </p>

          <Link to="/products">
            Shop Sports →
          </Link>
        </div>

      </section>


      {/* ================= PRODUCTS ================= */}

      <section className="home-products">

        <div className="home-products-header">

          <h2>
            Latest Collection
          </h2>

          <Link to="/products">
            View All →
          </Link>

        </div>


        {/* Loading */}
        {loading && (
          <p className="home-products-loading">
            Loading products...
          </p>
        )}


        {/* Error */}
        {error && (
          <p className="home-products-error">
            {error}
          </p>
        )}


        {/* No products */}
        {!loading &&
          !error &&
          products.length === 0 && (
            <p className="home-products-loading">
              No products available.
            </p>
          )}


        {/* Product cards */}
        {!loading &&
          !error &&
          products.length > 0 && (

            <div className="home-product-grid">

              {products.map((product) => (

                <div
                  className="home-product-card"
                  key={product._id}
                >

                  {/* Product Image */}
                  <Link
                    to={`/products/${product._id}`}
                  >
                    <div className="home-product-image">

                      <img
                        src={product.image}
                        alt={product.name}
                      />

                    </div>
                  </Link>


                  {/* Product Information */}
                  <div className="home-product-info">

                    <p className="home-product-brand">
                      {product.brand}
                    </p>

                    <h3>
                      {product.name}
                    </h3>

                    <p className="home-product-price">
                      ₹{product.price}
                    </p>

                    <Link
                      to={`/products/${product._id}`}
                      className="home-product-btn"
                    >
                      View Product
                    </Link>

                  </div>

                </div>

              ))}

            </div>

          )}

      </section>

    </div>
  );
}

export default Home;