import { useContext, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import CartContext from "../../context/CartContext";
import API from "../../api/api";
import {
  Container,
  Title,
  Input,
  Button,
  Total,
} from "./Checkout.styles";

function Checkout() {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useContext(CartContext);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    try {
      await API.post("/orders", {
        items: cartItems,
        totalAmount: totalPrice,
        customerInfo: {
          name,
          address,
          phone,
        },
      });

      clearCart();
      toast.success("Order placed successfully 🎉");
      navigate("/");
    } catch (error) {
      console.log("Full error:", error);
      console.log("Error response:", error.response);
      
      const errorMsg = error.response?.data?.message || error.message || "Failed to place order";
      toast.error(errorMsg);
    }
  };

  return (
    <Container>
      <Title>Checkout</Title>

      <Total>Total: ₹{totalPrice}</Total>

      <form onSubmit={handlePlaceOrder}>
        <Input 
          type="text" 
          placeholder="Full Name" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          required 
        />
        <Input 
          type="text" 
          placeholder="Address" 
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required 
        />
        <Input 
          type="tel" 
          placeholder="Phone Number" 
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required 
        />

        <Button type="submit">Place Order</Button>
      </form>
    </Container>
  );
}

export default Checkout;
