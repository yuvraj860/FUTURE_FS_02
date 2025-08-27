// src/components/Login.jsx

/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import axios from "axios";
import { useContext } from "react";
import { UserContext } from "../context/user.context";
import { Link, useNavigate } from "react-router-dom";
// ----------------------
// Schema & Types
// ----------------------
const schema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

// ----------------------
// Small UI helpers
// ----------------------
const Field = ({ label, icon: Icon, children, error }) => (
  <div className="space-y-1">
    <label className="block text-sm font-medium text-neutral-700">
      {label}
    </label>
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
      )}
      {children}
    </div>
    {error && (
      <p className="text-xs text-red-600">{error}</p>
    )}
  </div>
);


export default function Login() {
  const {user, setUser} = useContext(UserContext);
  const navigate  =useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm({ resolver: zodResolver(schema), mode: "onChange" });

  const [showPassword, setShowPassword] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async (data) => {
    setDone(false);
    await new Promise((res) => setTimeout(res, 1200));
    console.log("Logged in:", data);
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL_AUTH}/user/login`, data, {
        withCredentials:true
      })
      if(response.data.success) {
        localStorage.setItem("token", JSON.stringify(response.data.token));
        setUser(response.data.user);
        navigate("/");
      
      }
    } catch (error) {
      console.error("Login failed:", error);
      return;
      
    }
    setDone(true);
    reset({ email: data.email, password: "" });
  };

  return (
    <div className="min-h-screen w-full bg-white flex items-center justify-center p-4">
      <motion.div
        initial={{ y: 30, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 16 }}
        className="w-full max-w-md"
      >
        <div className="bg-gray-100 ring-1 ring-gray-200 rounded-lg p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-lg bg-teal-500 grid place-items-center text-white">
              <LogIn className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold text-neutral-900">
                Log in to your account
              </h1>
              <p className="text-sm text-neutral-500">
                Welcome back, please enter your details.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            {/* Email */}
            <Field label="Email" icon={Mail} error={errors?.email?.message}>
              <input
                type="email"
                autoComplete="email"
                className="w-full pl-10 pr-3 h-11 rounded-lg border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="yuvraj@example.com"
                {...register("email")}
              />
            </Field>

            {/* Password */}
            <Field label="Password" icon={Lock} error={errors?.password?.message}>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  className="w-full pl-10 pr-10 h-11 rounded-lg border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="••••••••"
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </Field>

            <motion.button
              whileTap={{ scale: 0.98 }}
              whileHover={{ y: -1 }}
              type="submit"
              disabled={!isValid || isSubmitting}
              className="w-full h-11 rounded-lg font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed bg-teal-600 hover:bg-teal-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
            >
              {isSubmitting ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Logging in...
                </span>
              ) : (
                "Log in"
              )}
            </motion.button>

            {done && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm rounded-lg bg-green-50 text-green-700 px-3 py-2"
              >
                <span className="font-medium">Success!</span> You are now logged in.
              </motion.div>
            )}

            <div className="flex justify-between text-xs text-neutral-500">
              <a href="#" className="underline underline-offset-4">
                Forgot password?
              </a>
              <Link to="/register" className="underline underline-offset-4">
                Create an account
              </Link>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}