import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { CreditsProvider } from './context/CreditsContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <CreditsProvider>
        <App />
      </CreditsProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
