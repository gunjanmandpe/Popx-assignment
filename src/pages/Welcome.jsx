import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="iphone-container">
      <div className="content-wrapper" style={{ justifyContent: 'flex-end', paddingBottom: '48px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '16px' }}>Welcome to PopX</h1>
        <p className="description" style={{ textAlign: 'center', marginBottom: '40px' }}>
          Lorem ipsum dolor sit amet, <br />
          consectetur adipiscing elit,
        </p>
        
        <Button 
          variant="primary" 
          onClick={() => navigate("/create-account")}
          className="mb-16"
          style={{ marginBottom: '16px' }}
        >
          Create Account
        </Button>
        
        <Button 
          variant="secondary" 
          onClick={() => navigate("/sign-in")}
        >
          Already Registered? Login
        </Button>
      </div>
    </div>
  );
}