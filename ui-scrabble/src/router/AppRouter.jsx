import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { StartScreenView, GameScreenView, EndScreenView } from '../views'

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/startScreen" element={<StartScreenView />} />
        <Route path="/game" element={<GameScreenView />} />
        <Route path="/end" element={<EndScreenView />} />
        <Route path="*" element={<Navigate to="/startScreen" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
