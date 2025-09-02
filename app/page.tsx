// import data from "../public/data.json";
"use client";
import Link from "next/link";
import { useEffect } from "react";
import jobs from "../public/jobs.json";
function Home() {
  // const [data, setdata] = useState([]);

  useEffect(() => {
    console.log(jobs);
  },[])
  return (
    <div className="min-h-screen w-full bg-slate-50">
      <div className="mx-auto max-w-7xl grid grid-cols-12 gap-6 py-10 px-6">
        {/* LEFT: Job list */}
        <div className="col-span-7">
          <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg ring-1 ring-slate-200">
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-800">
                Job Openings
              </h2>
              <span className="text-sm text-slate-500">
                {jobs.jobs.length} positions
              </span>
            </div>

            <div className="max-h-[70vh] overflow-y-auto hide-scrollbar px-4 py-4 space-y-4">

              {jobs.jobs.map((job, index) => (
                <Link key={index} href="/Detail" className="block group">
                  <div className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-all duration-200 shadow-sm hover:shadow-md p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-700">
                          {job.name}
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">
                          {job.qualifications}
                        </p>

                      </div>

                      {/* คะแนน Match (สไตล์ progress bar) */}
                      <div className="w-40 shrink-0 text-right">
                        <div className="text-xs text-slate-500 mb-2">
                          Match Score
                        </div>
                        <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                          {/* <div
                            className="h-full bg-gradient-to-r from-indigo-600 to-violet-600"
                            style={{ width: `${job.match || 85}%` }}
                          /> */}
                        </div>
                        {/* <div className="mt-1 text-sm font-medium text-slate-700">
                          {(job.match || 85)}%
                        </div> */}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Upload/Extract panel */}
        <div className="col-span-5">
          <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg ring-1 ring-slate-200 h-full p-6 flex flex-col">
            {/* หัวข้อ */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Resume Tools
              </h3>
              <p className="text-sm text-slate-500">
                Upload your resume and extract key info.
              </p>
            </div>

            {/* ปุ่ม */}
            <div className="flex flex-col gap-3 mb-6">
              <button className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-3.5 font-medium shadow-md hover:shadow-lg active:scale-[0.99] transition">
                Upload
              </button>
              <button className="w-full rounded-xl bg-emerald-600 text-white py-3.5 font-medium shadow-md hover:bg-emerald-700 active:scale-[0.99] transition">
                Extract
              </button>
            </div>

            {/* Title จากไฟล์ */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 text-slate-800 p-4 text-center mb-4">
              Title (จากไฟล์)
            </div>

            {/* Detail */}
            <div className="flex-1 overflow-y-auto hide-scrollbar">
              <div className="rounded-xl border border-slate-200 bg-white p-4 h-40 text-slate-700">
                Detail
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ลวดลายพื้นหลังเบา ๆ */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[90vw] h-[50vh] rounded-full blur-3xl opacity-30 bg-gradient-to-r from-indigo-200 to-emerald-200" />
      </div>
    </div>

  );
}

export default Home;
