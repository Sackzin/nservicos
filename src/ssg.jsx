import React from 'react';
import { renderToString } from 'react-dom/server';
import { App, ROUTES } from './site.jsx';

export function getStaticPages() {
  return ROUTES;
}

export function renderPage(path) {
  return renderToString(<App url={path} />);
}
