import React from 'react';
import {createRoot} from 'react-dom/client';
import './config.js';
import './app.js';
import './index.css';
import App from './App';
const root=document.getElementById('vorian-hero-root');
if(root)createRoot(root).render(<App/>);
