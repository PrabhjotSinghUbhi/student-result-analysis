// pages/Upload.jsx
import { useState } from "react";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("idle");
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) return;

    setStatus("uploading");

    setTimeout(() => {
      setStatus("success");
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <Layout>
      <div className="flex flex-col items-center gap-6">

        <h1 className="text-2xl font-bold">
          Upload Result PDF
        </h1>

        <div className="bg-white shadow p-6 rounded w-full max-w-md flex flex-col gap-4">

          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files[0])}
            className="border p-2"
          />

          <button
            onClick={handleUpload}
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Upload
          </button>

          <p className="text-sm text-gray-600">
            Status: {status}
          </p>

        </div>
      </div>
    </Layout>
  );
}