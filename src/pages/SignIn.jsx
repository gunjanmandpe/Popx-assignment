import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";

export default function SignIn() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("userEmail", form.email);
    // If no name is set, derive it from email
    if (!localStorage.getItem("userName")) {
      const derivedName = form.email.split('@')[0];
      localStorage.setItem("userName", derivedName.charAt(0).toUpperCase() + derivedName.slice(1));
    }
    navigate("/account-settings");
  };

  return (
    <div className="iphone-container">
      <div className="content-wrapper">
        <h1 style={{ marginBottom: '12px', marginTop: '20px' }}>Sign in to your PopX account</h1>
        <p className="description">
          Lorem ipsum dolor sit amet, <br />
          consectetur adipiscing elit.
        </p>

        <form onSubmit={handleSubmit}>
          <InputField 
            label="Email Address" 
            placeholder="gunjabmandpe2002@gmail.com" 
            type="email" 
            name="email" 
            value={form.email} 
            onChange={handleChange} 
          />
          <InputField 
            label="Password" 
            placeholder="Enter password" 
            type="password" 
            name="password" 
            value={form.password} 
            onChange={handleChange} 
          />
          
          <Button type="submit" style={{ marginTop: '20px' }}>Login</Button>
        </form>
      </div>
    </div>
  );
}