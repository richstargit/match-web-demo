import data from "../public/data.json";
function Home() {
  return (
    <div className="bg-white">
      <div className="h-screen flex justify-between">
        {/*left*/}
        <div className="bg-gray-200 w-1/2 h-full flex justify-center items-center">
          <div className="bg-gray-400 py-10 px-5 w-[70%] h-[80%] text-white rounded-2xl overflow-y-auto hide-scrollbar">
            <h2 className="text-xl font-bold mb-4">Job Openings</h2>
            {data.map((job, index) => (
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
            ))}
          </div>
          <svg className="size-6 animate-bounce ...">
            
          </svg>
        </div>

        {/*rigth*/}
        <div className="bg-gray-300 w-1/2 h-full">
 
        </div>
      </div>
    </div>
  );
}

export default Home;
