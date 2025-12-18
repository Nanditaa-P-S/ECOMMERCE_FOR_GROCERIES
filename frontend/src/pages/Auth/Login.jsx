import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import AuthContext from "../../context/AuthContext";
import API from "../../api/api";
import { Container, Title, Input, Button, Text } from "./Auth.styles";

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      // save token, role, name & userId
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("userName", res.data.user.name);
      localStorage.setItem("userId", res.data.user.id);

      // update auth context
      login();

      toast.success("Login successful");

      // redirect based on role
      if (res.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.log("Login error:", error);
      console.log("Error response:", error.response);
      
      const errorMsg = error.response?.data?.message || error.message || "Login failed";
      toast.error(errorMsg);
    }
  };

  return (
    <Container>
      <Title>Login</Title>

      <form onSubmit={handleLogin}>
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

        <Button type="submit">Login</Button>
      </form>

      <Text onClick={() => navigate("/register")}>
        Don’t have an account? Register
      </Text>
    </Container>
  );
}

export default Login;
