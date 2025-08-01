// Import React Router components for routing functionality
import { Routes, Route } from 'react-router-dom';

// Import the main pages of the app
import HomePage from './pages/HomePage.jsx';
import JoinPage from './pages/JoinPage.jsx';
import POVPage from './pages/POVPage.jsx';

function App() {
  return (
    // Define all the route paths and their corresponding components
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/join/:debateId" element={<JoinPage />} />
      <Route path="/pov/:debateId/:user" element={<POVPage />} />
    </Routes>
  );
}

export default App;




/*
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import JoinPage from './pages/JoinPage.jsx';
import POVPage from './pages/POVPage.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/join/:debateId" element={<JoinPage />} />
      <Route path="/pov/:debateId/:user" element={<POVPage />} />
    </Routes>
  );
}

export default App;
*/


/*
import DebateBox from './components/DebateBox'

function App() {
  return (
    <>
      <h1 style={{ fontFamily: 'Arial', color: 'brightGreen' }}>
        Debate Platform
      </h1>
      <p style={{ fontSize: '18px' }}>
        Enter topic you wish to debate!
      </p>

      <DebateBox />
    </>
  )
}

export default App;
*/

