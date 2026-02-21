import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useFormStore } from "../store/useFormStore";

const schema = z.object({
  isEmployed: z.enum(["Yes", "No"], {
    errorMap: () => ({ message: "Employment status required" }),
  }),
  companyName: z.string().optional(),
  jobTitle: z.string().optional(),
}).refine(
  (data) =>
    data.isEmployed === "No" ||
    (data.companyName && data.companyName.length >= 2 &&
      data.jobTitle && data.jobTitle.length >= 2),
  {
    message: "Company and Job Title required if employed",
    path: ["companyName"],
  }
);

type FormValues = z.infer<typeof schema>;

export default function Step2() {
  const navigate = useNavigate();
  const updateField = useFormStore((s) => s.updateField);
  const storedData = useFormStore((s) => s.data);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      isEmployed: storedData.isEmployed as any,
      companyName: storedData.companyName,
      jobTitle: storedData.jobTitle,
    },
  });

  const isEmployed = watch("isEmployed");

  const onSubmit = (data: FormValues) => {
    Object.entries(data).forEach(([k, v]) =>
      updateField(k as any, v)
    );
    navigate("/form/step-3");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h2 className="text-xl font-bold">Employment Status</h2>

      <div>
        <label className="block">Are you employed?</label>
        <div className="flex gap-4 mt-2">
          <label>
            <input type="radio" value="Yes" {...register("isEmployed")} />
            Yes
          </label>
          <label>
            <input type="radio" value="No" {...register("isEmployed")} />
            No
          </label>
        </div>
        <p className="text-red-500">{errors.isEmployed?.message}</p>
      </div>

      {isEmployed === "Yes" && (
        <>
          <div>
            <input
              {...register("companyName")}
              placeholder="Company Name"
              className="border p-2 w-full"
            />
          </div>

          <div>
            <input
              {...register("jobTitle")}
              placeholder="Job Title"
              className="border p-2 w-full"
            />
          </div>

          <p className="text-red-500">{errors.companyName?.message}</p>
        </>
      )}

      <div className="flex justify-between">
        <button
          type="button"
          onClick={() => navigate("/form/step-1")}
          className="px-4 py-2 border rounded"
        >
          Back
        </button>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Next
        </button>
      </div>
    </form>
  );
}
