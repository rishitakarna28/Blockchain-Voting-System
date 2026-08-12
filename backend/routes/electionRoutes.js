import express from "express";

import {
    createElection,
    getAllElections,
    getCurrentElection,
    startElectionDB,
endElectionDB
} from "../controllers/electionController.js";

const router = express.Router();

router.post("/", createElection);

router.get("/", getAllElections);
router.get("/current", getCurrentElection);
router.put("/start", startElectionDB);

router.put("/end", endElectionDB);

export default router;