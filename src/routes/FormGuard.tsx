import { Navigate, Outlet } from "react-router-dom";
import { useFormStore } from "../store/useFormStore";

export default function FormGuard() {
  const data = useFormStore((s) => s.data);

  if (!data.firstName) {
    return <Navigate to="/form/step-1" replace />;
  }

  return <Outlet />;
}
