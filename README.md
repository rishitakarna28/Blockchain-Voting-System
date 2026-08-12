# Blockchain Voting System

A full-stack decentralized voting application that enables secure, transparent, and tamper-resistant elections using **Solidity, Web3.js, MetaMask, React, Node.js, Express, and MongoDB**.

The system combines blockchain technology for **vote integrity and voter verification** with a traditional backend for **election metadata and result history**.

---

## 📌 Project Overview

Traditional voting applications usually store voting data in a centralized database. This creates a single point of trust and makes it difficult to independently verify whether votes have been modified.

This project uses a blockchain smart contract to record votes.

Once a vote is successfully recorded on the blockchain:

* It cannot be modified through the application.
* A wallet can vote only once per election.
* Vote counts are maintained by the smart contract.
* Election results can be verified from blockchain data.

MongoDB is used only for application-level information such as election details, contract addresses, election status, and winner summaries.

---

## ✨ Key Features

### 👤 Voter Features

* Connect to the application using MetaMask.
* View the currently active election.
* View registered candidates.
* Cast a vote using a blockchain transaction.
* Prevent multiple votes from the same wallet.
* View election status.
* View final election results.

### 👑 Admin Features

* Admin access restricted to the authorized MetaMask wallet.
* Create election information.
* Add candidates.
* Start an election.
* End an election.
* View candidate vote counts.
* Determine the winner through the smart contract.
* Store completed election results in MongoDB.

### 🔗 Blockchain Features

* Solidity smart contract.
* Truffle development framework.
* Web3.js blockchain interaction.
* MetaMask wallet integration.
* One-wallet-one-vote enforcement.
* Blockchain-based vote counting.
* Smart-contract-based winner calculation.

### 🗄 Backend Features

* Node.js + Express REST API.
* MongoDB Atlas database.
* Election metadata management.
* Current election API.
* Election status synchronization.
* Winner/result storage.
* Separation between blockchain data and application metadata.

---

# 🏗️ System Architecture

```text
                    ┌──────────────────────┐
                    │     React Frontend   │
                    │      Vite + UI       │
                    └──────────┬───────────┘
                               │
                    ┌──────────┴───────────┐
                    │                      │
                    ▼                      ▼
            ┌───────────────┐      ┌───────────────┐
            │ Express API   │      │    Web3.js    │
            │ Node.js       │      │   MetaMask     │
            └───────┬───────┘      └───────┬───────┘
                    │                      │
                    ▼                      ▼
            ┌───────────────┐      ┌───────────────┐
            │   MongoDB     │      │ Solidity      │
            │   Atlas       │      │ Smart Contract│
            └───────────────┘      └───────┬───────┘
                                           │
                                           ▼
                                      Blockchain
```

---

# 🛠️ Technology Stack

| Layer                | Technology                     |
| -------------------- | ------------------------------ |
| Frontend             | React.js                       |
| Build Tool           | Vite                           |
| Styling              | Tailwind CSS                   |
| Blockchain           | Ethereum-compatible blockchain |
| Smart Contract       | Solidity                       |
| Blockchain Framework | Truffle                        |
| Blockchain Library   | Web3.js                        |
| Wallet               | MetaMask                       |
| Local Blockchain     | Ganache                        |
| Backend              | Node.js                        |
| API                  | Express.js                     |
| Database             | MongoDB / MongoDB Atlas        |
| API Client           | Axios                          |
| Notifications        | React Toastify                 |
| Version Control      | Git + GitHub                   |

---

# 📂 Project Structure

```text
Blockchain-Voting-System/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── electionController.js
│   │
│   ├── models/
│   │   └── Election.js
│   │
│   ├── routes/
│   │   └── electionRoutes.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CandidateForm.jsx
│   │   │   ├── CandidateTable.jsx
│   │   │   ├── DashboardCard.jsx
│   │   │   ├── ElectionStatus.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── WalletButton.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Admin.jsx
│   │   │   ├── Vote.jsx
│   │   │   └── Results.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── web3.js
│   │   │
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── contracts/
│   └── Election.sol
│
├── migrations/
│   └── ...
│
├── build/
│   └── contracts/
│       └── Election.json
│
├── test/
│   └── ...
│
├── truffle-config.js
├── package.json
└── README.md
```

---

# 🔄 Application Workflow

## 1. Admin Creates an Election

The administrator connects the authorized MetaMask wallet.

The admin enters the election title and creates the election.

Election metadata is stored in MongoDB.

The blockchain smart contract manages the actual voting process.

---

## 2. Admin Adds Candidates

The admin adds candidates through the Admin Dashboard.

Candidate information is stored in the smart contract.

Each candidate receives a unique ID and starts with zero votes.

---

## 3. Admin Starts the Election

The admin clicks **Start Election**.

Two systems are updated:

```text
React
   │
   ├── Web3.js → Smart Contract
   │                 │
   │                 └── Election Started
   │
   └── Express API → MongoDB
                         │
                         └── status = Running
```

---

