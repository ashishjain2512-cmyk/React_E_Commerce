import BasicInput from "../../Components/Form/BasicInput/BasicInput";
import PasswordInput from "../../Components/Form/PasswordInput/PasswordInput";

const SignupPage = () => {
  return (
    <div className="signup-page">
      <h1>Create Account</h1>

      <BasicInput
        name="name"
        id="name"
        type="text"
        placeholder="Enter your name"
      />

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

      <PasswordInput
        name="confirmPassword"
        id="confirmPassword"
        placeholder="Confirm your password"
      />

      <button type="submit">
        Sign Up
      </button>
    </div>
  );
};

export default SignupPage;