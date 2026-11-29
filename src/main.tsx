import {createRoot} from 'react-dom/client';
import CloakConsole from './CloakConsole.tsx';
import './console.css';

import { initAppCheck } from './lib/firebase';
initAppCheck();

createRoot(document.getElementById('root')!).render(<CloakConsole />);
