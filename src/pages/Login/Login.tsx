import { useState, useContext, FormEvent, ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext, AuthContextType } from "../../context/AuthContext";
import Button from "../../components/atoms/Button/Button";
import Input from "../../components/atoms/Input/Input";

const Login = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  // Контекст строго типизирован
  const authContext = useContext<AuthContextType | null>(AuthContext);
  const navigate = useNavigate();

  if (!authContext) {
    throw new Error("AuthContext не знайдено");
  }

  const { login } = authContext;

  // Тип для e: FormEvent<HTMLFormElement>
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Email є обов'язковим");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Некоректний email");
      return;
    }

    setError("");

    login(email); // Передаём строку email
    navigate("/profile", { replace: true });
  };

  // Тип для e: ChangeEvent<HTMLInputElement>
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (error) setError("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
      <h2>Вхід в систему</h2>

      <Input
        type="email"
        name="email"
        value={email}
        onChange={handleChange}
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