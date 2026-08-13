# Blockchain Voting System

A decentralized voting application built using **React, Node.js,
MongoDB, and Ethereum blockchain**. The project allows an admin to
create and manage an election, while voters connect their MetaMask
wallets to cast votes. The actual voting process is handled by a
Solidity smart contract.

## Features

-   Admin wallet-based access for managing elections.
-   Create elections and add candidates.
-   Start and end elections through the smart contract.
-   One wallet can vote only once in an election.
-   Winner and candidate vote counts are calculated from the blockchain.
-   MongoDB stores election metadata and completed-election results.

## Technology Stack

  Layer                  Technology
  ---------------------- ------------------
  Frontend               React.js
  Build Tool             Vite
  Styling                Tailwind CSS
  Blockchain             Ethereum Sepolia
  Smart Contract         Solidity
  Blockchain Framework   Truffle
  Blockchain Library     Web3.js
  Wallet                 MetaMask
  Local Blockchain       Ganache
  Backend                Node.js
  API                    Express.js
  Database               MongoDB Atlas
  HTTP Client            Axios
  Notifications          React Toastify
  Version Control        Git + GitHub
  Frontend Hosting       Vercel
  Backend Hosting        Render

## How the Project Works

### 1. Admin creates an election

The admin connects the authorized MetaMask wallet and creates an
election.

Election information such as:

-   Title
-   Description
-   Contract address
-   Status
-   Winner

is stored in MongoDB.

### 2. Admin adds candidates

The admin adds candidate name and party.

Candidate information and vote counts are maintained by the Solidity
smart contract.

### 3. Admin starts the election

Once the candidates are added, the admin starts the election.

The election status is synchronized between the smart contract and
MongoDB.

### 4. Voter connects MetaMask

A voter opens the application and connects MetaMask.

For the deployed version, MetaMask must be connected to **Ethereum
Sepolia**.

### 5. Voter casts a vote

The voter selects a candidate and confirms the transaction in MetaMask.

``` text
React
  ↓
Web3.js
  ↓
MetaMask
  ↓
Election Smart Contract
  ↓
Vote recorded on Ethereum
```

The smart contract maintains voter information and prevents the same
wallet from voting more than once.

### 6. Admin ends the election

The admin ends the election through the Admin page.

The smart contract calculates the winner and returns:

``` text
Winner Name
Winner Party
Winner Votes
```

The frontend sends this winner information to the backend, which stores
the completed election result in MongoDB.

### 7. Results page

The Results page displays:

-   Total votes
-   Number of candidates
-   Election status
-   Winner
-   Winner party
-   Winner vote count
-   Candidate-wise vote counts

## Blockchain and MongoDB Roles

The two systems have different responsibilities.

### Blockchain stores

-   Admin wallet
-   Candidate information
-   Vote counts
-   Voter voting state
-   Election state
-   Winner calculation

### MongoDB stores

-   Election title
-   Election description
-   Contract address
-   Election status
-   Winner summary
-   Created and updated timestamps

The **blockchain is responsible for the actual voting data and winner
calculation**. MongoDB is mainly used for application-level election
information and storing the completed result.

## Project Structure

``` text
Blockchain-Voting-System/
│
├── voting-frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── web3.js
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── contracts/
│   └── Election.sol
│
├── migrations/
│   └── 2_deploy_contract.js
│
├── build/
│   └── contracts/
│       └── Election.json
│
├── truffle-config.js
├── package.json
├── .gitignore
└── README.md
```

## Local Setup

### 1. Clone the repository

``` bash
git clone https://github.com/rishitakarna28/Blockchain-Voting-System.git
cd Blockchain-Voting-System
```

### 2. Install backend dependencies

``` bash
cd backend
npm install
```

Create a `.env` file:

``` env
PORT=3000
MONGODB_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
```

Start the backend:

``` bash
npm run dev
```

Backend runs on:

``` text
http://localhost:3000
```

### 3. Install frontend dependencies

Open another terminal:

``` bash
cd voting-frontend
npm install
npm run dev
```

Frontend runs on:

``` text
http://localhost:5173
```

### 4. Run the blockchain locally

Start Ganache and connect MetaMask to the Ganache network.

From the project root:

``` bash
truffle compile
truffle migrate --reset
```

Update the deployed contract address in:

``` text
voting-frontend/src/services/web3.js
```

## Deployment

### Smart Contract

The final application uses **Ethereum Sepolia**.

Compile:

``` bash
truffle compile
```

Deploy:

``` bash
truffle migrate --reset --network sepolia
```

After deployment, update the contract address in:

``` text
voting-frontend/src/services/web3.js
```

### Backend --- Render

The backend is deployed on Render.

Live backend:

**https://blockchain-voting-system-dx19.onrender.com**

MongoDB Atlas connection details are configured through Render
environment variables.

### Frontend --- Vercel

The frontend is deployed using Vercel.

Recommended settings:

``` text
Root Directory: voting-frontend
Build Command: npm run build
Output Directory: dist
```

If the frontend uses a Vite API environment variable:

``` env
VITE_API_URL=https://blockchain-voting-system-dx19.onrender.com/api
```

## Creating a New Election

The current smart contract follows this lifecycle:

``` text
Not Started
     ↓
Running
     ↓
Ended
```

After an election is ended, a fresh election should use a **new smart
contract deployment**.

``` bash
truffle migrate --reset --network sepolia
```

Then update the new contract address in `web3.js` and redeploy the
frontend.

## Limitations

-   The system provides one-vote-per-wallet, but it does not verify the
    real-world identity of the wallet owner.
-   This is an academic/portfolio project and has not undergone a formal
    smart-contract security audit.
-   It is not intended for real government or legally binding elections.

## Future Improvements

1.  Election history and multiple-election management.
2.  Better identity verification and role-based access control.
3.  Automated testing, CI/CD, and smart-contract security auditing.
4.  Improved election scheduling and tie handling.
5.  Docker-based deployment and improved scalability.

## Deployment Links

**GitHub:**\
https://github.com/rishitakarna28/Blockchain-Voting-System

**Backend API:**\
https://blockchain-voting-system-dx19.onrender.com

**Frontend:**\
Add the final Vercel URL here.
