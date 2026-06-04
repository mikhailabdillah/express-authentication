import { useOptimistic, useTransition } from "react";
import { useNavigate } from "react-router-dom";
import API from "../config/axiosConfig";

const Login = () => {
  const [isPending, startTransition] = useTransition();
  const [, setOptimisticState] = useOptimistic(
    { isLoggingIn: false, email: "" },
    (state, newEmail: string) => ({
      isLoggingIn: true,
      email: newEmail,
    })
  );

  const navigate = useNavigate();

  async function submitAction(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    startTransition(async () => {
      try {
        // Trigger the optimistic UI instantly
        setOptimisticState(email);
        const res = await API.post("/auth/login", {
          email,
          password,
        });
        // Save user data to local storage
        localStorage.setItem("user", JSON.stringify(res.data.user));

        if (res.data.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/user");
        }
      } catch (error) {
        console.error("Login failed:", error);
      }
    });
  }

  return (
    <form action={submitAction}>
      <h2>Login</h2>
      <div>
        <label htmlFor="email">Email:</label>
        <input type="email" name="email" id="email" required />
      </div>
      <div>
        <label htmlFor="password">Password:</label>
        <input type="password" name="password" id="password" required />
      </div>
      <button type="submit" disabled={isPending}>
        Login
      </button>
    </form>
  );
};

export default Login;
