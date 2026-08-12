import Election from "../models/Election.js";

export const createElection = async (req, res) => {

    try {

        const election = await Election.create(req.body);

        res.status(201).json(election);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

export const getAllElections = async (req, res) => {

    try {

        const elections = await Election.find();

        res.json(elections);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
export const getCurrentElection = async (req, res) => {

    try {

        const election = await Election.findOne({

            status: "Running"

        });

        if (!election) {

            return res.status(404).json({

                message: "No Running Election"

            });

        }

        res.json(election);

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};
export const startElectionDB = async (req, res) => {

    try {

        const election = await Election.findOneAndUpdate(
            {},
            { status: "Running" },
            { new: true, sort: { createdAt: -1 } }
        );

        res.json(election);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};
export const endElectionDB = async (req, res) => {
      
    try {
        const {
            winnerName,
            winnerParty,
            winnerVotes

        } = req.body;
        const election = await Election.findOneAndUpdate( {},
            {
                status: "Ended",
                winner: {
                    name: winnerName,
                    party: winnerParty,
                    votes: winnerVotes
                }
            },
            {
                new: true,
                sort: { createdAt: -1 }
            }
        );
      res.json(election);
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};