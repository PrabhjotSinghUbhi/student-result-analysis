// components/Layout.jsx
export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <div className="bg-white shadow px-6 py-4 flex justify-between">
        <h1 className="text-lg font-semibold">Result Analyzer</h1>
      </div>

      {/* Content */}
      <div className="p-6 max-w-5xl mx-auto">{children}</div>
    </div>
  );
}
