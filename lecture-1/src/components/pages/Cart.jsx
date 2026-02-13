import React from "react";

function Cart({ cart, setCart }) {

  // Remove Item
  const removeItem = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  // Total Price
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // Checkout
  const checkoutHandler = () => {
    alert("Checkout Successful ✅");
    setCart([]);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">

      <h1 className="text-3xl font-bold mb-6 text-center">
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          Your cart is empty 😔
        </p>
      ) : (
        <>
          {/* Cart Items */}
          <div className="space-y-4">

            {cart.map((item, index) => (
              <div
                key={index}
                className="border p-4 rounded flex items-center justify-between"
              >

                <div className="flex items-center gap-4">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />

                  <div>
                    <h2 className="font-semibold">
                      {item.name}
                    </h2>
                    <p>₹ {item.price}</p>
                  </div>

                </div>

                <button
                  onClick={() => removeItem(index)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Remove
                </button>

              </div>
            ))}

          </div>

          {/* Total & Checkout */}
          <div className="mt-6 border-t pt-4 flex justify-between items-center">

            <h2 className="text-xl font-bold">
              Total: ₹ {total}
            </h2>

            <button
              onClick={checkoutHandler}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
              Checkout
            </button>

          </div>
        </>
      )}

    </div>
  );
}

export default Cart;