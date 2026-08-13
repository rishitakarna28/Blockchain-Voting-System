import Web3 from "web3";
import ElectionABI from "../contracts/ElectionABI.json";
import { toast } from "react-toastify";

const CONTRACT_ADDRESS = "0xE6f100F61f5e6B4e99947d38b1CD2221a2154A2A";

let web3;
let election;

export const connectWallet = async () => {

   
    console.log("ethereum =", window.ethereum);

    if (typeof window.ethereum === "undefined") {
        console.log("MetaMask NOT detected");
        toast.error("Please install MetaMask");
        return null;
    }

    if (!window.ethereum._accountListenerAdded) {
        window.ethereum.on("accountsChanged", () => {
            window.location.reload();
        });

        window.ethereum._accountListenerAdded = true;
    }

    console.log("MetaMask detected");
    try {

        const accounts = await window.ethereum.request({
            method: "eth_requestAccounts",
        }); 
        web3 = new Web3(window.ethereum);

        election = new web3.eth.Contract(
            ElectionABI.abi,
            CONTRACT_ADDRESS
        );
        return {
            account: accounts[0],
        };

    } catch (err) {
        console.error(err);
    }

};

export const getContract = () => election;
export const getWeb3 = () => web3;

export const getCandidateCount = async () => {
    return await election.methods.candidateCount().call();
};
export const getAllCandidates = async () => {

    const count = await getCandidateCount();

    let list = [];

    for (let i = 1; i <= count; i++) {

        const candidate = await getCandidate(i);

        list.push(candidate);

    }

    return list;

};
export const getTotalVotes = async () => {
    return await election.methods.totalVotes().call();
};

export const getElectionStatus = async () => {
    return await election.methods.getElectionStatus().call();
};

export const addCandidate = async (name, party, account) => {

    return await election.methods
        .addCandidate(name, party)
        .send({
            from: account
        });

};

export const startElection = async (account) => {

    return await election.methods
        .startElection()
        .send({
            from: account
        });

};

export const endElection = async (account) => {

    return await election.methods
        .endElection()
        .send({
            from: account
        });

};

export const getCandidate = async (id) => {

    return await election.methods
        .getCandidate(id)
        .call();

};
export const vote = async (id, account) => {

    return await election.methods
        .vote(id)
        .send({
            from: account
        });

};

export const endElectionAndGetWinner = async (account) => {

    await election.methods
        .endElection()
        .send({
            from: account
        });

    return await getWinner();

};
export const getWinner = async () => {

    const winner = await election.methods.getWinner().call();

    return {

        name: winner[0],

        party: winner[1],

        votes: Number(winner[2])

    };

};
export const getAdmin = async ()=>{
    return await election.methods.admin().call();
};
export { CONTRACT_ADDRESS };