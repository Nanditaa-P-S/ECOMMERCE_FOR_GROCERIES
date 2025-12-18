import styled from "styled-components";

export const Container = styled.div`
  max-width: 900px;
  margin: 20px auto;
  padding: 16px;
`;

export const Item = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f5f5f5;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 12px;
`;

export const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const Image = styled.img`
  width: 60px;
  height: 60px;
  object-fit: contain;
`;

export const Name = styled.h4`
  margin: 0;
`;

export const Price = styled.p`
  margin: 0;
  font-weight: bold;
`;

export const RemoveBtn = styled.button`
  background: #e11d48;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 999px;
  cursor: pointer;
`;


export const Total = styled.h3`
  text-align: right;
  color: #1f7a5c;
`;

