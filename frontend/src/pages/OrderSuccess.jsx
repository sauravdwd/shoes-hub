// import { Link } from "react-router-dom";

// function OrderSuccess() {
//   const lastOrder = JSON.parse(localStorage.getItem("lastOrder"));

//   if (!lastOrder) {
//     return (
//       <div className="page">
//         <h1>No recent order found</h1>
//         <Link to="/products" className="details-btn">
//           Go Shopping
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="page">
//       <div className="success-card">
//         <h1>Order Placed Successfully 🎉</h1>
//         <p>Your order has been placed successfully.</p>

//         <div className="success-details">
//           <p><strong>Order ID:</strong> {lastOrder.id}</p>
//           <p><strong>Name:</strong> {lastOrder.customer.name}</p>
//           <p><strong>Email:</strong> {lastOrder.customer.email}</p>
//           <p><strong>Phone:</strong> {lastOrder.customer.phone}</p>
//           <p><strong>Address:</strong> {lastOrder.customer.address}</p>
//           <p><strong>Date:</strong> {lastOrder.createdAt}</p>
//           <p><strong>Status:</strong> {lastOrder.status}</p>
//           <h2>Total Paid: ₹{lastOrder.total}</h2>
//         </div>

//         <Link to="/products" className="details-btn">
//           Continue Shopping
//         </Link>
//       </div>
//     </div>
//   );
// }

// export default OrderSuccess;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import "./OrderSuccess.css";

function OrderSuccess() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const savedOrder = JSON.parse(localStorage.getItem("lastOrder"));
    setOrder(savedOrder);

    if (savedOrder) {
      Swal.fire({
        icon: "success",
        title: "Order Placed Successfully!",
        text: "Your payment was successful and your order has been confirmed.",
        confirmButtonColor: "#cf102d",
        timer: 2200,
        timerProgressBar: true,
      });
    }
  }, []);

  if (!order) {
    return (
      <div className="success-page">
        <div className="success-card">
          <h1>Order not found</h1>
          <p>No recent order details available.</p>
          <Link to="/products" className="success-btn primary-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h1>Order Successfully Placed</h1>
        <p className="success-subtitle">
          Thank you for shopping with Shoes Hub. Your order is confirmed.
        </p>

        <div className="success-details">
          <div className="detail-row">
            <span>Order ID</span>
            <strong>#{order.id}</strong>
          </div>

          <div className="detail-row">
            <span>Status</span>
            <strong>{order.status}</strong>
          </div>

          <div className="detail-row">
            <span>Date</span>
            <strong>{order.createdAt}</strong>
          </div>

          <div className="detail-row">
            <span>Total Amount</span>
            <strong>₹{order.total}</strong>
          </div>

          {order.paymentId && (
            <div className="detail-row">
              <span>Payment ID</span>
              <strong>{order.paymentId}</strong>
            </div>
          )}
        </div>

        <div className="ordered-items">
          <h3>Ordered Items</h3>

          {order.items?.map((item) => (
            <div className="ordered-item" key={item._id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <p>Brand: {item.brand}</p>
                <p>Qty: {item.qty}</p>
              </div>
              <strong>₹{item.price * item.qty}</strong>
            </div>
          ))}
        </div>

        <div className="success-actions">
          <Link to="/products" className="success-btn primary-btn">
            Continue Shopping
          </Link>

          <Link to="/my-orders" className="success-btn secondary-btn">
            View My Orders
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;