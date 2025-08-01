import { useState } from 'react';

export default function DebateBox() {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    alert(`Your debate text:\n${text}`);
    setText('');
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your debate points here..."
        style={{ width: '300px', height: '100px', padding: '10px' }}
      />
      <br />
      <button onClick={handleSubmit} style={{ marginTop: '10px' }}>
        Send Debate Request
      </button>
    </div>
  );
}
