function CandidateForm({

    name,
    party,
    setName,
    setParty,
    handleAddCandidate
}) {

    return (

        <div className="bg-white shadow-lg rounded-xl p-6">
     <h2 className="text-2xl font-bold mb-6"> Add Candidate </h2>
            <input
                className="w-full border rounded-lg p-3 mb-4"
                placeholder="Candidate Name"
                value={name}
                onChange={(e)=>setName(e.target.value)}/>
                  
  <input
        className="w-full border rounded-lg p-3 mb-4"
                placeholder="Party Name"
                value={party}
                onChange={(e)=>setParty(e.target.value)}
                 />

 <button  onClick={handleAddCandidate} 
    className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg w-full"  >
    Add Candidate </button>
     </div>

    );

}

export default CandidateForm;