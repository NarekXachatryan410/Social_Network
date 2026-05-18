import React, { forwardRef, type InputHTMLAttributes, useState } from "react";
import { Eye, EyeOff, Search } from "lucide-react";
import clsx from "clsx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, type, className, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";

    return (
      <div className="w-full space-y-2">
        {label && (
          <label className="text-sm font-medium text-zinc-300">
            {label}
          </label>
        )}

        <div
          className={clsx(
            "group relative flex items-center overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/90 transition-all duration-300",
            "focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/15",
            error && "border-red-500 focus-within:ring-red-500/10"
          )}
        >
          {icon && (
            <div className="pl-4 text-zinc-500 group-focus-within:text-violet-400 transition-colors">
              {icon}
            </div>
          )}

          {!icon && type === "search" && (
            <Search
              size={18}
              className="ml-4 text-zinc-500 group-focus-within:text-violet-400 transition-colors"
            />
          )}

          <input
            ref={ref}
            type={isPassword ? (showPassword ? "text" : "password") : type}
            className={clsx(
              "w-full bg-transparent px-4 py-3.5 text-sm text-white outline-none placeholder:text-zinc-500",
              "autofill:bg-transparent autofill:shadow-[inset_0_0_0px_1000px_rgba(9,9,11,0.9)] autofill:text-white autofill:[-webkit-text-fill-color:white]",
              className
            )}
            {...props}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="pr-4 text-zinc-500 transition hover:text-zinc-200"
            >
              {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          )}
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;