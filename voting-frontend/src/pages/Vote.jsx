import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WalletButton from "../components/WalletButton";
import CandidateVoteCard from "../components/CandidateVoteCard";
import { toast } from "react-toastify";

import {
    connectWallet,
    getAllCandidates,
    vote
} from "../services/web3";

function Vote() {

    const [account, setAccount] = useState("");
    const [candidates, setCandidates] = useState([]);

    const connect = async () => {
        const data = await connectWallet();

        if (data) {
            setAccount(data.account);
            const list = await getAllCandidates();
            setCandidates(list);
        }
    };

    useEffect(() => {  connect(); }, []);

    const handleVote = async (id) => {
    try {
        await vote(id, account);
        toast.success("Vote Cast Successfully");
        connect();
    } catch (error) {
        if (error.message.includes("already voted")) {
            toast.error("You have already voted");

        } else if (error.message.includes("Election has ended")) {
            toast.error("Election has ended");

        } else if (error.message.includes("Election has not started")) {
            toast.error("Election has not started");

        } else {
            toast.error("Transaction Failed");
        }
    }
};
    return (
        <>
            <Navbar />

            <div className="bg-gray-100 min-h-screen py-10">
         <div className="max-w-6xl mx-auto">
     <div className="bg-white rounded-xl shadow-lg p-8">
     <h1 className="text-4xl font-bold text-center text-green-700"> Cast Your Vote </h1>

 <div className="mt-8">
 <WalletButton connect={connect}  account={account} /> </div>
  <div className="grid md:grid-cols-2 gap-8 mt-10">
   {
  candidates.map(candidate => ( <CandidateVoteCard
                                        key={candidate[0]}
                                        candidate={candidate}
                                        onVote={handleVote} />  ))
  }
 </div>
 </div>
</div>
</div>
 <Footer />
 </>
 );

}

export default Vote;