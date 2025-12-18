import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import CartContext from "../../context/CartContext";
import {
  Container,
  Item,
  Left,
  Image,
  Name,
  Price,
  RemoveBtn,
  Total,
} from "./Cart.styles";

function Cart() {
  const { cartItems, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price,
    0
  );

  if (cartItems.length === 0) {
    return (
      <Container>
        <h2>Your cart is empty 🛒</h2>
      </Container>
    );
  }

  return (
    <Container>
      <h2>Your Cart</h2>

      {cartItems.map((item, index) => (
        <Item key={index}>
          <Left>
            <Image src={item.image} alt={item.name} />
            <Name>{item.name}</Name>
          </Left>

          <Price>₹{item.price}</Price>

          <RemoveBtn onClick={() => removeFromCart(index)}>
            Remove
          </RemoveBtn>
        </Item>
      ))}

      <Total>Total: ₹{totalPrice}</Total>

      {/*CHECKOUT BUTTON */}
      <button
        style={{
          width: "100%",
          padding: "12px",
          background: "#2e7d32",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginTop: "12px",
        }}
        onClick={() => navigate("/checkout")}
      >
        Proceed to Checkout
      </button>
    </Container>
  );
}

export default Cart;
