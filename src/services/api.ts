export async function checkEmailAvailability(email: string) {
  // simulate API delay
  await new Promise((r) => setTimeout(r, 2000));

  // mock logic: block one fake email
  if (email === "taken@example.com") {
    return { available: false };
  }

  return { available: true };
}
