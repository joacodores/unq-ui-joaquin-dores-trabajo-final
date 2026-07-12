import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { StartScreenView } from '../views';


export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/startScreen"
          element={<StartScreenView />}
        />
        
        <Route path="*" element={<Navigate to="/startScreen" replace />} />{' '}
        {/* fallback para rutas no encontradas dentro de la sección publica */}
      </Routes>
    </BrowserRouter>
  );
};