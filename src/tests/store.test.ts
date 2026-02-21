import { useFormStore } from "../store/useFormStore";

test("store updates value", () => {
  const store = useFormStore.getState();

  store.updateField("firstName", "John");

  expect(useFormStore.getState().data.firstName).toBe("John");
});
