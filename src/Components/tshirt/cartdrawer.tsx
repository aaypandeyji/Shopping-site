import React from "react";
import { FiTrash2 } from "react-icons/fi";
import { useCartStore, type CartItem } from "../../store/cartstore";

// Helper to clean ₹ and commas
const parsePrice = (price: string | number): number => {
  if (typeof price === "number") return price;
  return parseFloat(price.replace(/$|,/g, "")) || 0;
};

type CartDrawerProps = {
  cartItems: CartItem[];
};

const CartDrawer: React.FC<CartDrawerProps> = () => {
  const {
    cartItems: storeCartItems,
    handleDecrement,
    handleIncrement,
    handleDelete,
  } = useCartStore();

  const subtotal = storeCartItems.reduce(
    (total, product) =>
      total + parsePrice(product.Product_price) * (product.quantity || 1),
    0
  );

  const gst = subtotal * 0.18;
  const finalTotal = subtotal + gst;

  function handleMinus (product: any) {
    console.log(product.quantity);

    if(product.quantity === 1){
      handleDelete(product.id);
    } else {
      handleDecrement(product.id)
      console.log(product.quantity);
    }
  }

  return (
    <div className="p-2 pb-4 space-y-4 max-w-lg mx-auto text-gray-800 flex flex-col h-[630px]">
      {/* Main content wrapper */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Product list section */}
        <div className="overflow-y-auto scrollbar-thin scrollbar-thumb-gray-500 flex-1">
          {storeCartItems.length === 0 ? (
            <p className="text-gray-500 text-center">Your cart is empty.</p>
          ) : (
            <ul className="space-y-4">
              {storeCartItems.map((product) => (
                <li
                  key={product.id}
                  className="relative grid grid-cols-12 items-center border-b pb-4 gap-2"
                >
                  {/* Product Info */}
                  <div className="col-span-7 flex items-start gap-4">
                    <img
                      src={product.thumbnail}
                      alt="T-shirt"
                      className="w-16 rounded-md object-cover"
                    />
                    <div>
                      <span className="text-black font-semibold block">
                        {product.Product_title}
                      </span>
                      {product.Product_discountPercentage && (
                        <span className="text-sm text-gray-500 block mb-2">
                          Discount: {product.Product_discountPercentage}
                        </span>
                      )}
                      {product.returnPolicy && (
                        <span className="text-sm text-gray-500 block mb-2">
                          {product.returnPolicy}
                        </span>
                      )}
                      {product.rating && (
                        <span className="text-sm text-white bg-green-600 p-1 rounded-md mb-2">
                          Rating: ★ {product.rating}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Price + Controls */}
                  <div className="col-span-4 flex flex-col items-end">
                    <div className="text-sm font-bold mb-2 mr-6">
                      ${parsePrice(product.Product_price)}
                    </div>
                    <div className="flex justify-between items-center w-24">
                      <button
                        className="px-3 py-1 border rounded hover:bg-gray-200 transition"
                        onClick={() => handleMinus(product)}
                      >
                        -
                      </button>
                      <span className="font-bold">{product.quantity}</span>
                      <button
                        className="px-3 py-1 border rounded hover:bg-gray-200 transition"
                        onClick={() => handleIncrement(product.id)}
                        disabled={product.quantity >= 10}
                      >
                        +
                      </button>
                      
                      {/* Delete */}
                      <button
                        className="absolute right-0  text-red-500 hover:text-red-700"
                        onClick={() => handleDelete(product.id)}
                      >
                        <FiTrash2 size={20} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Total section */}
      <div className="border-t pt-4 space-y-2">
        {storeCartItems.length > 0 ? (
          <>
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>GST (18%)</span>
              <span>${gst.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </>
        ) : (
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>$0</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
