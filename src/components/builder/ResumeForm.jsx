export default function ResumeForm({ data, setData }) {
  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-bold mb-4">Personal Info</h2>

      <input
        type="text"
        placeholder="Full Name"
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
        value={data.name}
        onChange={(e) => setData({ ...data, name: e.target.value })}
      />

      <input
        type="email"
        placeholder="Email"
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
        value={data.email}
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />

      <textarea
        placeholder="Professional Summary"
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
        rows="4"
        value={data.summary}
        onChange={(e) => setData({ ...data, summary: e.target.value })}
      />
    </div>
  );
}
