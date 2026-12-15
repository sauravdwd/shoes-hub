// import { Link } from "react-router-dom";
// import { useCart } from "../context/CartContext";

// function Cart() {
//   const {
//     cartItems,
//     increaseQty,
//     decreaseQty,
//     removeFromCart,
//     clearCart,
//     cartTotal,
//   } = useCart();

//   return (
//     <div className="page">
//       <h1 className="page-title">Your Cart</h1>

//       {cartItems.length === 0 ? (
//         <div>
//           <p>Your cart is empty.</p>
//           <Link to="/products" className="details-btn">
//             Continue Shopping
//           </Link>
//         </div>
//       ) : (
//         <>
//           <div className="cart-grid">
//             {cartItems.map((item) => (
//               <div className="cart-card" key={item._id}>
//                 <img src={item.image} alt={item.name} className="cart-image" />

//                 <div className="cart-info">
//                   <h3>{item.name}</h3>
//                   <p>Brand: {item.brand}</p>
//                   <p>Price: ₹{item.price}</p>
//                   <p>Subtotal: ₹{item.price * item.qty}</p>

//                   <div className="qty-box">
//                     <button onClick={() => decreaseQty(item._id)}>-</button>
//                     <span>{item.qty}</span>
//                     <button onClick={() => increaseQty(item._id)}>+</button>
//                   </div>

//                   <button
//                     className="remove-btn"
//                     onClick={() => removeFromCart(item._id)}
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="cart-summary">
//             <h2>Total: ₹{cartTotal}</h2>
//             <div className="cart-summary-buttons">
//               <button className="clear-btn" onClick={clearCart}>
//                 Clear Cart
//               </button>

//              <Link to="/checkout" className="checkout-btn checkout-link">
//                 Proceed to Checkout
//              </Link>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default Cart;

// import { Link, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import { useCart } from "../context/CartContext";

// function Cart() {
//   const navigate = useNavigate();
//   const [confirmCheckout, setConfirmCheckout] = useState(false);

//   const {
//     cartItems,
//     increaseQty,
//     decreaseQty,
//     removeFromCart,
//     clearCart,
//     cartTotal,
//   } = useCart();

//   const handleCheckout = () => {
//     if (!confirmCheckout) {
//       alert("Please check the checkbox before proceeding to checkout.");
//       return;
//     }

//     navigate("/checkout");
//   };

//   const handleClearCart = () => {
//     clearCart();
//     setConfirmCheckout(false);
//   };

//   return (
//     <div className="page">
//       <h1 className="page-title">Your Cart</h1>

//       {cartItems.length === 0 ? (
//         <div>
//           <p>Your cart is empty.</p>
//           <Link to="/products" className="details-btn">
//             Continue Shopping
//           </Link>
//         </div>
//       ) : (
//         <>
//           <div className="cart-grid">
//             {cartItems.map((item) => (
//               <div className="cart-card" key={item._id}>
//                 <img src={item.image} alt={item.name} className="cart-image" />

//                 <div className="cart-info">
//                   <h3>{item.name}</h3>
//                   <p>Brand: {item.brand}</p>
//                   <p>Price: ₹{item.price}</p>
//                   <p>Subtotal: ₹{item.price * item.qty}</p>

//                   <div className="qty-box">
//                     <button onClick={() => decreaseQty(item._id)}>-</button>
//                     <span>{item.qty}</span>
//                     <button onClick={() => increaseQty(item._id)}>+</button>
//                   </div>

//                   <button
//                     className="remove-btn"
//                     onClick={() => removeFromCart(item._id)}
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="cart-summary">
//             <h2>Total: ₹{cartTotal}</h2>

//             <div className="checkout-checkbox">
//               <label>
//                 <input
//                   type="checkbox"
//                   checked={confirmCheckout}
//                   onChange={(e) => setConfirmCheckout(e.target.checked)}
//                 />{" "}
//                 I agree to proceed to checkout
//               </label>
//             </div>

//             <div className="cart-summary-buttons">
//               <button className="clear-btn" onClick={handleClearCart}>
//                 Clear Cart
//               </button>

