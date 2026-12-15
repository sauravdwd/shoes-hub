import "./Products.css";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import API from "../services/api";
import { useCart } from "../context/CartContext";

function Products() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useCart();

  const searchParams = new URLSearchParams(location.search);
  const searchFromUrl = searchParams.get("search") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState(searchFromUrl);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    setSearchTerm(searchFromUrl);
  }, [searchFromUrl]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await API.get("/products");
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    return [...new Set(products.map((item) => item.category).filter(Boolean))];
  }, [products]);

  const brands = useMemo(() => {
    return [...new Set(products.map((item) => item.brand).filter(Boolean))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let updatedProducts = [...products];

    if (searchTerm.trim()) {
      updatedProducts = updatedProducts.filter((item) =>
        `${item.name} ${item.brand} ${item.category} ${item.description}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      updatedProducts = updatedProducts.filter(
        (item) => item.category === selectedCategory
      );
    }

    if (selectedBrand) {
      updatedProducts = updatedProducts.filter(
        (item) => item.brand === selectedBrand
      );
    }

    if (minPrice) {
      updatedProducts = updatedProducts.filter(
        (item) => Number(item.price) >= Number(minPrice)
      );
    }

    if (maxPrice) {
      updatedProducts = updatedProducts.filter(
        (item) => Number(item.price) <= Number(maxPrice)
      );
    }

    if (sortBy === "price-low") {
      updatedProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      updatedProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
      updatedProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      updatedProducts.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "newest") {
      updatedProducts.sort(
        (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
    }

    return updatedProducts;
  }, [
    products,
    searchTerm,
    selectedCategory,
    selectedBrand,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  const handleAddToCart = (product) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first to add product to cart.");
      navigate("/login");
      return;
    }

    addToCart(product);
    alert("Product added to cart successfully.");
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setSelectedBrand("");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("");
    navigate("/products");
  };

  if (loading) {
    return (
      <div className="page">
        <h2>Loading products...</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="page-title">Our Products</h1>

      <div className="products-toolbar">
        <div className="products-search-box">
          <input
            type="text"
            placeholder="Search shoes, brand, category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="products-sort-box">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="">Sort By</option>
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
          </select>
        </div>
      </div>

      <div className="products-layout">
        <aside className="filters-sidebar">
          <h3>Filters</h3>

          <div className="filter-group">
            <label>Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((category, index) => (
                <option key={index} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Brand</label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              <option value="">All Brands</option>
              {brands.map((brand, index) => (
                <option key={index} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Min Price</label>
            <input
              type="number"
              placeholder="Min price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label>Max Price</label>
            <input
              type="number"
              placeholder="Max price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>

          <button className="clear-filter-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        </aside>

        <div className="products-content">
          <p className="results-count">
            Showing {filteredProducts.length} product
            {filteredProducts.length !== 1 ? "s" : ""}
          </p>

          <div className="product-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div className="product-card" key={product._id}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />

                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p>{product.brand}</p>
                    <p>{product.category}</p>
                    <h4>₹{product.price}</h4>

                    <div className="product-actions">
                      <Link
                        to={`/product/${product._id}`}
                        className="details-btn"
                      >
                        View Details
                      </Link>

                      <button
                        className="cart-btn"
                        onClick={() => handleAddToCart(product)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-products-box">
                <h3>No products found</h3>
                <p>Try changing search, filters, or sorting.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;