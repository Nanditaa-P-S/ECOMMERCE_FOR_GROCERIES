import { FaShoppingCart } from "react-icons/fa";
import {
  Nav,
  Logo,
  Cart,
  CartCount,
  NavContainer,
  AuthButton,
} from "./Navbar.styles";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";

import CartContext from "../../context/CartContext";
import AuthContext from "../../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { cartItems } = useContext(CartContext);
  const { isLoggedIn, logout } = useContext(AuthContext);
  
  const userName = localStorage.getItem("userName");
  const userRole = localStorage.getItem("role");

  return (
    <Nav>
      <NavContainer>
        <Logo onClick={() => navigate("/")}>GroceryMart</Logo>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {/* AUTH BUTTON */}
          {!isLoggedIn ? (
            <AuthButton onClick={() => navigate("/login")}>
              Login
            </AuthButton>
          ) : (
            <AuthButton onClick={logout}>Logout</AuthButton>
          )}

          {/* CART - Hide for admin */}
          {userRole !== "admin" && (
            <Cart onClick={() => navigate("/cart")}>
              <FaShoppingCart size={20} />
              <CartCount>{cartItems.length}</CartCount>
            </Cart>
          )}
        </div>
      </NavContainer>
    </Nav>
  );
}

export default Navbar;
