import { Routes } from '@angular/router';

export const DocumentManagementRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./documentManagement.component').then(m => m.DocumentManagement),
    children: [
      {
        path: '',
        redirectTo: 'dmprocess',
        pathMatch: 'full'
      },
      {
        path: 'dmprocess',
        loadChildren: () => import('./dmProcess/dmProcess.routes').then(m => m.dmProcessRoute)
      },
      {
        path: 'sessionvariables',
        loadComponent: () => import('./sessionVariables/sessionVariables.component').then(m => m.SessionVariables)
      }
    ]
  }
];
