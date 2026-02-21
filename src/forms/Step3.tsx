import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useFormStore } from "../store/useFormStore";

const schema = z.object({
  newsletterSubscription: z.boolean().optional(),
  preferredContactMethod: z.enum(["Email", "Phone", "SMS"], {
    errorMap: () => ({ message: "Please select a contact method" }),
  }),
});

type FormValues = z.infer<typeof schema>;

export default function Step3() {
  const navigate = useNavigate();
  const { data, updateField } = useFormStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      newsletterSubscription: data.newsletterSubscription,
      preferredContactMethod: data.preferredContactMethod as any,
    },
  });

  const onSubmit = (values: FormValues) => {
    Object.entries(values).forEach(([k, v]) =>
      updateField(k as any, v)
    );

    // FINAL SUBMIT (mock for now)
    navigate("/confirmation");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h2 className="text-xl font-bold">Preferences</h2>

      <label className="flex items-center gap-2">
        <input type="checkbox" {...register("newsletterSubscription")} />
        Subscribe to newsletter
      </label>

      <div>
        <label className="block mb-1">Preferred Contact Method</label>
        <select
          {...register("preferredContactMethod")}
          className="border p-2 w-full"
        >
          <option value="">Select</option>
          <option value="Email">Email</option>
          <option value="Phone">Phone</option>
          <option value="SMS">SMS</option>
        </select>
        <p className="text-red-500">
          {errors.preferredContactMethod?.message}
        </p>
      </div>

      <div className="flex justify-between">
        <button
          type="button"
          onClick={() => navigate("/form/step-2")}
          className="px-4 py-2 border rounded"
        >
          Back
        </button>

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Submit
        </button>
      </div>
    </form>
  );
}
