import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, Mail } from "lucide-react";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import ErrorMessage from "../../components/ui/Error";
import { authService } from "../../services/authService";
import { getErrorMessage } from "../../utils/getErrorMessage";
import { signinSchema, type SigninFormData } from "../../schemas/auth";
import { Link, useNavigate } from "react-router-dom";

export default function SigninPage() {
  const [loading, setLoading] = useState(false);
  const [backendError, setBackendError] = useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SigninFormData>({
    resolver: zodResolver(signinSchema),
  });

  const onSubmit = async (data: SigninFormData) => {
    setBackendError("");

    try {
      setLoading(true);
      await authService.signin(data);
      alert("OK")  
    } catch (error) {
      setBackendError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.15),transparent_40%)]" />

      <div className="relative w-full max-w-md rounded-[32px] border border-zinc-800 bg-zinc-950/80 p-8 shadow-2xl shadow-violet-950/20 backdrop-blur-3xl">
        <div className="mb-8 space-y-2 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white">
            Welcome Back
          </h1>

          <p className="text-sm text-zinc-400">
            Sign in to your account to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <ErrorMessage message={backendError} />

          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            icon={<Mail size={18} />}
            error={errors.email?.message}
            {...register("email")}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            icon={<Lock size={18} />}
            error={errors.password?.message}
            {...register("password")}
          />

          <Button
            type="submit"
            fullWidth
            loading={loading}
            className="mt-2 h-12 text-base"
          >
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-zinc-500">
          Don't have an account?{" "}
          <Link to={'/signup'} className="font-medium text-violet-400 transition hover:text-violet-300">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
