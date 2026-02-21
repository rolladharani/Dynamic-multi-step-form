import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold">Welcome</h1>

      <Link
        to="/form/step-1"
        className="px-6 py-3 bg-blue-600 text-white rounded"
      >
        Start Registration
      </Link>
    </div>
  );
}
