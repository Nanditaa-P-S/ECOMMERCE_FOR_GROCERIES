import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import API from "../../api/api";
import {
  Container,
  Header,
  WelcomeMessage,
  SubMessage,
  Content,
  FormSection,
  ProductsSection,
  Title,
  Input,
  Button,
  ProductBox,
} from "./Admin.styles";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("kg");
  const [category, setCategory] = useState("Vegetables");
  const [image, setImage] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch existing products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/products");
        setProducts(res.data);
      } catch (error) {
        console.log("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  const addProduct = async () => {
    if (!name || !price || !image) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      if (editingId) {
        // Update existing product
        const res = await API.put(`/products/${editingId}`, {
          name,
          price: Number(price),
          unit,
          category,
          image,
        });
        
        setProducts((prev) => 
          prev.map((p) => (p._id === editingId ? res.data : p))
        );
        toast.success("Product updated successfully");
        setEditingId(null);
      } else {
        // Add new product
        const res = await API.post("/products", {
          name,
          price: Number(price),
          unit,
          category,
          image,
        });
        
        setProducts((prev) => [...prev, res.data]);
        toast.success("Product added successfully");
      }

      setName("");
      setPrice("");
      setUnit("kg");
      setCategory("Vegetables");
      setImage("");
    } catch (error) {
      toast.error(editingId ? "Failed to update product" : "Failed to add product");
      console.log("Error:", error);
    }
  };

  const editProduct = (product) => {
    setName(product.name);
    setPrice(product.price.toString());
    setUnit(product.unit);
    setCategory(product.category);
    setImage(product.image);
    setEditingId(product._id);
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await API.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      toast.success("Product deleted successfully");
    } catch (error) {
      toast.error("Failed to delete product");
      console.log("Error:", error);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setName("");
    setPrice("");
    setUnit("kg");
    setCategory("Vegetables");
    setImage("");
  };

  return (
    <Container>
      <Header>
        <WelcomeMessage>Welcome Admin! 👋</WelcomeMessage>
        <SubMessage>Manage your grocery store products</SubMessage>
      </Header>
      
      <Content>
        <FormSection>
          <Title>Add New Product</Title>
          
          <Input
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        placeholder="Price"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      
      <Input
        as="select"
        value={unit} 
        onChange={(e) => setUnit(e.target.value)}
      >
        <option value="kg">per kg</option>
        <option value="liter">per liter</option>
        <option value="piece">per piece</option>
        <option value="gram">per gram</option>
        <option value="ml">per ml</option>
      </Input>
      
      <Input
        as="select"
        value={category} 
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Vegetables">Vegetables</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
        <option value="Grains">Grains</option>
        <option value="Beverages">Beverages</option>
        <option value="Snacks">Snacks</option>
      </Input>
      
      <Input
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <div style={{ display: "flex", gap: "10px" }}>
        <Button onClick={addProduct}>
          {editingId ? "Update Product" : "Add Product"}
        </Button>
        {editingId && (
          <Button onClick={cancelEdit} style={{ background: "gray" }}>
            Cancel
          </Button>
        )}
          </div>
        </FormSection>
        
        <ProductsSection>
          <Title>All Products ({products.length})</Title>
          {products.map((p) => (
        <ProductBox key={p._id}>
          <div>
            <strong>{p.name}</strong> - ₹{p.price}/{p.unit}<br/>
            <small>Category: {p.category}</small>
          </div>
          <div style={{ display: "flex", gap: "5px" }}>
            <button 
              onClick={() => editProduct(p)}
              style={{ 
                padding: "8px 15px", 
                background: "linear-gradient(135deg, #66BB6A, #4CAF50)", 
                color: "white", 
                border: "none", 
                borderRadius: "20px",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "12px",
                textTransform: "uppercase",
                marginRight: "10px",
                transition: "all 0.3s ease"
              }}
            >
              Edit
            </button>
            <button 
              onClick={() => deleteProduct(p._id)}
              style={{ 
                padding: "8px 15px", 
                background: "linear-gradient(135deg, #FF7043, #FF5722)", 
                color: "white", 
                border: "none", 
                borderRadius: "20px",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "12px",
                textTransform: "uppercase",
                transition: "all 0.3s ease"
              }}
            >
              Delete
            </button>
          </div>
        </ProductBox>
          ))}
        </ProductsSection>
      </Content>
    </Container>
  );
}

export default AdminDashboard;
