import { useNavigate } from "react-router-dom";
import {
  FooterContainer,
  FooterContent,
  FooterText,
  SocialIcons,
  SocialIcon,
} from "./Footer.styles";

function Footer() {
  const navigate = useNavigate();
  
  return (
    <FooterContainer>
      <FooterContent>
        <div>
          <FooterText style={{ fontSize: '18px', fontWeight: '600', color: '#27ae60' }}>
            GroceryMart
          </FooterText>
          <FooterText>
            Fresh groceries delivered to your doorstep
          </FooterText>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <FooterText>📧 info@grocerymart.com</FooterText>
          <FooterText>📞 +91 98765 43210</FooterText>
        </div>
      </FooterContent>
      
      <div style={{ textAlign: 'center', padding: '15px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '10px' }}>
          <FooterText style={{ fontSize: '12px', opacity: '0.7', cursor: 'pointer' }} onClick={() => navigate('/privacy')}>
            Privacy Policy
          </FooterText>
          <FooterText style={{ fontSize: '12px', opacity: '0.7', cursor: 'pointer' }} onClick={() => navigate('/terms')}>
            Terms of Service
          </FooterText>
        </div>
        <FooterText style={{ fontSize: '14px', opacity: '0.8' }}>
          © 2025 GroceryMart. Made with ❤️
        </FooterText>
      </div>
    </FooterContainer>
  );
}

export default Footer;