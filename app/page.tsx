import Link from "next/link";
import data from "../public/data.json";
import Detail from "../app/Detail/page"
function Home() {
  return (
    <div className="bg-white">
      <div className="h-screen flex justify-between">
        {/*left*/}
        <div className="bg-white w-3/4 h-full flex justify-center items-center">
          <div className="bg-gray-400 py-10 px-5 w-[70%] h-[80%] text-white rounded-2xl overflow-y-auto hide-scrollbar ml-52">
            <h2 className="text-xl font-bold mb-4">Job Openings</h2>
            {data.map((job, index) => (
              <Link key={index} href={"/Detail"} >
                <div
                key={index}
                className="bg-gray-600 rounded-xl p-4 mb-4 shadow-md"
              >
                <h3 className="font-bold text-lg">{job.position}</h3>
                <p className="text-sm">{job.company}</p>
                <p className="text-sm text-gray-300">
                  {job.location} • {job.level}
                </p>
                <p className="text-green-400 mt-2">Salary: {job.salary}</p>
                <p className="text-sm text-red-300">
                  Closing: {job.closingDate}
                </p>
              </div>
              </Link>
            ))}
          </div>
          <svg className="size-6 animate-bounce ...">

          </svg>
        </div>
        {/* right */}
        <div className="bg-white w-full h-full">
          <div className="w-full h-full flex justify-center items-center">
            <div className="bg-gray-400 w-[70%] h-[80%] rounded-2xl mr-60 p-6 flex flex-col">

              {/* ปุ่มบน */}
              <div className="flex flex-col gap-4 items-center mt-40 mb-10">
                <button className="w-[80%] bg-blue-500 text-white p-5 rounded-lg shadow-md">
                  Upload
                </button>
                <button className="w-[80%] bg-green-500 text-white p-5 rounded-lg shadow-md">
                  Extract
                </button>
              </div>

              {/* Title */}
              <div className="bg-gray-600 rounded-xl p-4 text-white text-center mb-6">
                Title (จากไฟล์)
              </div>

              {/* รายละเอียด (mock) */}
              <div className="flex-1 space-y-4 overflow-y-auto">
                <div className="bg-gray-500 rounded-lg p-4 h-16 text-center">Detail</div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
