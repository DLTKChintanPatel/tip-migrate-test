import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./motd.component').then(m => m.Motd),
    children: [
      {
        path: '',
        redirectTo: 'motdquery',
        pathMatch: 'full'
      },
      {
        path: 'motdquery',
        loadComponent: () => import('./motdQuery/motdQuery.component').then(m => m.MotdQuery)
      },
      {
        path: 'motdlist',
        loadComponent: () => import('./motdList/motdList.component').then(m => m.MotdList)
      },
      {
        path: 'motddetail',
        loadComponent: () => import('./motddetail/motdDetail.component').then(m => m.MotdDetail)
      },
      {
        path: 'motdpopup',
        loadComponent: () => import('./motdPopUp/motdPopUp.component').then(m => m.MotdPopUp)
      }
    ]
  }
];

export const MotdRoute = applyUnsavedChangesGuard(routes);
