import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./criteriaStatus.component').then(m => m.CriteriaStatus),
        children: [
            {
                path: '',
                redirectTo: 'criteriastatusquery',
                pathMatch: 'full'
            },
            {
                path: 'criteriastatusquery',
                loadComponent: () => import('./criteriaStatusQuery/criteriaStatusQuery.component').then(m => m.CriteriaStatusQuery)
            },
            {
                path: 'criteriastatuslist',
                loadComponent: () => import('./criteriaStatusList/criteriaStatusList.component').then(m => m.CriteriaStatusList)
            },
            {
                path: 'criteriastatusformview',
                loadComponent: () => import('./criteriaStatusFormView/criteriaStatusFormView.component').then(m => m.CriteriaStatusFormView)
            }
        ]
    }
];
export const CriteriaStatusRoutes = applyUnsavedChangesGuard(routes);
