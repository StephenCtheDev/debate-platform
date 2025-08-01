import { useParams, useLocation } from 'react-router-dom';
import { useState } from 'react';

function POVPage() {
  // Grab the 'user' parameter from the URL (e.g., user1 or user2)
  const { user } = useParams();

  // Access the state passed from navigation (contains debate topic)
  const location = useLocation();

  // State to store all entered points (each item is a string)
  const [points, setPoints] = useState([]);

  // State to track current input field value
  const [input, setInput] = useState('');

  // Get debate topic from location state or default to "Unknown"
  const topic = location.state?.debateTopic || "Unknown";

  // Add the current input to the points list and clear the input
  const handleAddPoint = () => {
    if (input.trim() !== '') {
      // Append new point to array
      setPoints([...points, input.trim()]);
      // Clear input field
      setInput('');
    }
  };

  // On submit, alert the list of points for now (placeholder for future logic)
  const handleSubmitPOV = () => {
    alert("POV Submitted:\n" + points.map((pt, i) => `${i + 1}. ${pt}`).join('\n'));
  };

  return (
    <div>
      {/* Page heading based on the user type */}
      <h1>{user === 'user1' ? "Your POV" : "Opponent's POV"}</h1>

      {/* Display the debate topic */}
      <p><strong>Debate Topic:</strong> {topic}</p>

      {/* Input field for entering one point at a time */}
      <input
        type="text"
        placeholder="Enter a point..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {/* Button to add the entered point to the list */}
      <button onClick={handleAddPoint}>Add Point</button>

      {/* Render the list of points as a numbered list */}
      <ol>
        {points.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ol>

      {/* Submit button — for now it just shows an alert */}
      <button onClick={handleSubmitPOV}>Submit POV</button>
    </div>
  );
}

export default POVPage;



/*
import { useParams, useLocation } from 'react-router-dom';
import { useState } from 'react';



function POVPage() {
  const { user } = useParams();
  const location = useLocation();
  const [pov, setPov] = useState('');

  const topic = location.state?.debateTopic || "Unknown";

  return (
    <div>
      <h1>{user === 'user1' ? "Your POV" : "Opponent's POV"}</h1>
      <p><strong>Debate Topic:</strong> {topic}</p>
      <textarea
        placeholder="Enter your point of view..."
        value={pov}
        onChange={(e) => setPov(e.target.value)}
        rows={6}
        cols={50}
      />
      <br />
      <button onClick={() => alert("POV Submitted!")}>Submit POV</button>
    </div>
  );
}

export default POVPage;
*/