//               <button
//                 className="checkout-btn checkout-link"
//                 onClick={handleCheckout}
//                 disabled={!confirmCheckout}
//               >
//                 Proceed to Checkout
//               </button>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default Cart;

// import { Link, useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";
// import { useEffect, useState } from "react";

// function Cart() {
//   const navigate = useNavigate();

//   const {
//     cartItems,
//     increaseQty,
//     decreaseQty,
//     removeFromCart,
//     clearCart,
//   } = useCart();

//   const [selectedItems, setSelectedItems] = useState([]);

//   useEffect(() => {
//     setSelectedItems((prevSelected) =>
//       prevSelected.filter((id) =>
//         cartItems.some((item) => item._id === id)
//       )
//     );
//   }, [cartItems]);

//   const handleSelectItem = (id) => {
//     setSelectedItems((prevSelected) =>
//       prevSelected.includes(id)
//         ? prevSelected.filter((itemId) => itemId !== id)
//         : [...prevSelected, id]
//     );
//   };

//   const handleSelectAll = () => {
//     if (selectedItems.length === cartItems.length) {
//       setSelectedItems([]);
//     } else {
//       setSelectedItems(cartItems.map((item) => item._id));
//     }
//   };

//   const selectedCartItems = cartItems.filter((item) =>
//     selectedItems.includes(item._id)
//   );

//   const selectedTotal = selectedCartItems.reduce(
//     (total, item) => total + item.price * item.qty,
//     0
//   );

//   const handleCheckout = () => {
//     if (selectedCartItems.length === 0) {
//       alert("Please select at least one product for checkout.");
//       return;
//     }

//     localStorage.setItem(
//       "selectedCheckoutItems",
//       JSON.stringify(selectedCartItems)
//     );

//     navigate("/checkout");
//   };

//   return (
//     <div className="page">
//       <h1 className="page-title">Your Cart</h1>

//       {cartItems.length === 0 ? (
//         <div>
//           <p>Your cart is empty.</p>
//           <Link to="/products" className="details-btn">
//             Continue Shopping
//           </Link>
//         </div>
//       ) : (
//         <>
//           <div className="cart-select-all">
//             <label>
//               <input
//                 type="checkbox"
//                 checked={
//                   cartItems.length > 0 &&
//                   selectedItems.length === cartItems.length
//                 }
//                 onChange={handleSelectAll}
//               />{" "}
//               Select All
//             </label>
//           </div>

//           <div className="cart-grid">
//             {cartItems.map((item) => (
//               <div className="cart-card" key={item._id}>
//                 <div className="cart-checkbox">
//                   <input
//                     type="checkbox"
//                     checked={selectedItems.includes(item._id)}
//                     onChange={() => handleSelectItem(item._id)}
//                   />
//                 </div>

//                 <img src={item.image} alt={item.name} className="cart-image" />

//                 <div className="cart-info">
//                   <h3>{item.name}</h3>
//                   <p>Brand: {item.brand}</p>
//                   <p>Price: ₹{item.price}</p>
//                   <p>Subtotal: ₹{item.price * item.qty}</p>

//                   <div className="qty-box">
//                     <button onClick={() => decreaseQty(item._id)}>-</button>
//                     <span>{item.qty}</span>
//                     <button onClick={() => increaseQty(item._id)}>+</button>
//                   </div>

//                   <button
//                     className="remove-btn"
//                     onClick={() => removeFromCart(item._id)}
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="cart-summary">
//             <h2>Selected Items: {selectedCartItems.length}</h2>
//             <h2>Total: ₹{selectedTotal}</h2>

//             <div className="cart-summary-buttons">
//               <button className="clear-btn" onClick={clearCart}>
//                 Clear Cart
//               </button>

//               <button
//                 className="checkout-btn checkout-link"
//                 onClick={handleCheckout}
//               >
//                 Proceed to Checkout
//               </button>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default Cart;

