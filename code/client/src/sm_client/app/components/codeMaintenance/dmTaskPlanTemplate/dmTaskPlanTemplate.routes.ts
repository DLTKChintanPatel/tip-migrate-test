import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./dmTaskPlanTemplate.component').then(m => m.DmTaskPlanTemplate),
    children: [
        {
            path: "",
            redirectTo: 'dmtaskplantemplatequery',
            pathMatch: 'full'
        },
        {
            path: 'dmtaskplantemplatequery',
            loadComponent: () => import('./dmTaskPlanTemplateQuery/dmTaskPlanTemplateQuery.component').then(m => m.DmTaskPlanTemplateQuery)
        },
        {
            path: 'dmtaskplantemplatelist',
            loadComponent: () => import('./dmTaskPlanTemplateList/dmTaskPlanTemplateList.component').then(m => m.DmTaskPlanTemplateList)
        },
        {
            path: 'dmtaskplantemplateformview',
            loadComponent: () => import('./dmTaskPlanTemplateFormView/dmTaskPlanTemplateFormView.component').then(m => m.DmTaskPlanTemplateFormView)
        }
    ]
}];
export const DmTaskPlanTemplateRoute = applyUnsavedChangesGuard(routes);
