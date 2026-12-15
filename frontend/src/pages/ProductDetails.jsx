// import { useEffect, useState } from "react";
// import { useParams, Link, useNavigate } from "react-router-dom";
// import API from "../services/api";
// import { useCart } from "../context/CartContext";
// import Swal from "sweetalert2";

// function ProductDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { addToCart } = useCart();

//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const { data } = await API.get(`/products/${id}`);
//         setProduct(data);
//       } catch (error) {
//         console.error("Error fetching product details:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProduct();
//   }, [id]);

//   if (loading) {
//     return (
//       <div className="page">
//         <h2>Loading...</h2>
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="page">
//         <h2>Product not found</h2>
//         <Link to="/products" className="back-btn">
//           Back to Products
//         </Link>
//       </div>
//     );
//   }



// const handleAddToCart = async () => {
//   const user = JSON.parse(localStorage.getItem("user"));

//   if (!user) {
//     await Swal.fire({
//       icon: "warning",
//       title: "Login Required",
//       text: "Please login first to add product to cart.",
//       confirmButtonText: "Go to Login",
//     });

//     navigate("/login");
//     return;
//   }

//   addToCart(product);

//   await Swal.fire({
//     icon: "success",
//     title: "Added to Cart",
//     text: "Product added successfully.",
//     confirmButtonText: "OK",
//   });

//   navigate("/cart");
// };

//   // const handleAddToCart = () => {
//   //   const user = JSON.parse(localStorage.getItem("user"));

//   //   if (!user) {
//   //     alert("Please login first to add product to cart.");
//   //     navigate("/login");
//   //     return;
//   //   }

//   //   addToCart(product);
//   //   alert("Product added to cart successfully.");
//   // };

//   return (
//     <div className="page">
//       <Link to="/products" className="back-btn">
//         ← Back to Products
//       </Link>

//       <div className="details-card">
//         <div className="details-image-box">
//           <img
//             src={product.image}
//             alt={product.name}
//             className="details-image"
//           />
//         </div>

//         <div className="details-info">
//           <h1>{product.name}</h1>
//           <p><strong>Brand:</strong> {product.brand}</p>
//           <p><strong>Category:</strong> {product.category}</p>
//           <p><strong>Description:</strong> {product.description}</p>
//           <p><strong>Stock:</strong> {product.countInStock}</p>
//           <h2 className="details-price">₹{product.price}</h2>

//           <button className="cart-btn" onClick={handleAddToCart}>
//             Add to Cart
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductDetails;

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `http://localhost:5000/api/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();

        setProduct(data);
      } catch (err) {
        console.error("Product details error:", err);
        setError(err.message || "Unable to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);

    alert("Product added to cart");
  };

  if (loading) {
    return (
      <div className="product-details-page">
        <p className="product-details-loading">
          Loading product...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-details-page">
        <p className="product-details-error">
          {error}
        </p>

        <Link to="/products" className="back-products-btn">
          Back to Products
        </Link>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="product-details-page">

      <div className="product-details-container">

        {/* Product Image */}
        <div className="product-details-image-box">

          <img
            src={product.image}
            alt={product.name}
            className="product-details-image"
          />

        </div>


        {/* Product Information */}
        <div className="product-details-info">

          <p className="product-details-brand">
            {product.brand}
          </p>

          <h1>
            {product.name}
          </h1>

          <p className="product-details-category">
            Category: {product.category}
          </p>

          <p className="product-details-price">
            ₹{product.price}
          </p>

          <div className="product-details-divider"></div>

          <h3>
            Description
          </h3>

          <p className="product-details-description">
            {product.description || "No description available."}
          </p>

          <p className="product-stock">
            {product.countInStock > 0
              ? `In Stock: ${product.countInStock}`
              : "Out of Stock"}
          </p>


          <div className="product-details-actions">

            {product.countInStock > 0 ? (
              <button
                className="add-to-cart-details-btn"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
            ) : (
              <button
                className="add-to-cart-details-btn disabled"
                disabled
              >
                Out of Stock
              </button>
            )}

            <Link
              to="/products"
              className="back-products-btn"
            >
              Back to Products
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;