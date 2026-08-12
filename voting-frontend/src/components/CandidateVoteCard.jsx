function CandidateVoteCard({ candidate, onVote }) {

    return (

        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">

            <h2 className="text-2xl font-bold">

                👤 {candidate[1]}

            </h2>

            <p className="text-gray-600 mt-2">

                🏛 {candidate[2]}

            </p>

            <button
                onClick={() => onVote(candidate[0])}
                className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg"
            >

                Vote

            </button>

        </div>

    );

}

export default CandidateVoteCard;