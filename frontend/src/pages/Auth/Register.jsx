import { useState } from "react";
import { Container, Title, Input, Button, Text } from "./Auth.styles";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../../api/api";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", {
        name,
        email,
        password,
      });

      toast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (error) {
      console.log("Registration error:", error);
      const errorMsg = error.response?.data?.message || "Registration failed";
      toast.error(errorMsg);
    }
  };

  return (
    <Container>
      <Title>Register</Title>

      <form onSubmit={handleRegister}>
        <Input 
          type="text" 
          placeholder="Name" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          required 
        />
        <Input 
          type="email" 
          placeholder="Email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
        />
        <Input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required 
        />
        <Button type="submit">Register</Button>
      </form>

      <Text onClick={() => navigate("/login")}>
        Already have an account? Login
      </Text>
    </Container>
  );
}

export default Register;
