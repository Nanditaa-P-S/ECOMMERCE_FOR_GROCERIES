import styled from "styled-components";

export const Nav = styled.nav`
  width: 100%;
  background-color: #2E7D32; 
`;


export const NavContainer = styled.div`
  max-width: 1200px;
  margin: auto;
  padding: 14px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Logo = styled.h2`
  font-size: 1.4rem;
  font-weight: 700;
  color: white;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;


export const Cart = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  color: white;
`;

export const CartCount = styled.span`
  background-color: white;
  color: #2E7D32;
  border-radius: 999px;
  padding: 2px 8px;
  font-size: 12px;
`;

export const AuthButton = styled.button`
  background-color: white;
  color: #2E7D32;
  border: none;
  padding: 6px 14px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background-color: #f0f0f0;
  }
`;

