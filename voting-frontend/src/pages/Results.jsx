import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CandidateTable from "../components/CandidateTable";
import DashboardCard from "../components/DashboardCard";

import {
    connectWallet,
    getAllCandidates,
    getWinner,
    getElectionStatus,
    getTotalVotes
} from "../services/web3";

function Results() {
    const [winner, setWinner] = useState(null);
    const [candidates, setCandidates] = useState([]);
    const [totalVotes, setTotalVotes] = useState(0);
    const [status, setStatus] = useState([]);

    useEffect(() => {  loadResults(); }, []);

    const loadResults = async () => {
        await connectWallet();

        const list = await getAllCandidates();
        setCandidates(list);

        const votes = await getTotalVotes();
        setTotalVotes(votes);

        const electionStatus = await getElectionStatus();
        setStatus(electionStatus);

        if (electionStatus[1]) {
            const data = await getWinner();
            setWinner(data);

        }

    };

    return (

        <>
            <Navbar />
            <div className="bg-gray-100 min-h-screen py-10">
     <div className="max-w-6xl mx-auto">
 <div className="bg-white rounded-xl shadow-lg p-8">
 <h1 className="text-4xl font-bold text-center text-purple-700"> Election Results </h1>

<div className="grid md:grid-cols-3 gap-6 mt-10">
 <DashboardCard
        title="Total Votes"
      value={totalVotes}
     color="bg-blue-600" />
<DashboardCard
 title="Candidates"
 value={candidates.length}
  color="bg-green-600"  />

  <DashboardCard
  title="Status"
 value={ status[1] ? "Ended" : status[0] ? "Running" : "Not Started"   }
    color="bg-purple-600" />
</div>

 {winner && (
<div className="bg-yellow-100 border-2 border-yellow-400 rounded-xl mt-10 p-8 text-center">
    <h2 className="text-3xl font-bold text-yellow-700"> 🏆 Winner</h2>
    <h1 className="text-5xl font-bold mt-4"> {winner.name}</h1>
    <p className="text-xl mt-3">  🏛 {winner.party}</p>
    <p className="text-2xl mt-3 font-semibold">
        Votes : {winner.votes}
    </p>

</div>
)}

 <div className="mt-12">
 <h2 className="text-3xl font-bold mb-6"> Candidate Results </h2>
  <CandidateTable  candidates={candidates} />
 </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default Results;