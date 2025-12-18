import styled from "styled-components";

export const FooterContainer = styled.footer`
  background: #2c3e50;
  color: white;
  margin-top: 50px;
`;

export const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
`;

export const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const FooterTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: #27ae60;
  margin-bottom: 10px;
`;

export const FooterText = styled.p`
  font-size: 14px;
  line-height: 1.6;
  opacity: 0.9;
  margin: 0;
`;

export const FooterLink = styled.a`
  font-size: 14px;
  color: white;
  text-decoration: none;
  opacity: 0.8;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    opacity: 1;
    color: #27ae60;
    transform: translateX(5px);
  }
`;

export const FooterBottom = styled.div`
  background: rgba(0, 0, 0, 0.2);
  padding: 20px;
  text-align: center;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
`;

export const SocialIcons = styled.div`
  display: flex;
  gap: 10px;
`;

export const SocialIcon = styled.div`
  font-size: 20px;
  cursor: pointer;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: scale(1.2);
  }
`;