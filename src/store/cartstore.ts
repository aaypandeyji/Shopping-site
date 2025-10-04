import { create } from "zustand";

export interface Product {
  id: number;
  Product_name: string;
  Product_price: number;
  quantity: number;
  Product_url: string;
  Product_discountPercentage?: number;
  description?: string;
  brand?: string;
  rating?: number;
  stock?: number;
  category?: string;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  returnPolicy: string;
  thumbnail: string;
}

export interface CartItem {
  id: string;
  Product_title: string;
  Product_price: number;
  quantity: number;
  selectedSize?: string[];
  selectedColor?: string[];
  Product_url: string;
  Product_discountPercentage?: number;
  description?: string;
  brand?: string;
  rating?: number;
  stock?: number;
  category?: string;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  returnPolicy: string;
  thumbnail: string;
}


type Store = {
  cartItems: CartItem[];
  handleIncrement: (id: string) => void;
  handleDecrement: (id: string) => void;
  handleDelete: (id: string) => void;
  setCartItems: (cartItems: CartItem[]) => void;
};

export const useCartStore = create<Store>((set) => ({
  cartItems: [],

  handleIncrement: (id) =>
    set((state) => ({
      cartItems: state.cartItems.map((product) =>
        product.id === id ? { ...product, quantity: (product.quantity || 1) + 1 } : product
      ),
    })),
    
  handleDecrement: (id) =>
    set((state) => ({
      cartItems: state.cartItems.map((product) =>
        product.id === id && product.quantity > 1
          ? { ...product, quantity: product.quantity - 1 }
          : product
      ),
    })),
  handleDelete: (id) =>
    set((state) => ({
      cartItems: state.cartItems.filter((product) => product.id !== id),
    })),
  setCartItems: (cartItems) =>
    set({
      cartItems: cartItems.map((product) => ({
        ...product,
        quantity: product.quantity || 1, // ensure quantity is always >= 1
      })),
    }),
}));