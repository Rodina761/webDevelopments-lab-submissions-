import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './style.css';

// Render the app inside the root div in index.html.
const root = createRoot(document.getElementById('root'));
root.render(<App />);
