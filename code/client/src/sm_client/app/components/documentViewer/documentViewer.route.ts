// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const documentViewerRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./documentViewer.component').then(m => m.DocumentViewer),
    children: [
      {
        path: '',
        redirectTo: 'documentviewerquery',
        pathMatch: 'full'
      },
      {
        path: 'documentviewerquery',
        loadComponent: () => import('./documentViewerQuery/documentViewerQuery.component').then(m => m.DocumentViewerQuery)
      },
      {
        path: 'documentviewerlist',
        loadComponent: () => import('./documentViewerList/documentViewerList.component').then(m => m.DocumentViewerList)
      }
    ]
  }
];
