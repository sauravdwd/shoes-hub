import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");

  const fetchProducts = async () => {
    try {
      const { data } = await API.get("/products");
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
      alert("Product deleted successfully");
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete product");
    }
  };

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map((item) => item.category).filter(Boolean))];
    return ["All", ...uniqueCategories];
  }, [products]);

  const brands = useMemo(() => {
    const uniqueBrands = [...new Set(products.map((item) => item.brand).filter(Boolean))];
    return ["All", ...uniqueBrands];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;

      const matchesBrand =
        selectedBrand === "All" || item.brand === selectedBrand;

      return matchesSearch && matchesCategory && matchesBrand;
    });
  }, [products, searchTerm, selectedCategory, selectedBrand]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedBrand("All");
  };

  return (
    <div className="page">
      <div className="admin-header">
        <h1 className="page-title">Manage Products</h1>
        <Link to="/admin/products/new" className="details-btn">
          + Add Product
        </Link>
      </div>

      <div className="admin-filter-bar">
        <input
          type="text"
          placeholder="Search by name, brand, category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="admin-search"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="admin-select"
        >
          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="admin-select"
        >
          {brands.map((brand, index) => (
            <option key={index} value={brand}>
              {brand}
            </option>
          ))}
        </select>

        <button className="clear-filter-btn" onClick={clearFilters}>
          Clear
        </button>
      </div>

      <p className="admin-result-text">
        Showing {filteredProducts.length} of {products.length} products
      </p>

      {filteredProducts.length === 0 ? (
        <p>No matching products found.</p>
      ) : (
        <div className="admin-product-list">
          {filteredProducts.map((item) => (
            <div className="admin-product-card" key={item._id}>
              <img
                src={item.image}
                alt={item.name}
                className="admin-product-image"
              />

              <div className="admin-product-info">
                <h3>{item.name}</h3>
                <p><strong>Brand:</strong> {item.brand}</p>
                <p><strong>Category:</strong> {item.category}</p>
                <p><strong>Price:</strong> ₹{item.price}</p>
                <p><strong>Stock:</strong> {item.countInStock}</p>

                <div className="admin-actions">
                  <Link
                    to={`/admin/products/edit/${item._id}`}
                    className="edit-btn"
                  >
                    Edit
                  </Link>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminProducts;