export default function ResumePreview({ data }) {
  return (
    <div className="text-gray-900">
      <h1 className="text-3xl font-bold">{data.name || "Your Name"}</h1>
      <p className="text-gray-600">{data.email || "email@example.com"}</p>

      <hr className="my-4" />

      <h2 className="text-xl font-semibold mb-2">Professional Summary</h2>
      <p className="text-gray-700">
        {data.summary || "Your summary will appear here..."}
      </p>
    </div>
  );
}
