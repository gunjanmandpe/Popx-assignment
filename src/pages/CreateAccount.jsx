import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";

export default function CreateAccount() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "No",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("userName", form.fullName);
    localStorage.setItem("userEmail", form.email);
    localStorage.setItem("userPhone", form.phone);
    navigate("/sign-in");
  };

  return (
    <div className="iphone-container">
      <div className="content-wrapper">
        <h1 style={{ marginBottom: '8px', marginTop: '20px' }}>Create your PopX account</h1>
        <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '24px' }}>
          Already registered? <span style={{ color: '#6c47ff', cursor: 'pointer', fontWeight: '600' }} onClick={() => navigate("/sign-in")}>Login</span>
        </p>
        
        <form onSubmit={handleSubmit}>
          <InputField 
            label="Full Name*" 
            placeholder="Enter your full name" 
            name="fullName" 
            value={form.fullName} 
            onChange={handleChange} 
          />
          <InputField 
            label="Phone number*" 
            placeholder="Enter 10 digit phone number" 
            name="phone" 
            value={form.phone} 
            onChange={handleChange} 
          />
          <InputField 
            label="Email address*" 
            placeholder="gunjabmandpe2002@gmail.com" 
            type="email" 
            name="email" 
            value={form.email} 
            onChange={handleChange} 
          />
          <InputField 
            label="Password*" 
            placeholder="Create password" 
            type="password" 
            name="password" 
            value={form.password} 
            onChange={handleChange} 
          />
          
          <InputField 
            label="Company name" 
            placeholder="Enter company name" 
            name="company" 
            value={form.company} 
            onChange={handleChange} 
          />

          <div className="radio-container">
            <label className="radio-label">Are you an Agency?*</label>
            <div className="radio-options">
              <label className="radio-option">
                <input 
                  type="radio" 
                  name="isAgency" 
                  value="Yes" 
                  checked={form.isAgency === "Yes"} 
                  onChange={handleChange} 
                /> Yes
              </label>
              <label className="radio-option">
                <input 
                  type="radio" 
                  name="isAgency" 
                  value="No" 
                  checked={form.isAgency === "No"} 
                  onChange={handleChange} 
                /> No
              </label>
            </div>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '20px' }}>
            <Button type="submit">Create Account</Button>
          </div>
        </form>
      </div>
    </div>
  );
}