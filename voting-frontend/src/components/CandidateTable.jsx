function CandidateTable({ candidates }) {

    if (candidates.length === 0) {

        return (

            <p className="text-center text-gray-500">

                No Candidates Added

            </p>

        );

    }

    return (

        <table className="w-full border border-gray-300 mt-6">

            <thead className="bg-blue-700 text-white">

                <tr>

                    <th className="p-3">ID</th>

                    <th className="p-3">Name</th>

                    <th className="p-3">Party</th>

                    <th className="p-3">Votes</th>

                </tr>

            </thead>

            <tbody>

                {

                    candidates.map((candidate)=>(

                        <tr
                            key={candidate[0]}
                            className="text-center border-b hover:bg-gray-100"
                        >

                            <td className="p-3">{candidate[0]}</td>

                            <td className="p-3">{candidate[1]}</td>

                            <td className="p-3">{candidate[2]}</td>

                            <td className="p-3">{candidate[3]}</td>

                        </tr>

                    ))

                }

            </tbody>

        </table>

    );

}

export default CandidateTable;