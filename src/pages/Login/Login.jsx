import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import Button from "../../components/atoms/Button/Button";
import Input from "../../components/atoms/Input/Input";

const Login = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Простая валидация
    if (!email.trim()) {
      setError("Email є обов'язковим");
      return;
    }

    // Простая проверка email
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Некоректний email");
      return;
    }

    setError("");

    login({ email });
    navigate("/profile", { replace: true });
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
      <h2>Вхід в систему</h2>

      <Input
        type="email"
        name="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (error) setError("");
        }}
        placeholder="Email"
        label="Email:"
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <Button type="submit" disabled={!email}>
        Увійти
      </Button>
    </form>
  );
};

export default Login;