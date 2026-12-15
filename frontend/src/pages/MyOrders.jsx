import { Link } from "react-router-dom";

function MyOrders() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div className="page">
      <h1 className="page-title">My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <p>No orders found yet.</p>
          <Link to="/products" className="details-btn">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="orders-wrapper">
          {orders
            .slice()
            .reverse()
            .map((order) => (
              <div className="order-card" key={order.id}>
                <div className="order-header">
                  <div>
                    <h3>Order ID: {order.id}</h3>
                    <p><strong>Date:</strong> {order.createdAt}</p>
                    <p><strong>Status:</strong> {order.status}</p>
                  </div>

                  <div className="order-total-box">
                    <h2>₹{order.total}</h2>
                  </div>
                </div>

                <div className="customer-box">
                  <h4>Customer Details</h4>
                  <p><strong>Name:</strong> {order.customer.name}</p>
                  <p><strong>Email:</strong> {order.customer.email}</p>
                  <p><strong>Phone:</strong> {order.customer.phone}</p>
                  <p><strong>Address:</strong> {order.customer.address}</p>
                </div>

                <div className="order-items">
                  <h4>Ordered Items</h4>

                  {order.items.map((item) => (
                    <div className="order-item" key={item._id}>
                      <div className="order-item-left">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="order-item-image"
                        />
                        <div>
                          <h5>{item.name}</h5>
                          <p>Brand: {item.brand}</p>
                          <p>Qty: {item.qty}</p>
                        </div>
                      </div>

                      <div className="order-item-right">
                        ₹{item.price * item.qty}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;