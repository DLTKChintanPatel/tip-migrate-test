// Unauthorized document viewer route - uses same DocumentViewer components as authorized route
import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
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

export const unauthorizedDocumentViewerRoute = applyUnsavedChangesGuard(routes);
