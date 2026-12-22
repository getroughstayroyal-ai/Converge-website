import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { restoreSpaRedirectPath } from './types/navigation';

restoreSpaRedirectPath();

createRoot(document.getElementById('root')!).render(<App />);
