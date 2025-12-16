import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./workCenter.component').then(m => m.WorkCenter),
        children: [
            {
                path: '',
                redirectTo: 'workcenterquery',
                pathMatch: 'full'
            },
            {
                path: 'workcenterquery',
                loadComponent: () => import('./workCenterQuery/workCenterQuery.component').then(m => m.WorkCenterQuery)
            },
            {
                path: 'workcenterlist',
                loadComponent: () => import('./workCenterList/workCenterList.component').then(m => m.WorkCenterList)
            },
            {
                path: 'workcenterformview',
                loadComponent: () => import('./workCenterFormView/workCenterFormView.component').then(m => m.WorkCenterFormView)
            }
        ]
    }
];

export const WorkCenterRoutes = applyUnsavedChangesGuard(routes);
