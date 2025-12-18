import styled from "styled-components";

export const Container = styled.div`
  max-width: 400px;
  margin: 60px auto;
  padding: 20px;
  border-radius: 10px;
  background: #ffffff;
border: 1px solid #e5e7eb;

`;

export const Title = styled.h2`
  text-align: center;
  margin-bottom: 20px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin-bottom: 12px;
`;

export const Button = styled.button`
  width: 100%;
  padding: 10px;
  background: #1f7a5c;

&:hover {
  background: #165f49;
}

  color: white;
  border: none;
  cursor: pointer;
`;

export const Text = styled.p`
  text-align: center;
  margin-top: 12px;
  cursor: pointer;
  color: blue;
`;
