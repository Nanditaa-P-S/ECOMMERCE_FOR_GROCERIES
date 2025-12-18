import { useEffect, useState, useContext } from "react";
import { Container, WelcomeSection, WelcomeTitle, WelcomeSubtitle, SearchSection, SearchBar, AboutSection, AboutTitle, AboutText, FeaturesGrid, FeatureCard, CategorySection, CategoryTitle, Grid, Card, Image, Name, Price, Button } from "./Home.styles";
import { toast } from "react-toastify";
import CartContext from "../../context/CartContext";
import API from "../../api/api";

function Home() {
  const { addToCart } = useContext(CartContext);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  
  const userName = localStorage.getItem("userName");
  const isLoggedIn = localStorage.getItem("token");

  // 🔄 Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/products");
        setProducts(res.data);
        setFilteredProducts(res.data);
      } catch (error) {
        console.log("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);
  
  // 🔍 Search functionality
  useEffect(() => {
    if (searchTerm === "") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [searchTerm, products]);

  const handleAdd = (item) => {
    addToCart(item);
    toast.success(`${item.name} added to cart`);
  };

  // Group filtered products by category
  const groupedProducts = filteredProducts.reduce((acc, product) => {
    const category = product.category || "Other";
    if (!acc[category]) acc[category] = [];
    acc[category].push(product);
    return acc;
  }, {});

  return (
    <Container>
      {isLoggedIn && (
        <WelcomeSection>
          <WelcomeTitle>Welcome back, {userName}! 👋</WelcomeTitle>
          <WelcomeSubtitle>Fresh groceries delivered to your doorstep</WelcomeSubtitle>
        </WelcomeSection>
      )}
      
      <SearchSection>
        <SearchBar
          type="text"
          placeholder="🔍 Search for products or categories..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </SearchSection>
      
      {!isLoggedIn && (
        <AboutSection>
          <AboutTitle>About GroceryMart 🛒</AboutTitle>
          <AboutText>
            Your trusted partner for fresh, quality groceries delivered right to your doorstep. 
            We believe that good food should be convenient, affordable, and delivered with care.
          </AboutText>
          <AboutText>
            From humble beginnings, we've grown to serve thousands of families, 
            partnering with local farmers and suppliers to bring you the freshest produce.
          </AboutText>
          
          <FeaturesGrid>
            <FeatureCard>
              <h4>🌱 Fresh Quality</h4>
              <p>Hand-picked fresh produce from trusted local farmers</p>
            </FeatureCard>
            <FeatureCard>
              <h4>🚚 Fast Delivery</h4>
              <p>Same-day delivery to your doorstep</p>
            </FeatureCard>
            <FeatureCard>
              <h4>💰 Best Prices</h4>
              <p>Competitive prices with regular discounts</p>
            </FeatureCard>
            <FeatureCard>
              <h4>🤝 Customer Care</h4>
              <p>24/7 customer support for all your needs</p>
            </FeatureCard>
          </FeaturesGrid>
        </AboutSection>
      )}
      {searchTerm && filteredProducts.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#6c757d" }}>
          <h3>No products found for "{searchTerm}"</h3>
          <p>Try searching for something else</p>
        </div>
      ) : (
        Object.entries(groupedProducts).map(([category, categoryProducts]) => (
        <CategorySection key={category}>
          <CategoryTitle>{category}</CategoryTitle>
          <Grid>
            {categoryProducts.map((item) => (
              <Card key={item._id}>
                <Image src={item.image} alt={item.name} />
                <Name>{item.name}</Name>
                <Price>₹{item.price}/{item.unit}</Price>
                <Button onClick={() => handleAdd(item)}>Add to Cart</Button>
              </Card>
            ))}
          </Grid>
        </CategorySection>
        ))
      )}
    </Container>
  );
}

export default Home;
