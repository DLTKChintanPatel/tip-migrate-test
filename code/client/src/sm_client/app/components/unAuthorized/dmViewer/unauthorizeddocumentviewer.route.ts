// MIGRATION: Converted from UI-Router to Angular Router
// Unauthorized document viewer route - uses same DocumentViewer components as authorized route
import { Routes } from '@angular/router';

export const unauthorizedDocumentViewerRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('../../documentViewer/documentViewer.component').then(m => m.DocumentViewer),
    children: [
      {
        path: '',
        redirectTo: 'unauthorizeddocumentviewerquery',
        pathMatch: 'full'
      },
      {
        path: 'unauthorizeddocumentviewerquery',
        loadComponent: () => import('../../documentViewer/documentViewerQuery/documentViewerQuery.component').then(m => m.DocumentViewerQuery)
      },
      {
        path: 'unauthorizeddocumentviewerlist',
        loadComponent: () => import('../../documentViewer/documentViewerList/documentViewerList.component').then(m => m.DocumentViewerList)
      }
    ]
  }
];
