import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';
import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./titleOccupation.component').then(m => m.TitleOccupation),
    children: [
      {
        path: '',
        redirectTo: 'titleoccupationquery',
        pathMatch: 'full'
      },
      {
        path: 'titleoccupationquery',
        loadComponent: () => import('./titleOccupationQuery/titleOccupationQuery.component').then(m => m.TitleOccupationQuery)
      },
      {
        path: 'titleoccupationlist',
        loadComponent: () => import('./titleOccupationList/titleOccupationList.component').then(m => m.TitleOccupationList)
      },
      {
        path: 'titleoccupationdetails',
        loadComponent: () => import('./titleOccupationDetails/titleOccupationDetails.component').then(m => m.TitleOccupationDetails)
      }
    ]
  }
];

export const TitleOccupationRoute = applyUnsavedChangesGuard(routes);
