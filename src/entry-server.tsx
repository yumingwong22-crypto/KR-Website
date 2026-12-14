import React, { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { SanityDataProvider } from './context/SanityContext';
import { SanityPost } from './lib/sanity';

export interface RenderOptions {
  url: string;
  initialPosts?: SanityPost[];
}

export function render({ url, initialPosts }: RenderOptions) {
  const html = renderToString(
    <StrictMode>
      <SanityDataProvider initialPosts={initialPosts}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </SanityDataProvider>
    </StrictMode>
  );

  return { html };
}
