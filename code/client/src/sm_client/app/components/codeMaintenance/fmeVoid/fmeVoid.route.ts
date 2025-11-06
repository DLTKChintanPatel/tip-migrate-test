import { Routes } from '@angular/router';

/**
 * FME Void Screen Routes (Tier 3)
 *
 * Defines routes for the FME Void screen and its child views.
 * Colocated with the fmeVoid component for better maintainability.
 */
export const FmeVoidRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeVoid.component').then(m => m.FmeVoid),
    children: [
      {
        path: '',
        redirectTo: 'fmevoidlist',
        pathMatch: 'full'
      },
      {
        path: 'fmevoidlist',
        loadComponent: () => import('./fmeVoidList/fmeVoidList.component').then(m => m.FmeVoidList)
      },
      {
        path: 'fmevoidformview',
        loadComponent: () => import('./fmeVoidFormView/fmeVoidFormView.component').then(m => m.FmeVoidFormView)
      },
      {
        path: 'fmevoidquery',
        loadComponent: () => import('./fmeVoidQuery/fmeVoidQuery.component').then(m => m.FmeVoidQuery)
      }
    ]
  }
];
