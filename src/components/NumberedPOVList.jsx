import React, { useState } from 'react';

export default function NumberedPOVList() {
  // State to hold all the points added by the user
  const [points, setPoints] = useState([]);

  // State to hold the current input value from the textarea
  const [input, setInput] = useState('');

  // Function to add the current input as a new point in the list
  const addPoint = () => {
    // Prevent adding empty or whitespace-only points
    if (input.trim() === '') return;

    // Append the trimmed input to the points array
    setPoints([...points, input.trim()]);

    // Clear the input box after adding the point
    setInput('');
  };

  // Handle key presses in the textarea
  // Specifically, if Enter is pressed, add the point and prevent a new line
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Prevent default Enter behavior (newline)
      addPoint();         // Add the point to the list
    }
  };

  return (
    <div>
      <h2>Your Points</h2>

      {/* Textarea for user to type their point */}
      <textarea
        value={input}                      // Controlled component value bound to input state
        onChange={(e) => setInput(e.target.value)}  // Update input state on each keystroke
        onKeyDown={handleKeyDown}          // Handle Enter key to add point
        placeholder="Write your point here..." // Placeholder text
        rows={3}                           // Height of textarea (3 lines)
        style={{ width: '100%', marginBottom: '8px' }} // Inline styling for full width and spacing
      />

      {/* Button to add the current input as a point */}
      <button onClick={addPoint}>Add Point</button>

      {/* Ordered list to display all points */}
      <ol style={{ marginTop: '16px' }}>
        {/* Map over points array and render each as a list item */}
        {points.map((point, index) => (
          <li key={index}>{point}</li>  // Use index as key (ok here since list only grows)
        ))}
      </ol>
    </div>
  );
}
