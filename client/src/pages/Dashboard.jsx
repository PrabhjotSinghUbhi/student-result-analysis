// pages/Dashboard.jsx
import Layout from "../components/Layout";
import CGPACard from "../components/CGPACard";
import ResultTable from "../components/ResultTable";
import PerformanceChart from "../components/PerformanceChart";

const mockData = {
  cgpa: 8.2,
  subjects: [
    { name: "Math", grade: "A", credits: 4, score: 9 },
    { name: "Physics", grade: "B", credits: 3, score: 8 },
    { name: "Chemistry", grade: "A", credits: 3, score: 9 },
  ],
};

export default function Dashboard() {
  return (
    <Layout>
      <div className="space-y-6">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <CGPACard cgpa={mockData.cgpa} />
        </div>

        {/* Chart */}
        <PerformanceChart data={mockData.subjects} />

        {/* Table */}
        <ResultTable subjects={mockData.subjects} />

      </div>
    </Layout>
  );
}