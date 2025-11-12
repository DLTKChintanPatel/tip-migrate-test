// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const ncTaskPlanTemplateRoute: Routes = [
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
