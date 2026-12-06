
function Candidiate({ candidate, isLeader, onVote, undoVote }) {
  return (
    <div className={`candidate-card ${isLeader ? 'leader' : ''}`}>
      <div className="candidate-emoji">{candidate.image}</div>
      <h2>{candidate.name}</h2>
      <p className="votes-count">קולות: {candidate.votes}</p>

      <div className="card-buttons">
        <button className="btn-vote" onClick={onVote}>
          הצבע
        </button>
        <button className="btn-undo" onClick={undoVote} disabled={candidate.votes === 0}>
          בטל קול
        </button>
      </div>
    </div>
  );
}

export default Candidiate;