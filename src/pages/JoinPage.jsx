import { useLocation, useParams, useNavigate } from 'react-router-dom';

function JoinPage() {
  const { debateId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const debateTopic = location.state?.debateTopic || "Unknown Topic";

  const acceptDebate = () => {
    navigate(`/pov/${debateId}/user1`, { state: { debateTopic } });
  };

  return (
    <div>
      <h1>Invitation to Debate</h1>
      <p><strong>Topic:</strong> {debateTopic}</p>
      <button onClick={acceptDebate}>Accept and Begin</button>
    </div>
  );
}

export default JoinPage;
