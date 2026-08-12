import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="bg-blue-700 shadow-lg">

            <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

                <h1 className="text-white text-2xl font-bold">
                    🗳 Blockchain Voting
                </h1>

                <div className="space-x-6 text-white">
                    <Link to="/" className="hover:text-yellow-300">Home</Link>
                    <Link to="/admin" className="hover:text-yellow-300">Admin</Link>
                    <Link to="/vote" className="hover:text-yellow-300">Vote</Link>
                    <Link to="/results" className="hover:text-yellow-300">Results</Link>
                </div>

            </div>

        </nav>
    );
}

export default Navbar;