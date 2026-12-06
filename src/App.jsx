import { useState } from 'react';
import Candidate from './components/Candidiate';
import Scoreboard from './components/Scoreboard';
import './App.css';

function App() {
  const [candidates, setCandidates] = useState([
    { id: 1, name: 'שרה', image: '💗', votes: 0 },
    { id: 2, name: 'רבקה', image: '🌸', votes: 0 },
    { id: 3, name: 'רחל', image: '⭐', votes: 0 },
    { id: 4, name: 'לאה', image: '🦋', votes: 0 },
  ]);

  const handleVote = (id) => {
    setCandidates(candidates.map(candidate =>
      candidate.id === id ? { ...candidate, votes: candidate.votes + 1 } : candidate
    ));
  };

  const handleReset = () => {
    setCandidates(candidates.map(candidate => ({ ...candidate, votes: 0 })));
  };

  const handleUndoVote = (id) => {
    setCandidates(candidates.map(candidate =>
      candidate.id === id && candidate.votes > 0 ? { ...candidate, votes: candidate.votes - 1 } : candidate
    ));
  };

  const maxVotes = Math.max(...candidates.map(candidate => candidate.votes));

  return (
    <div className="app-container">
      <h1>בחירות לוועד כיתה</h1>

      <div className="content-wrapper">
        <Scoreboard candidates={candidates} onReset={handleReset} />

        <div className="candidates-row">
          {candidates.map(candidate => (
            <Candidate
              key={candidate.id}
              candidate={candidate}
              isLeader={candidate.votes === maxVotes && maxVotes > 0}
              onVote={() => handleVote(candidate.id)}
              undoVote={() => handleUndoVote(candidate.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;