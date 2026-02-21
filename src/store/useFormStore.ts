import { create } from "zustand";

export interface FormData {
  firstName?: string;
  lastName?: string;
  email?: string;
  isEmployed?: string;
  companyName?: string;
  jobTitle?: string;
  newsletterSubscription?: boolean;
  preferredContactMethod?: string;
}

interface FormState {
  data: FormData;
  updateField: (key: keyof FormData, value: any) => void;
  reset: () => void;
}

export const useFormStore = create<FormState>((set) => ({
  data: {},
  updateField: (key, value) =>
    set((state) => ({
      data: { ...state.data, [key]: value },
    })),
  reset: () => set({ data: {} }),
}));
