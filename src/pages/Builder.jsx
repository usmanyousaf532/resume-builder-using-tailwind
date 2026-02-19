import { useState } from "react";
import ResumeForm from "../components/builder/ResumeForm";
import ResumePreview from "../components/builder/ResumePreview";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function Builder() {
  const [data, setData] = useState({
    name: "",
    email: "",
    summary: "",
  });

  return (
    <>
      <Navbar />
      <div className="min-h-screen p-6">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <ResumeForm data={data} setData={setData} />
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <ResumePreview data={data} />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
