import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { PromptQuest } from './pages/PromptQuest';
import { PromptGround } from './pages/PromptGround';
import { PromptStudio } from './pages/PromptStudio';
import { PromptLearning } from './pages/PromptLearning';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/quest" element={<PromptQuest />} />
        <Route path="/ground" element={<PromptGround />} />
        <Route path="/studio" element={<PromptStudio />} />
        <Route path="/learning" element={<PromptLearning />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
