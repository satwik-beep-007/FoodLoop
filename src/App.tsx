import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AuthProvider, useAuth } from './context/AuthContext';

import Dashboard from './Pages/DashBoard';
import LoginPage from './Pages/LoginPage';
import Order from './Pages/Order';
import TransactionsPage from './Pages/TransactionsPage';
import ProfilePage from './Pages/ProfilePage';
import ChickenPage from './Pages/ChickenPage';
import FruitsPage from './Pages/FruitsPage';
import VegetablesPage from './Pages/VegetablesPage';
import WishlistPage from './Pages/WishlistPage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <>{children}</> : <Navigate to="/" replace />;
}

function AppRoutes() {
  const { isLoggedIn } = useAuth();

  return (
    <Routes>
      <Route path="/" element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <LoginPage />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/chicken" element={<ProtectedRoute><ChickenPage /></ProtectedRoute>} />
      <Route path="/fruits" element={<ProtectedRoute><FruitsPage /></ProtectedRoute>} />
      <Route path="/vegetables" element={<ProtectedRoute><VegetablesPage /></ProtectedRoute>} />
      <Route path="/order" element={<ProtectedRoute><Order /></ProtectedRoute>} />
      <Route path="/wishlist" element={<ProtectedRoute><WishlistPage /></ProtectedRoute>} />
      <Route path="/transactions" element={<ProtectedRoute><TransactionsPage /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Router>
            <AppRoutes />
          </Router>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
