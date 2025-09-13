import { useSelector } from "react-redux";
import { useState } from "react";

export default function Checkout() {
  const items = useSelector((state) => state.cartslice.items);

  // Calculate total bill
  const totalBill = items.reduce(
    (acc, item) => acc + (item.defaultPrice / 100) * (item.quantity || 1), // Assuming quantity field exists
    0
  );

  return (
    <div className="max-w-4xl mx-auto my-6 p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Checkout</h1>
      
      {items.length === 0 ? (
        <p className="text-center text-gray-500">Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center p-4 bg-gray-100 rounded-xl shadow-md"
            >
              {/* Image and Name */}
              <div className="flex items-center space-x-4">
                <img
                  className="w-24 h-24 object-cover rounded-xl"
                  src={`https://media-assets.swiggy.com/swiggy/image/upload/${item.imageId}`}
                  alt={item.name}
                />
                <div>
                  <h2 className="font-semibold text-lg">{item.name}</h2>
                  <p className="text-gray-600">Quantity: {item.quantity || 1}</p>
                </div>
              </div>

              {/* Price */}
              <div className="font-bold text-lg">
                ₹{((item.defaultPrice / 100) * (item.quantity || 1)).toFixed(2)}
              </div>
            </div>
          ))}

          {/* Total Bill */}
          <div className="flex justify-end mt-6 p-4 bg-gray-200 rounded-xl font-bold text-xl">
            Total: ₹{totalBill.toFixed(2)}
          </div>
        </div>
      )}
    </div>
  );
}