import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
  } = useCart();

  const [selectedItems, setSelectedItems] = useState([]);

  useEffect(() => {
    setSelectedItems((prevSelected) =>
      prevSelected.filter((id) =>
        cartItems.some((item) => item._id === id)
      )
    );
  }, [cartItems]);

  const handleSelectItem = (id) => {
    setSelectedItems((prevSelected) =>
      prevSelected.includes(id)
        ? prevSelected.filter((itemId) => itemId !== id)
        : [...prevSelected, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedItems.length === cartItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cartItems.map((item) => item._id));
    }
  };

  const selectedCartItems = cartItems.filter((item) =>
    selectedItems.includes(item._id)
  );

  const selectedTotal = selectedCartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  // const handleCheckout = async () => {
  //   if (selectedCartItems.length === 0) {
  //     await Swal.fire({
  //       icon: "warning",
  //       title: "No Product Selected",
  //       text: "Please select at least one product for checkout.",
  //       confirmButtonColor: "#cf102d",
  //     });
  //     return;
  //   }

  //   const result = await Swal.fire({
  //     icon: "success",
  //     title: "Proceed to Checkout?",
  //     text: `You selected ${selectedCartItems.length} item(s) with total ₹${selectedTotal}`,
  //     showCancelButton: true,
  //     confirmButtonText: "Yes, Continue",
  //     cancelButtonText: "Cancel",
  //     confirmButtonColor: "#cf102d",
  //     cancelButtonColor: "#111",
  //   });

  //   if (result.isConfirmed) {
  //     localStorage.setItem(
  //       "selectedCheckoutItems",
  //       JSON.stringify(selectedCartItems)
  //     );

  //     navigate("/checkout");
  //   }
  // };

  const handleCheckout = async () => {
  if (selectedCartItems.length === 0) {
    await Swal.fire({
      icon: "warning",
      title: "No Product Selected",
      text: "Please select at least one product for checkout.",
      confirmButtonColor: "#cf102d",
    });
    return;
  }

  const result = await Swal.fire({
    icon: "question",
    title: "Proceed to Checkout?",
    text: `You selected ${selectedCartItems.length} item(s). Total: ₹${selectedTotal}`,
    showCancelButton: true,
    confirmButtonText: "Yes, Continue",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#cf102d",
    cancelButtonColor: "#111",
  });

  if (result.isConfirmed) {
    localStorage.setItem(
      "selectedCheckoutItems",
      JSON.stringify(selectedCartItems)
    );

    await Swal.fire({
      icon: "success",
      title: "Redirecting...",
      text: "Taking you to checkout page",
      timer: 1200,
      showConfirmButton: false,
      timerProgressBar: true,
    });

    navigate("/checkout");
  }
};

  const handleClearCart = async () => {
    const result = await Swal.fire({
      icon: "warning",
      title: "Clear Cart?",
      text: "All cart items will be removed.",
      showCancelButton: true,
      confirmButtonText: "Yes, Clear",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#cf102d",
      cancelButtonColor: "#111",
    });

    if (result.isConfirmed) {
      clearCart();
      setSelectedItems([]);

      Swal.fire({
        icon: "success",
        title: "Cart Cleared",
        text: "Your cart has been cleared successfully.",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/products" className="details-btn">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-select-all">
            <label>
              <input
                type="checkbox"
                checked={
                  cartItems.length > 0 &&
                  selectedItems.length === cartItems.length
                }
                onChange={handleSelectAll}
              />{" "}
              Select All
            </label>
          </div>

          <div className="cart-grid">
            {cartItems.map((item) => (
              <div className="cart-card" key={item._id}>
                <div className="cart-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item._id)}
                    onChange={() => handleSelectItem(item._id)}
                  />
                </div>

                <img src={item.image} alt={item.name} className="cart-image" />

                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p>Brand: {item.brand}</p>
                  <p>Price: ₹{item.price}</p>
                  <p>Subtotal: ₹{item.price * item.qty}</p>

                  <div className="qty-box">
                    <button onClick={() => decreaseQty(item._id)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => increaseQty(item._id)}>+</button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Selected Items: {selectedCartItems.length}</h2>
            <h2>Total: ₹{selectedTotal}</h2>

            <div className="cart-summary-buttons">
              <button className="clear-btn" onClick={handleClearCart}>
                Clear Cart
              </button>

              <button
                className="checkout-btn checkout-link"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;