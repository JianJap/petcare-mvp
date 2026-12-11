import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import App from './App';

const params = new URLSearchParams(window.location.search);
const initialView = params.get('view') || 'catalogo';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App initialView={initialView} />
  </React.StrictMode>
);
