import { Container, Title, Section, Text } from "./Legal.styles";

function Privacy() {
  return (
    <Container>
      <Title>Privacy Policy</Title>
      
      <Section>
        <h3>Information We Collect</h3>
        <Text>
          We collect information you provide directly to us, such as when you create an account, 
          make a purchase, or contact us for support.
        </Text>
      </Section>

      <Section>
        <h3>How We Use Your Information</h3>
        <Text>
          We use the information we collect to provide, maintain, and improve our services, 
          process transactions, and communicate with you.
        </Text>
      </Section>

      <Section>
        <h3>Information Sharing</h3>
        <Text>
          We do not sell, trade, or otherwise transfer your personal information to third parties 
          without your consent, except as described in this policy.
        </Text>
      </Section>

      <Section>
        <h3>Data Security</h3>
        <Text>
          We implement appropriate security measures to protect your personal information 
          against unauthorized access, alteration, disclosure, or destruction.
        </Text>
      </Section>

      <Section>
        <h3>Contact Us</h3>
        <Text>
          If you have any questions about this Privacy Policy, please contact us at 
          info@grocerymart.com or +91 98765 43210.
        </Text>
      </Section>

      <Text style={{ marginTop: '30px', fontSize: '14px', opacity: '0.7' }}>
        Last updated: December 2024
      </Text>
    </Container>
  );
}

export default Privacy;