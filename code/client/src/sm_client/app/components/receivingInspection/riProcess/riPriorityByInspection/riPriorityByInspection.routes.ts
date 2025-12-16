import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./riPriorityByInspection.component').then(m => m.RiPriorityByInspection),
    children: [
      {
        path: '',
        redirectTo: 'riprioritybyinspectionquery',
        pathMatch: 'full'
      },
      {
        path: 'riprioritybyinspectionquery',
        loadComponent: () => import('./riPriorityByInspectionQuery/riPriorityByInspectionQuery.component').then(m => m.RiPriorityByInspectionQuery)
      },
      {
        path: 'riprioritybyinspectionlist',
        loadComponent: () => import('./riPriorityByInspectionList/riPriorityByInspectionList.component').then(m => m.RiPriorityByInspectionList)
      },
      {
        path: 'riprioritybyinspectionformview',
        loadComponent: () => import('./riPriorityByInspectionFormView/riPriorityByInspectionFormView.component').then(m => m.RiPriorityByInspectionFormView)
      }
    ]
  }
];

export const riPriorityByInspectionRoute = applyUnsavedChangesGuard(routes);
