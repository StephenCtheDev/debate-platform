import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const [debateTopic, setDebateTopic] = useState('');
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!debateTopic.trim()) return;
    const debateId = Date.now().toString(); // temporary ID
    // Navigate to "invite" page for the second person
    navigate(`/join/${debateId}`, { state: { debateTopic } });
  };

  return (
    <div>
      <h1>Start a Debate</h1>
      <textarea
        placeholder="Enter your debate topic..."
        value={debateTopic}
        onChange={(e) => setDebateTopic(e.target.value)}
        rows={4}
        cols={40}
      />
      <br />
      <button onClick={handleSubmit}>Send Debate Request</button>
    </div>
  );
}

export default HomePage;
