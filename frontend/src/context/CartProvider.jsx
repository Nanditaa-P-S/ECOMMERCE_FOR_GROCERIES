import { useState, useEffect } from "react";
import CartContext from "./CartContext";
import API from "../api/api";

function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check if user is logged in and load cart
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    
    console.log("CartProvider init - Token:", !!token, "UserId:", userId);
    
    if (token && userId) {
      setIsLoggedIn(true);
      fetchCart();
    } else {
      setIsLoggedIn(false);
      // For guest users, use localStorage
      const guestCart = localStorage.getItem("guestCart");
      setCartItems(guestCart ? JSON.parse(guestCart) : []);
    }
  }, []);
  
  // Listen for login/logout events
  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
      
      if (token && userId) {
        setIsLoggedIn(true);
        fetchCart();
      } else {
        setIsLoggedIn(false);
        const guestCart = localStorage.getItem("guestCart");
        setCartItems(guestCart ? JSON.parse(guestCart) : []);
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Fetch cart from backend for logged-in users
  const fetchCart = async () => {
    try {
      console.log("Fetching cart from backend...");
      const res = await API.get("/cart");
      console.log("Cart fetched:", res.data);
      setCartItems(res.data);
    } catch (error) {
      console.log("Error fetching cart:", error);
      // If cart fetch fails, user might need to re-login
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        setIsLoggedIn(false);
      }
    }
  };

  // Save guest cart to localStorage
  useEffect(() => {
    if (!isLoggedIn) {
      localStorage.setItem("guestCart", JSON.stringify(cartItems));
    }
  }, [cartItems, isLoggedIn]);

  const addToCart = async (product) => {
    console.log("Adding to cart - isLoggedIn:", isLoggedIn);
    console.log("User token:", localStorage.getItem("token"));
    console.log("User ID:", localStorage.getItem("userId"));
    console.log("User name:", localStorage.getItem("userName"));
    
    if (isLoggedIn) {
      try {
        const res = await API.post("/cart", {
          product: product._id,
          name: product.name,
          price: product.price,
          unit: product.unit,
          category: product.category,
          image: product.image,
        });
        console.log("Cart API response:", res.data);
        setCartItems(res.data);
      } catch (error) {
        console.log("Error adding to cart:", error);
        console.log("Error response:", error.response);
      }
    } else {
      // Guest user - use localStorage
      console.log("Adding to guest cart");
      setCartItems((prev) => [...prev, product]);
    }
  };

  const removeFromCart = async (index) => {
    if (isLoggedIn) {
      try {
        const itemId = cartItems[index]._id;
        const res = await API.delete(`/cart/${itemId}`);
        setCartItems(res.data);
      } catch (error) {
        console.log("Error removing from cart:", error);
      }
    } else {
      // Guest user - use localStorage
      setCartItems((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const clearCart = async () => {
    if (isLoggedIn) {
      try {
        await API.delete("/cart");
        setCartItems([]);
      } catch (error) {
        console.log("Error clearing cart:", error);
      }
    } else {
      // Guest user - clear localStorage
      setCartItems([]);
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
