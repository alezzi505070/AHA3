/* eslint-disable react-refresh/only-export-components -- runs only while building the site */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export { NOT_FOUND, ROUTES, SITE_NAME, SITE_URL } from '@/lib/routes';
export { schemaFor } from '@/lib/schema';

export const render = (path: string) =>
  renderToString(
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>,
  );
