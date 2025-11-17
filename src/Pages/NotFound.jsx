import { Link, useLocation } from "react-router-dom";

export default function NotFound() {
  const loc = useLocation();

  return (
    <div className="text-center">
      <h2 className="text-2xl">404 - Page Not Found</h2>
      <p>Invalid URL: <strong>{loc.pathname}</strong></p>
      <Link to="/" className="text-blue-600 underline">Back to Home</Link>
    </div>
  );
}
