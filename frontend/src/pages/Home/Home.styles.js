import styled from "styled-components";

export const Container = styled.div`
  max-width: 1400px;
  margin: auto;
  padding: 20px;
  background: #f8f9fa;
  min-height: 100vh;
`;

export const WelcomeSection = styled.div`
  background: linear-gradient(rgba(39, 174, 96, 0.8), rgba(46, 204, 113, 0.8)), 
             url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=400&fit=crop') center/cover;
  color: white;
  padding: 40px 30px;
  border-radius: 15px;
  margin-bottom: 30px;
  text-align: center;
  position: relative;
  overflow: hidden;
`;

export const WelcomeTitle = styled.h1`
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
  position: relative;
  z-index: 2;
`;

export const WelcomeSubtitle = styled.p`
  font-size: 18px;
  opacity: 0.95;
  margin-bottom: 20px;
  text-shadow: 1px 1px 3px rgba(0,0,0,0.5);
  position: relative;
  z-index: 2;
`;

export const SearchSection = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
`;

export const SearchBar = styled.input`
  width: 100%;
  max-width: 500px;
  padding: 15px 20px;
  font-size: 16px;
  border: 2px solid #e9ecef;
  border-radius: 25px;
  outline: none;
  transition: all 0.3s ease;
  
  &:focus {
    border-color: #27ae60;
    box-shadow: 0 0 0 3px rgba(39, 174, 96, 0.1);
  }
  
  &::placeholder {
    color: #6c757d;
  }
`;

export const AboutSection = styled.div`
  background: white;
  padding: 40px 30px;
  border-radius: 15px;
  margin-bottom: 40px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  text-align: center;
`;

export const AboutTitle = styled.h2`
  color: #2c3e50;
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 20px;
`;

export const AboutText = styled.p`
  font-size: 16px;
  line-height: 1.8;
  color: #555;
  margin-bottom: 20px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`;

export const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 30px;
`;

export const FeatureCard = styled.div`
  padding: 20px;
  border-radius: 10px;
  background: #f8f9fa;
  
  h4 {
    color: #27ae60;
    font-size: 18px;
    margin-bottom: 10px;
  }
  
  p {
    color: #666;
    font-size: 14px;
    line-height: 1.6;
    margin: 0;
  }
`;

export const CategorySection = styled.div`
  margin-bottom: 40px;
`;

export const CategoryTitle = styled.h2`
  color: #2c3e50;
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
  padding-left: 15px;
  border-left: 3px solid #27ae60;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 10px;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  background: white;
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  border: 1px solid #e9ecef;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
    border-color: #27ae60;
  }
`;

export const Image = styled.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  border-radius: 10px;
  margin-bottom: 15px;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

export const Name = styled.h4`
  margin: 10px 0;
  font-weight: 700;
  font-size: 18px;
  color: #2c3e50;
  text-transform: capitalize;
`;

export const Price = styled.p`
  color: #27ae60;
  font-weight: 700;
  font-size: 18px;
  margin: 10px 0;
`;

export const Button = styled.button`
  margin-top: 12px;
  width: 100%;
  padding: 10px 16px;
  background: #27ae60;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
  transition: all 0.2s ease;

  &:hover {
    background: #229954;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;
