// components/ResultTable.jsx
export default function ResultTable({ subjects }) {
  return (
    <div className="bg-white shadow rounded p-4">
      <h2 className="text-xl font-semibold mb-4">Subject Details</h2>

      <table className="w-full border border-gray-200">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 text-left">Subject</th>
            <th className="p-2 text-left">Grade</th>
            <th className="p-2 text-left">Credits</th>
            <th className="p-2 text-left">Score</th>
          </tr>
        </thead>

        <tbody>
          {subjects.map((sub, index) => (
            <tr key={index} className="border-t">
              <td className="p-2">{sub.name}</td>
              <td className="p-2">{sub.grade}</td>
              <td className="p-2">{sub.credits}</td>
              <td className="p-2">{sub.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
