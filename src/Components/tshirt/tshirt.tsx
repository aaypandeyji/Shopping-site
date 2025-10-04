import axios from "axios";
import React, { useEffect, useState, useRef } from "react";
import {
  useCartStore,
  type CartItem,
  type Product,
} from "../../store/cartstore";

const Tshirt: React.FC = () => {
  const { cartItems, setCartItems } = useCartStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const modalRef = useRef<HTMLDivElement>(null); // Ref for the modal content

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("https://dummyjson.com/products");
        console.log(response.data);

        const products = response.data.products.map((product: any) => ({
          id: product.id,
          Product_name: product.title,
          description: product.description,
          category: product.category,
          Product_price: product.price,
          Product_discountPercentage: product.discountPercentage,
          rating: product.rating,
          stock: product.stock,
          quantity: product.minimumOrderQuantity,
          brand: product.brand,
          Product_url: product.images,
          warrantyInformation: product.warrantyInformation,
          shippingInformation: product.shippingInformation,
          availabilityStatus: product.availabilityStatus,
          returnPolicy: product.returnPolicy,
          thumbnail: product.thumbnail,
        }));

        setProducts(products);
      } catch (error) {
        console.log("Error fetching products:", error);
      }
    };
    fetchData();
  }, []);
 
  const handleAddToCart = (productId: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) {
      alert("Product not found");
      return;
    }

    const newCartItem: CartItem = {
      id: `${product.id}`,
      Product_title: product.Product_name,
      Product_price: product.Product_price,
      quantity: 1,
      Product_url: product.Product_url,
      Product_discountPercentage: product.Product_discountPercentage,
      description: product.description,
      category: product.category,
      rating: product.rating,
      stock: product.stock,
      brand: product.brand,
      warrantyInformation: product.warrantyInformation,
      shippingInformation: product.shippingInformation,
      availabilityStatus: product.availabilityStatus,
      returnPolicy: product.returnPolicy,
      thumbnail: product.thumbnail,
    };

    // Check if the product is already in the cart
    const exists = cartItems.find((item) => item.id === newCartItem.id);

    if (exists) {
      setCartItems(
        cartItems.map((item) =>
          item.id === newCartItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, newCartItem]);
    }
  };

  // View button 
  const handleViewMore = (product: Product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  // Close button X
  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedProduct(null);
  };

  const handleOutsideClick = (e: React.MouseEvent) => {
    // If the click is outside the modal, close the modal
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      handleCloseModal();
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 pt-20 pb-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-gray-50 shadow-lg rounded-lg overflow-hidden"
        >
          <img
            src={product.Product_url[0]}
            alt="T-shirt"
            className="w-full object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold text-gray-800">
              {product.Product_name}
            </h3>
            <p className="text-lg font-bold text-gray-600 my-2">
              ${product.Product_price.toFixed(2)}
            </p>
            {product.rating && (
              <p className="text-sm text-white bg-green-600 p-1 ml-80 inline-block rounded-md font-medium">
                Rating: ★ {product.rating}
              </p>
            )}
            <span className="flex">
              <button
                className=" text-gray-400 hover:text-gray-900 underline underline-offset-2"
                onClick={() => handleViewMore(product)}
              >
                View more...
              </button>
            </span>

            <div className="mt-4 flex justify-center">
              <button
                onClick={() => handleAddToCart(product.id)}
                className="px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Modal */}
      {modalVisible && selectedProduct && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
          onClick={handleOutsideClick}
        >
          <div
            ref={modalRef}
            className="bg-white p-6 rounded-lg w-4/5 sm:w-1/2 max-h-[80vh] overflow-auto relative"
          >
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-xl text-gray-600 hover:text-gray-800"
            >
              &times;
            </button>

            <h2 className="text-2xl font-semibold text-gray-800">
              {selectedProduct.Product_name}
            </h2>
            <img
              src={selectedProduct.Product_url[0]}
              alt="Product"
              className="w-full object-cover mt-4"
            />
            <p className="text-lg font-bold text-gray-600 my-2">
              ${selectedProduct.Product_price.toFixed(2)}
            </p>
            {selectedProduct.rating && (
              <p className="text-sm text-white bg-green-600 p-1 ml-80 inline-block rounded-md font-medium">
                Rating: ★ {selectedProduct.rating}
              </p>
            )}
            <p className="text-sm text-gray-500 my-4">{selectedProduct.description}</p>
            <p className="text-sm text-gray-500 my-2">
              <strong>Brand:</strong> {selectedProduct.brand}
            </p>
            <p className="text-sm text-gray-500 my-2">
              <strong>Category:</strong> {selectedProduct.category}
            </p>
            <p className="text-sm text-gray-500 my-2">
              <strong>Stock:</strong> {selectedProduct.availabilityStatus}
            </p>
            <p className="text-sm text-gray-500 my-2">
              <strong>Warranty:</strong> {selectedProduct.warrantyInformation}
            </p>
            <p className="text-sm text-gray-500 my-2">
              <strong>Shipping Info:</strong> {selectedProduct.shippingInformation}
            </p>

            <div className="mt-4 flex justify-between">
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                onClick={() => handleAddToCart(selectedProduct.id)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tshirt;
