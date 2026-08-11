import "./LoginForm.css";

import BasicInput from "../BasicInput/BasicInput";
import PasswordInput from "../PasswordInput/PasswordInput";

const LoginForm = () => {
  return (
    <form className="Container "mb="4">
        <h2>Login Form</h2>
      <BasicInput
        name="email"
        id="email"
        type="email"
        placeholder="Enter your email"
      />

      <PasswordInput
        name="password"
        id="password"
        placeholder="Enter your password"
      />

      <button type="submit" className="login-button">
        Login
      </button>
    </form>
  );
};

export default LoginForm;