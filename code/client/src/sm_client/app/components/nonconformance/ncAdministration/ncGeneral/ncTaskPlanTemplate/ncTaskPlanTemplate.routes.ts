import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./ncTaskPlanTemplate.component').then(m => m.NcTaskPlanTemplate),
    children: [
      {
        path: '',
        redirectTo: 'nctaskplantemplatequery',
        pathMatch: 'full'
      },
      {
        path: 'nctaskplantemplatequery',
        loadComponent: () => import('./ncTaskPlanTemplateQuery/ncTaskPlanTemplateQuery.component').then(m => m.NcTaskPlanTemplateQuery)
      },
      {
        path: 'nctaskplantemplatelist',
        loadComponent: () => import('./ncTaskPlanTemplateList/ncTaskPlanTemplateList.component').then(m => m.NcTaskPlanTemplateList)
      },
      {
        path: 'nctaskplantemplateformview',
        loadComponent: () => import('./ncTaskPlanTemplateFormView/ncTaskPlanTemplateFormView.component').then(m => m.NcTaskPlanTemplateFormView)
      }
    ]
  }
];

export const ncTaskPlanTemplateRoute = applyUnsavedChangesGuard(routes);
