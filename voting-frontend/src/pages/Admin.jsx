import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { toast } from "react-toastify";
import api from "../services/api";
import { CONTRACT_ADDRESS } from "../services/web3";
import { getWinner } from "../services/web3";

import {
    connectWallet,
    addCandidate,
    startElection,
    endElection,
    getAllCandidates,
    getElectionStatus,
    getAdmin
} from "../services/web3";

import CandidateForm from "../components/CandidateForm";
import CandidateTable from "../components/CandidateTable";
import WalletButton from "../components/WalletButton";
import ElectionStatus from "../components/ElectionStatus";

function Admin() {
    const [title, setTitle] = useState("");

    const [account, setAccount] = useState("");

    const [name, setName] = useState("");

    const [party, setParty] = useState("");

    const [candidates, setCandidates] = useState([]);
    const [status, setStatus] = useState([]);
    const [isAdmin, setIsAdmin] = useState(false);



    const handleCreateElection = async () => {
    if (!title) {
        toast.error("Enter election details");
        return;
    }

    try {
        await api.post("/elections", {
            title,
            contractAddress: CONTRACT_ADDRESS

        });

        toast.success("Election Created");
        setTitle("");

    } catch (err) {
       console.error(err);
      toast.error("Failed to create election");

    }

};

   const loadCandidates = async () => {

    const data = await getAllCandidates();
    setCandidates(data);

    const electionStatus = await getElectionStatus();
    setStatus(electionStatus);

};
    const connect = async () => {
        const data = await connectWallet();
        if (data) {
    setAccount(data.account);
    const adminAddress = await getAdmin();
    setIsAdmin(
        adminAddress.toLowerCase() === data.account.toLowerCase()
    );
    await loadCandidates();
}
    };

    const handleAddCandidate = async () => {
        if (!name || !party) {
            toast.error("Enter candidate details");
            return;
        }
        await addCandidate(
            name,
            party,
            account
        );
       toast.success("Candidate Added Successfully");
        // Reload candidate list
        await loadCandidates();
        setName("");
        setParty("");

    };

    const handleStartElection = async () => {
        await startElection(account);
        await api.put("/elections/start");
       toast.success("Election Started");
        await loadCandidates();
    };
const handleEndElection = async () => {

    await endElection(account);

    const winner = await getWinner();

    await api.put("/elections/end", {
        winnerName: winner.name,
        winnerParty: winner.party,
        winnerVotes: winner.votes
    });

    toast.success("Election Ended");

    await loadCandidates();

};
    if (account && !isAdmin) {
    return (
        <>
 <Navbar />
 <div className="min-h-screen flex items-center justify-center bg-gray-100">
 <div className="bg-white p-10 rounded-xl shadow-lg text-center">
 <h1 className="text-4xl text-red-600 font-bold"> Access Denied </h1>
 <p className="mt-4"> Only the Admin Wallet can access this page.  </p>
 </div>
 </div>
 <Footer />
 </>
    );

}
    return (
    <>
        <Navbar />
        <div className="bg-gray-100 min-h-screen py-10">
            <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">

<h1 className="text-4xl font-bold text-blue-700 text-center"> Admin Dashboard</h1>

<div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-6">
 <div className="bg-blue-50 rounded-lg p-4 w-full">
 <h3 className="font-semibold text-gray-600">Election Status</h3>
<ElectionStatus status={status} />
</div>

<div className="bg-green-50 rounded-lg p-4 w-full">
 <WalletButton connect={connect} account={account} /> </div>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 mb-8">

    <h2 className="text-2xl font-bold mb-6">

        Election Details

    </h2>

    <input
        className="w-full border rounded-lg p-3 mb-4"
        placeholder="Election Title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
    />

   

    <button
        onClick={handleCreateElection}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
    >
        Create Election
    </button>

</div>

<div className="mt-10">
        <CandidateForm
                name={name}
                party={party}
                setName={setName}
                setParty={setParty}
            handleAddCandidate={handleAddCandidate} /> 
            </div>

    <div className="flex gap-4 mt-8">
 <button onClick={handleStartElection} disabled={status[0]}
    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg" >
         Start Election </button>

 <button onClick={handleEndElection}  disabled={!status[0] || status[1]}
 className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg" >
 End Election </button>
  </div>

 <div className="mt-10">
<h2 className="text-3xl font-bold mb-6">Candidate List</h2>
 <CandidateTable candidates={candidates} />  </div>
 </div>
  </div>
  </div>

        <Footer />
    </>
);
    
}

export default Admin;