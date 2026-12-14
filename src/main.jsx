import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from './site.jsx';
import './style.css';

const root = document.getElementById('root');
if (root) hydrateRoot(root, <App url={window.location.pathname} />);
