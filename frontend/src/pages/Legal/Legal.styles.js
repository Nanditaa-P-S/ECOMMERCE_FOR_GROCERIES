import styled from "styled-components";

export const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
  background: #f8f9fa;
  min-height: 100vh;
`;

export const Title = styled.h1`
  color: #2c3e50;
  font-size: 36px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 40px;
  padding-bottom: 20px;
  border-bottom: 3px solid #27ae60;
`;

export const Section = styled.div`
  background: white;
  padding: 30px;
  border-radius: 10px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  
  h3 {
    color: #27ae60;
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 15px;
  }
`;

export const Text = styled.p`
  font-size: 16px;
  line-height: 1.7;
  color: #555;
  margin: 0;
`;