## 4. Voter Connects MetaMask

A voter opens the public voting application and connects MetaMask.

The voter does not need access to the Admin Dashboard.

The application displays the active candidates.

---

## 5. Voter Casts a Vote

The voter selects a candidate.

MetaMask asks the voter to confirm the blockchain transaction.

After confirmation:

```text
MetaMask
   ↓
Web3.js
   ↓
Election Smart Contract
   ↓
Vote Recorded
```

The smart contract verifies:

```solidity
require(!hasVoted[msg.sender], "You have already voted");
```

Therefore, the same wallet cannot vote twice.

---

## 6. Admin Ends the Election

The administrator connects the admin wallet and selects **End Election**.

The smart contract calculates the winner.

The frontend retrieves:

```text
Winner Name
Winner Party
Winner Vote Count
```

The result is then sent to the backend.

MongoDB stores the election summary.

---

## 7. Results

The Results page displays:

* Total votes
* Number of candidates
* Election status
* Winner
* Winner's party
* Winner's vote count
* Candidate-wise vote counts

---

# 🗃️ Data Storage Design

The project intentionally separates blockchain data from application metadata.

## Blockchain Stores

```text
Candidate ID
Candidate Name
Party
Vote Count
Voter Wallet
Voting Status
Election State
Winner Calculation
```

Blockchain data is used for the core voting process.

---

## MongoDB Stores

```text
Election Title
Contract Address
Election Status
Winner Name
Winner Party
Winner Votes
Creation Date
Ending Date
```

MongoDB is used for application-level metadata and election history.

---

# 🔐 Security Design

### Admin Authorization

The smart contract stores the administrator wallet:

```solidity
address public admin;
```

Administrative functions use:

```solidity
modifier onlyAdmin()
```

Only the wallet that deployed the contract can perform administrative operations.

### Voter Protection

Each wallet can vote only once:

```solidity
mapping(address => bool) public hasVoted;
```

Before accepting a vote, the smart contract verifies whether the wallet has already voted.

### Blockchain Integrity

Votes are recorded through the smart contract rather than being directly inserted into MongoDB.

This prevents the backend from simply changing vote counts.

---

# 📡 Backend API

The Express backend exposes REST APIs for election metadata.

### Create Election

```http
POST /api/elections
```

### Get All Elections

```http
GET /api/elections
```

### Get Current Election

```http
GET /api/elections/current
```

### Update Election Status

```http
PUT /api/elections/start
```

### End Election and Store Winner

```http
PUT /api/elections/end
```

---

# ⚙️ Local Development Setup

## Prerequisites

Install:

* Node.js
* Git
* Ganache
* MetaMask
* Truffle
* MongoDB Atlas account

---

# 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Blockchain-Voting-System
```

---

# 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

# 3. Install Backend Dependencies

Open another terminal:

```bash
cd backend
npm install
```

---

# 4. Configure MongoDB

Create:

```text
backend/.env
```

Example:

```env
PORT=3000
MONGODB_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
```

Do not commit `.env` to GitHub.

---

# 5. Start Ganache

Start Ganache and use the configured local blockchain network.

Make sure MetaMask is connected to the same Ganache network.

---

# 6. Compile Smart Contract

From the project root:

```bash
truffle compile
```

---

# 7. Deploy Smart Contract Locally

```bash
truffle migrate --reset
```

Copy the deployed contract address and configure it in the frontend Web3 service.

---

# 8. Start Backend

```bash
cd backend
npm run dev
```

Backend:

```text
http://localhost:3000
```

---

# 9. Start Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

# 🧪 Local Testing Flow

A complete election can be tested using the following sequence:

```text
1. Start Ganache
       ↓
2. Deploy Election Contract
       ↓
3. Start Backend
       ↓
4. Start React Frontend
       ↓
5. Connect Admin MetaMask Wallet
       ↓
6. Create Election
       ↓
7. Add Candidates
       ↓
8. Start Election
       ↓
9. Connect Voter Wallet
       ↓
10. Vote
       ↓
11. Verify One-Vote Restriction
       ↓
12. End Election
       ↓
13. Calculate Winner
       ↓
14. Save Winner in MongoDB
       ↓
15. Display Results
```

---



# 📊 Project Highlights

This project demonstrates practical knowledge of:

* Blockchain application development
* Smart contract development
* Solidity
* Ethereum-compatible networks
* Truffle
* Web3.js
* MetaMask integration
* React.js
* REST APIs
* Node.js
* Express.js
* MongoDB
* Git and GitHub
* Full-stack application architecture
* Blockchain and database synchronization

---

# 🔮 Future Improvements

Potential improvements include:

* Election history dashboard
* Automatic smart-contract deployment for new elections
* Public blockchain explorer links for verification
* Student identity verification
* Role-based access control
* Cloud deployment with CI/CD

---





### Technologies

`React` `Node.js` `Express` `MongoDB` `Solidity` `Truffle` `Web3.js` `MetaMask` `Ganache` `Tailwind CSS`

