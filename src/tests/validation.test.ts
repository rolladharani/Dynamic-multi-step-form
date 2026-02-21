import { z } from "zod";

const schema = z.object({
  firstName: z.string().min(2),
  email: z.string().email(),
});

test("invalid email fails", () => {
  const result = schema.safeParse({
    firstName: "A",
    email: "bad",
  });

  expect(result.success).toBe(false);
});
