import { Link } from "react-router";

export default function Modal({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 bg-white text-black rounded-lg shadow-xl p-6 w-full max-w-md">
        <Link to="/" className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
          Close
        </Link>
        {children}
      </div>
    </div>
  );
}
