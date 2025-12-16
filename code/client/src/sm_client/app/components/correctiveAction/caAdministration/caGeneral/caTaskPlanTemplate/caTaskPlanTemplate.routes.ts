import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./caTaskPlanTemplate.component').then(m => m.CaTaskPlanTemplate),
    children: [
      {
        path: '',
        redirectTo: 'cataskplantemplatequery',
        pathMatch: 'full'
      },
      {
        path: 'cataskplantemplateformview',
        loadComponent: () => import('./caTaskPlanTemplateFormView/caTaskPlanTemplateFormView.component').then(m => m.CaTaskPlanTemplateFormView)
      },
      {
        path: 'cataskplantemplatelist',
        loadComponent: () => import('./caTaskPlanTemplateList/caTaskPlanTemplateList.component').then(m => m.CaTaskPlanTemplateList)
      },
      {
        path: 'cataskplantemplatequery',
        loadComponent: () => import('./caTaskPlanTemplateQuery/caTaskPlanTemplateQuery.component').then(m => m.CaTaskPlanTemplateQuery)
      }
    ]
  }
];

export const CaTaskPlanTemplateRoute = applyUnsavedChangesGuard(routes);
