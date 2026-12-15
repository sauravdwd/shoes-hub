import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import API from "../services/api";

function AdminProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    category: "",
    price: "",
    description: "",
    countInStock: "",
    existingImage: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (isEditMode) {
      const fetchProduct = async () => {
        try {
          const { data } = await API.get(`/products/${id}`);
          setFormData({
            name: data.name || "",
            brand: data.brand || "",
            category: data.category || "",
            price: data.price || "",
            description: data.description || "",
            countInStock: data.countInStock || "",
            existingImage: data.image || "",
          });
          setPreview(data.image || "");
        } catch (error) {
          console.error("Error fetching product:", error);
        }
      };

      fetchProduct();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const submitData = new FormData();
      submitData.append("name", formData.name);
      submitData.append("brand", formData.brand);
      submitData.append("category", formData.category);
      submitData.append("price", formData.price);
      submitData.append("description", formData.description);
      submitData.append("countInStock", formData.countInStock);
      submitData.append("existingImage", formData.existingImage);

      if (imageFile) {
        submitData.append("image", imageFile);
      }

      if (isEditMode) {
        await API.put(`/products/${id}`, submitData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        alert("Product updated successfully");
      } else {
        if (!imageFile) {
          alert("Please select an image");
          return;
        }

        await API.post("/products", submitData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        alert("Product added successfully");
      }

      navigate("/admin/products");
    } catch (error) {
      console.error("Form submit error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="page">
      <Link to="/admin/products" className="back-btn">
        ← Back to Manage Products
      </Link>

      <div className="admin-form-wrapper">
        <h1 className="page-title">
          {isEditMode ? "Edit Product" : "Add New Product"}
        </h1>

        <form className="admin-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="brand"
            placeholder="Brand"
            value={formData.brand}
            onChange={handleChange}
            required
          />

         <select
  name="category"
  value={formData.category}
  onChange={handleChange}
  required
>
  <option value="">Select Category</option>
  <option value="Men">Men</option>
  <option value="Women">Women</option>
  <option value="Sports">Sports</option>
  <option value="Casual">Casual</option>
  <option value="Kids">Kids</option>
  <option value="Sneakers">Sneakers</option>
</select>

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            rows="5"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="countInStock"
            placeholder="Stock Quantity"
            value={formData.countInStock}
            onChange={handleChange}
            required
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />

          {preview && (
            <div className="image-preview-box">
              <img src={preview} alt="Preview" className="image-preview" />
            </div>
          )}

          <button type="submit" className="place-order-btn">
            {isEditMode ? "Update Product" : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminProductForm;