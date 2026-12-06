function Scoreboard({ candidates, onReset }) {
  const totalVotes = candidates.reduce((total, candidate) => total + candidate.votes, 0);
  const maxVotes = Math.max(...candidates.map((candidate) => candidate.votes));
  const leaders = candidates.filter((candidate) => candidate.votes === maxVotes && maxVotes > 0);

  return (
    <div className="scoreboard">
      <p className="scoreboard-line">
        סה"כ קולות: <strong>{totalVotes}</strong>
      </p>

      {totalVotes > 0 && (
        <p className="scoreboard-line">
          {leaders.length > 1 ? 'מובילות:' : 'מובילה:'}{' '}
          <strong>{leaders.map((leader) => leader.name).join(', ')}</strong>
        </p>
      )}

      <button className="btn-reset" onClick={onReset} disabled={totalVotes === 0}>
        איפוס
      </button>
    </div>
  );
}

export default Scoreboard;