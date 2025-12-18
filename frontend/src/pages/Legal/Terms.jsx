import { Container, Title, Section, Text } from "./Legal.styles";

function Terms() {
  return (
    <Container>
      <Title>Terms of Service</Title>
      
      <Section>
        <h3>Acceptance of Terms</h3>
        <Text>
          By accessing and using GroceryMart, you accept and agree to be bound by the 
          terms and provision of this agreement.
        </Text>
      </Section>

      <Section>
        <h3>Use License</h3>
        <Text>
          Permission is granted to temporarily use GroceryMart for personal, 
          non-commercial transitory viewing only.
        </Text>
      </Section>

      <Section>
        <h3>Product Information</h3>
        <Text>
          We strive to provide accurate product information, but we do not warrant 
          that product descriptions or other content is accurate, complete, or error-free.
        </Text>
      </Section>

      <Section>
        <h3>Orders and Payment</h3>
        <Text>
          All orders are subject to acceptance and availability. Payment must be received 
          before products are dispatched.
        </Text>
      </Section>

      <Section>
        <h3>Delivery</h3>
        <Text>
          We aim to deliver within the specified timeframe, but delivery times are estimates 
          and not guaranteed.
        </Text>
      </Section>

      <Section>
        <h3>Limitation of Liability</h3>
        <Text>
          GroceryMart shall not be liable for any indirect, incidental, special, 
          consequential, or punitive damages.
        </Text>
      </Section>

      <Text style={{ marginTop: '30px', fontSize: '14px', opacity: '0.7' }}>
        Last updated: December 2024
      </Text>
    </Container>
  );
}

export default Terms;