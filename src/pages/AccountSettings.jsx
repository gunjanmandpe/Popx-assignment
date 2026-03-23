import { useState } from "react";
import profileImg from "../assets/profile_picture.png";

export default function AccountSettings() {
  // Use let to possibly refresh state logic if needed, but standard React uses useState
  const savedName = localStorage.getItem("userName");
  const savedEmail = localStorage.getItem("userEmail");
  const savedPhone = localStorage.getItem("userPhone");
  
  const [profile] = useState({
    name: savedName || "User",
    email: savedEmail || "user@example.com",
   
    bio: "Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam.",
  });

  return (
    <div className="iphone-container">
      <div className="profile-header">
        <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '600' }}>Account Settings</h2>
      </div>
      <div className="content-wrapper">
        <div className="profile-info">
          <div className="profile-img-container">
            <img src={profileImg} alt="Profile" className="profile-img" />
            <div className="camera-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6c47ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
            </div>
          </div>
          <div className="user-details" style={{ flex: 1 }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '2px', color: '#1e1e1e' }}>{profile.name}</h3>
            <p style={{ fontSize: '13px', color: '#1e1e1e', marginBottom: '2px' }}>{profile.email}</p>
            <p style={{ fontSize: '13px', color: '#1e1e1e' }}>{profile.phone}</p>
          </div>
        </div>

        <div style={{ marginTop: '0px' }}>
          <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#1e1e1e' }}>
            {profile.bio}
          </p>
        </div>
      </div>
    </div>
  );
}