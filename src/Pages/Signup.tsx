import "../styles/auth.css";

export default function Signup() {
  return (
    <div className="auth-form">
      <h2>Sign Up</h2>
      <input placeholder="Name" />
      <input placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button>Register</button>
    </div>
  );
}