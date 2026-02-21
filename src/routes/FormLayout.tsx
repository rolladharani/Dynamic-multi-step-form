import { Outlet } from "react-router-dom";

export default function FormLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-xl bg-white p-6 rounded shadow">
        <Outlet />
      </div>
    </div>
  );
}
