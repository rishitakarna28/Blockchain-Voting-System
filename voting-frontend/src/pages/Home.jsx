import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {

    const [election, setElection] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadElection();
    }, []);

    const loadElection = async () => {

        try {

            const res = await api.get("/elections/current");

            setElection(res.data);

        } catch (error) {

            console.log(error);

            setElection(null);

        } finally {

            setLoading(false);

        }

    };

    return (
        <>
            <Navbar />

            <div className="bg-gray-100 min-h-screen">

                <div className="max-w-6xl mx-auto py-20 text-center">

                    <h1 className="text-6xl font-bold text-blue-700">

                        {loading
                            ? "Loading..."
                            : election
                            ? election.title
                            : "Blockchain Voting System"}

                    </h1>

                    <p className="mt-6 text-gray-600 text-xl">

                        {loading
                            ? "Please wait..."
                            : election
                            ? election.description
                            : "No Active Election"}

                    </p>

                    {
                        election && (

                            <div className="mt-6">

                                <span className="bg-green-600 text-white px-5 py-2 rounded-full">

                                    {election.status}

                                </span>

                            </div>

                        )
                    }

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">

                        <Link to="/admin">

                            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition">

                                <h2 className="text-2xl font-bold">
                                    👨 Admin
                                </h2>

                                <p className="mt-3">
                                    Manage Election
                                </p>

                            </div>

                        </Link>

                        <Link to="/vote">

                            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition">

                                <h2 className="text-2xl font-bold">
                                    🗳 Vote
                                </h2>

                                <p className="mt-3">
                                    Cast Your Vote
                                </p>

                            </div>

                        </Link>

                        <Link to="/results">

                            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition">

                                <h2 className="text-2xl font-bold">
                                    📊 Results
                                </h2>

                                <p className="mt-3">
                                    View Winner
                                </p>

                            </div>

                        </Link>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );

}

export default Home;