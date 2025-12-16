import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: '',
    loadComponent: () => import("./riskAssessmentLevel.component").then(m => m.RiskAssessmentLevel),
    children: [
        {
            path: '',
            redirectTo: 'mdriskassessmentlevelquery',
            pathMatch: 'full'
        },
        {
            path: 'mdriskassessmentlevelquery',
            loadComponent: () => import('./riskAssessmentLevelQuery/riskAssessmentLevelQuery.component').then(m => m.RiskAssessmentLevelQuery)
        },
        {
            path: 'mdriskassessmentlevellist',
            loadComponent: () => import('./riskAssessmentLevelList/riskAssessmentLevelList.component').then(m => m.RiskAssessmentLevelList)
        },
        {
            path: 'mdriskassessmentlevelformview',
            loadComponent: () => import('./riskAssessmentLevelFormView/riskAssessmentLevelFormView.component').then(m => m.RiskAssessmentLevelFormView)
        }
    ]
}]
export const RiskAssessmentLevelRoute = applyUnsavedChangesGuard(routes);
