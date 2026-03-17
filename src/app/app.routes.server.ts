import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Prerender,

  },
  {
    path: 'sobre/:id',
    renderMode: RenderMode.Client
  }
];
