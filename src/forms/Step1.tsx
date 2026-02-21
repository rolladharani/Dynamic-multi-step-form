import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useFormStore } from "../store/useFormStore";
import { checkEmailAvailability } from "../services/api";

// Zod schema with async email validation
const schema = z.object({
  firstName: z.string().min(2, "Minimum 2 characters"),
  lastName: z.string().min(2, "Minimum 2 characters"),
  email: z
    .string()
    .email("Invalid email")
    .refine(
      async (email) => {
        const res = await checkEmailAvailability(email);
        return res.available;
      },
      { message: "Email already registered" }
    ),
});

type FormValues = z.infer<typeof schema>;

export default function Step1() {
  const navigate = useNavigate();
  const updateField = useFormStore((s) => s.updateField);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setFocus,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  // Autofocus first field
  React.useEffect(() => {
    setFocus("firstName");
  }, [setFocus]);

  // Focus first error for accessibility
  React.useEffect(() => {
    const firstError = Object.keys(errors)[0];
    if (firstError) {
      setFocus(firstError as any);
    }
  }, [errors, setFocus]);

  const onSubmit = async (data: FormValues) => {
    Object.entries(data).forEach(([k, v]) =>
      updateField(k as any, v)
    );

    navigate("/form/step-2");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      aria-live="polite"
    >
      <h2 className="text-xl font-bold">Personal Information</h2>

      <div>
        <label className="block mb-1">First Name</label>
        <input
          {...register("firstName")}
          aria-describedby="firstName-error"
          className="border p-2 w-full"
        />
        <p id="firstName-error" role="alert" className="text-red-500">
          {errors.firstName?.message}
        </p>
      </div>

      <div>
        <label className="block mb-1">Last Name</label>
        <input
          {...register("lastName")}
          aria-describedby="lastName-error"
          className="border p-2 w-full"
        />
        <p id="lastName-error" role="alert" className="text-red-500">
          {errors.lastName?.message}
        </p>
      </div>

      <div>
        <label className="block mb-1">Email</label>
        <input
          {...register("email")}
          aria-describedby="email-error"
          className="border p-2 w-full"
        />
        <p id="email-error" role="alert" className="text-red-500">
          {errors.email?.message}
        </p>
      </div>

      <button
        disabled={isSubmitting}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50 flex items-center gap-2"
      >
        {isSubmitting && (
          <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
        )}
        {isSubmitting ? "Checking..." : "Next"}
      </button>
    </form>
  );
}
