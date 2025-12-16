import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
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

export const documentViewerRoute = applyUnsavedChangesGuard(routes);
