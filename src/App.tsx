import { useStore } from './stores/useStore';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

export default function App() {
  const { isAuthenticated } = useStore();
  return isAuthenticated ? <Dashboard /> : <Login />;
}