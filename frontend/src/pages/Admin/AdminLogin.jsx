import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Container, Title, Input, Button } from "./Admin.styles";

function AdminLogin() {
  const navigate = useNavigate();

  const handleAdminLogin = (e) => {
    e.preventDefault();

    // TEMP admin login
    toast.success("Admin login successful");
    navigate("/admin/dashboard");
  };

  return (
    <Container>
      <Title>Admin Login</Title>

      <form onSubmit={handleAdminLogin}>
        <Input type="text" placeholder="Admin Username" required />
        <Input type="password" placeholder="Password" required />
        <Button type="submit">Login</Button>
      </form>
    </Container>
  );
}

export default AdminLogin;
