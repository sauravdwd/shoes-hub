import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { removeFromCart } = useCart();
  const navigate = useNavigate();

  const [checkoutItems, setCheckoutItems] = useState([]);
  const [checkoutTotal, setCheckoutTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    const selectedItems =
      JSON.parse(localStorage.getItem("selectedCheckoutItems")) || [];

    setCheckoutItems(selectedItems);

    const total = selectedItems.reduce((sum, item) => {
      return sum + item.price * item.qty;
    }, 0);

    setCheckoutTotal(total);
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayAndPlaceOrder = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.address
    ) {
      setError("Please fill all fields.");
      return;
    }

    if (checkoutItems.length === 0) {
      setError("Please select at least one item for checkout.");
      return;
    }

    setLoading(true);

    const scriptLoaded = await loadRazorpayScript();

    if (!scriptLoaded) {
      setError("Razorpay SDK failed to load.");
      setLoading(false);
      return;
    }

    try {
      const orderRes = await fetch("http://localhost:5000/api/payment/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: checkoutTotal,
        }),
      });

      const orderData = await orderRes.json();

      if (!orderData.success) {
        setError(orderData.message || "Unable to create payment order.");
        setLoading(false);
        return;
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "Shoes Hub",
        description: "Order Payment",
        order_id: orderData.order.id,
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        notes: {
          address: formData.address,
        },
        theme: {
          color: "#111111",
        },
        handler: async function (response) {
          try {
            const verifyRes = await fetch("http://localhost:5000/api/payment/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();

            if (!verifyData.success) {
              alert("Payment verification failed.");
              setLoading(false);
              return;
            }

            const newOrder = {
              id: Date.now(),
              customer: formData,
              items: checkoutItems,
              total: checkoutTotal,
              createdAt: new Date().toLocaleString(),
              status: "Paid",
              paymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
            };

            const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
            localStorage.setItem("orders", JSON.stringify([...existingOrders, newOrder]));
            localStorage.setItem("lastOrder", JSON.stringify(newOrder));

            checkoutItems.forEach((item) => {
              removeFromCart(item._id);
            });

            localStorage.removeItem("selectedCheckoutItems");
            setLoading(false);
            navigate("/order-success");
          } catch (err) {
            console.error(err);
            setLoading(false);
            alert("Payment successful but verification failed.");
          }
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
            console.log("Razorpay popup closed");
          },
        },
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", function (response) {
        console.error("Payment failed:", response.error);
        alert("Payment failed. Please try again.");
        setLoading(false);
      });

      rzp.open();
    } catch (err) {
      console.error(err);
      setError("Something went wrong while starting payment.");
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Checkout</h1>

      {checkoutItems.length === 0 ? (
        <div className="empty-checkout">
          <p>No items selected for checkout.</p>
          <Link to="/cart" className="details-btn">
            Back to Cart
          </Link>
        </div>
      ) : (
        <div className="checkout-grid">
          <form className="checkout-form" onSubmit={handlePayAndPlaceOrder}>
            <h2>Shipping Details</h2>

            {error && <p className="error-text">{error}</p>}

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />

            <textarea
              name="address"
              placeholder="Full Address"
              rows="5"
              value={formData.address}
              onChange={handleChange}
            />

            <button type="submit" className="place-order-btn" disabled={loading}>
              {loading ? "Processing..." : "Pay & Place Order"}
            </button>
          </form>

          <div className="order-summary">
            <h2>Order Summary</h2>

            {checkoutItems.map((item) => (
              <div className="summary-item" key={item._id}>
                <div>
                  <h4>{item.name}</h4>
                  <p>Qty: {item.qty}</p>
                </div>
                <p>₹{item.price * item.qty}</p>
              </div>
            ))}

            <hr />

            <h3>Total: ₹{checkoutTotal}</h3>
          </div>
        </div>
      )}
    </div>
  );
}

export default Checkout;