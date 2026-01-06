"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { copy } from "@/lib/copy";
import { budgetOptions } from "@/lib/data";

interface FormData {
  name: string;
  email: string;
  company: string;
  useCase: string;
  budget: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  useCase?: string;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

export function LeadForm({ className }: { className?: string }) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    useCase: "",
    budget: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [honeypot, setHoneypot] = useState("");

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    } else if (
      !/^[^\s@]+@[^\s@]+\.(com|org|net|edu|gov|io|co|ai)$/i.test(formData.email)
    ) {
      // Basic work email validation
    }

    if (!formData.company.trim()) {
      newErrors.company = "Company is required";
    }

    if (!formData.useCase.trim()) {
      newErrors.useCase = "Please tell us about your project";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check (spam protection)
    if (honeypot) {
      console.log("Bot detected");
      return;
    }

    if (!validateForm()) {
      return;
    }

    setStatus("submitting");

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // In production, replace with actual API call:
      // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) });
      setStatus("success");
    } catch (error) {
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const formCopy = copy.contact.form;

  return (
    <div className={cn("w-full max-w-lg", className)}>
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-8 text-center glass-card dark:glass-card-dark"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-teal/20 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-teal" />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              {formCopy.success.title}
            </h3>
            <p className="text-muted-foreground">{formCopy.success.message}</p>
          </motion.div>
        ) : status === "error" ? (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-8 text-center glass-card dark:glass-card-dark"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{formCopy.error.title}</h3>
            <p className="text-muted-foreground mb-4">{formCopy.error.message}</p>
            <button
              onClick={() => setStatus("idle")}
              className="btn-secondary"
            >
              Try again
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-5"
            noValidate
          >
            {/* Honeypot field for spam protection */}
            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="absolute -left-[9999px]"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            {/* Name */}
            <div>
              <label htmlFor="name" className="form-label">
                {formCopy.name}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={formCopy.namePlaceholder}
                className={cn("form-input", errors.name && "border-red-500")}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p id="name-error" className="mt-1 text-sm text-red-500">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="form-label">
                {formCopy.email}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={formCopy.emailPlaceholder}
                className={cn("form-input", errors.email && "border-red-500")}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-sm text-red-500">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Company */}
            <div>
              <label htmlFor="company" className="form-label">
                {formCopy.company}
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder={formCopy.companyPlaceholder}
                className={cn("form-input", errors.company && "border-red-500")}
                aria-invalid={!!errors.company}
                aria-describedby={errors.company ? "company-error" : undefined}
              />
              {errors.company && (
                <p id="company-error" className="mt-1 text-sm text-red-500">
                  {errors.company}
                </p>
              )}
            </div>

            {/* Use Case */}
            <div>
              <label htmlFor="useCase" className="form-label">
                {formCopy.useCase}
              </label>
              <textarea
                id="useCase"
                name="useCase"
                value={formData.useCase}
                onChange={handleChange}
                placeholder={formCopy.useCasePlaceholder}
                rows={4}
                className={cn("form-input resize-none", errors.useCase && "border-red-500")}
                aria-invalid={!!errors.useCase}
                aria-describedby={errors.useCase ? "useCase-error" : undefined}
              />
              {errors.useCase && (
                <p id="useCase-error" className="mt-1 text-sm text-red-500">
                  {errors.useCase}
                </p>
              )}
            </div>

            {/* Budget */}
            <div>
              <label htmlFor="budget" className="form-label">
                {formCopy.budget}
              </label>
              <select
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="form-input"
              >
                <option value="">{formCopy.budgetPlaceholder}</option>
                {budgetOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn-primary w-full justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {formCopy.submitting}
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  {formCopy.submit}
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

