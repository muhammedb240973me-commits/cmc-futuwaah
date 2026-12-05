import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Responses from './pages/Responses'
import Topics from './pages/Topics'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col justify-between">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/responses" element={<Responses />} />
          <Route path="/topics" element={<Topics />} />
        </Routes>

        <footer className="border-t border-slate-200/80 bg-white py-5 px-4 text-center text-xs text-slate-500 space-y-2">
          <p className="font-medium text-slate-700">
            Futuwaah Circle CMC • SSF Calicut Medical College Unit
          </p>
        </footer>
      </div>
    </BrowserRouter>
  )
}