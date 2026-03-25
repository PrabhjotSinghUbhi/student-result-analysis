// components/CGPACard.jsx
export default function CGPACard({ cgpa }) {
  return (
    <div className="bg-white shadow rounded p-6 flex flex-col items-center">
      <h2 className="text-lg font-medium text-gray-600">
        CGPA
      </h2>

      <p className="text-4xl font-bold text-blue-600 mt-2">
        {cgpa}
      </p>
    </div>
  );
}