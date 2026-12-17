import { Link } from "react-router";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-6">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-gray-500">This page doesn't exist.</p>
      <Link to="/" className="font-medium text-blue-600 hover:underline">
        Go home
      </Link>
    </main>
  );
}