import mongoose from "mongoose";

const electionSchema = new mongoose.Schema({

    title: { type: String, required: true },
 contractAddress: { type: String, required: true },
status: {  type: String, enum: ["Not Started", "Running", "Ended"], default: "Not Started" },
    winner: { name: {  type: String, default: "" },
  party: {  type: String, default: "" },
 votes: {  type: Number, default: 0 }  } }, { timestamps: true });

export default mongoose.model("Election", electionSchema);