// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Election {

    address public admin;

    uint public candidateCount;
    uint public totalVotes;

    bool public electionStarted;
    bool public electionEnded;

    struct Candidate {
        uint id;
        string name;
        string party;
        uint voteCount;
    }

    mapping(uint => Candidate) public candidates;
    mapping(address => bool) public hasVoted;

    event CandidateAdded(uint id, string name, string party);
    event VoteCast(address voter, uint candidateId);
    event ElectionStartedEvent();
    event ElectionEndedEvent();

    constructor() {
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    function addCandidate(
        string memory _name,
        string memory _party
    ) external onlyAdmin {

        require(!electionStarted, "Cannot add candidates after election starts");
        require(bytes(_name).length > 0, "Candidate name cannot be empty");
        require(bytes(_party).length > 0, "Party name cannot be empty");

        candidateCount++;

        candidates[candidateCount] = Candidate(
            candidateCount,
            _name,
            _party,
            0
        );

        emit CandidateAdded(candidateCount, _name, _party);
    }

    function startElection() external onlyAdmin {

        require(candidateCount >= 2, "At least two candidates required");
        require(!electionStarted, "Election already started");
        require(!electionEnded, "Election already ended");

        electionStarted = true;
        electionEnded = false;

        emit ElectionStartedEvent();
    }

    function endElection() external onlyAdmin {

        require(electionStarted, "Election has not started");
        require(!electionEnded, "Election already ended");

        electionEnded = true;

        emit ElectionEndedEvent();
    }

    function vote(uint _candidateId) external {

        require(electionStarted, "Election has not started");
        require(!electionEnded, "Election has ended");
        require(!hasVoted[msg.sender], "You have already voted");
        require(_candidateId > 0 && _candidateId <= candidateCount, "Invalid candidate");

        hasVoted[msg.sender] = true;

        candidates[_candidateId].voteCount++;
        totalVotes++;

        emit VoteCast(msg.sender, _candidateId);
    }

    function getWinner()
        public
        view
        returns (
            string memory,
            string memory,
            uint
        )
    {
        require(electionEnded, "Election is still running");

        uint maxVotes = 0;
        uint winnerId = 0;
        bool tie = false;

        for (uint i = 1; i <= candidateCount; i++) {

            if (candidates[i].voteCount > maxVotes) {

                maxVotes = candidates[i].voteCount;
                winnerId = i;
                tie = false;

            } else if (
                candidates[i].voteCount == maxVotes &&
                maxVotes != 0
            ) {

                tie = true;
            }
        }

        if (tie) {
            return ("Tie", "-", maxVotes);
        }

        return (
            candidates[winnerId].name,
            candidates[winnerId].party,
            maxVotes
        );
    }

    function getCandidate(uint _id)
        public
        view
        returns (
            uint,
            string memory,
            string memory,
            uint
        )
    {
        Candidate memory c = candidates[_id];

        return (
            c.id,
            c.name,
            c.party,
            c.voteCount
        );
    }

    function getElectionStatus()
        public
        view
        returns (
            bool,
            bool
        )
    {
        return (
            electionStarted,
            electionEnded
        );
    }

    function getTotalCandidates()
        public
        view
        returns (uint)
    {
        return candidateCount;
    }
}