import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./planningType.component').then(m => m.PlanningType),
    children: [
      {
        path: '',
        redirectTo: 'planningtypequery',
        pathMatch: 'full'
      },
      {
        path: 'planningtypequery',
        loadComponent: () => import('./planningTypeQuery/planningTypeQuery.component').then(m => m.PlanningTypeQuery)
      },
      {
        path: 'planningtypelist',
        loadComponent: () => import('./planningTypeList/planningTypeList.component').then(m => m.PlanningTypeList)
      },
      {
        path: 'planningtypeformview',
        loadComponent: () => import('./planningTypeFormView/planningTypeFormView.component').then(m => m.PlanningTypeFormView)
      }
    ]
  }
];

export const PlanningTypeRoute = applyUnsavedChangesGuard(routes);
