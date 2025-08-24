type ScoreboardType = {
  data: Score[];
};

function Scoreboard({ data }: ScoreboardType) {
  return (
    <>
      <div className="w-full max-w-2xl mx-auto mt-8">
        <h2 className="text-2xl font-bold text-center mb-4">Bảng kết quả</h2>
        <div className="overflow-x-auto shadow-lg rounded-2xl">
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
                  #
                </th>
                {/* <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
                  Tên
                </th> */}
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
                  Điểm
                </th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
                  Thời gian (giây)
                </th>
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-4 text-gray-500">
                    Chưa có dữ liệu
                  </td>
                </tr>
              ) : (
                data.map((player, index) => (
                  <tr
                    key={player.id}
                    className={`border-b ${
                      index === 0 ? "bg-green-300 font-bold" : "bg-white"
                    }`}
                  >
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2">{player.score}</td>
                    <td className="px-4 py-2">{player.time} giây</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Scoreboard;
