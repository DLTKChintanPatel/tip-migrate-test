import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./repair.component').then(m => m.Repair),
    children: [
      {
        path: '',
        redirectTo: 'repairquery',
        pathMatch: 'full'
      },
      {
        path: 'repairquery',
        loadComponent: () => import('./repairQuery/repairQuery.component').then(m => m.RepairQuery)
      },
      {
        path: 'repairlist',
        loadComponent: () => import('./repairList/repairList.component').then(m => m.RepairList)
      },
      {
        path: 'repairformview',
        loadComponent: () => import('./repairFormView/repairFormView.component').then(m => m.RepairFormView)
      }
    ]
  }
];

export const RepairRoute = applyUnsavedChangesGuard(routes);
