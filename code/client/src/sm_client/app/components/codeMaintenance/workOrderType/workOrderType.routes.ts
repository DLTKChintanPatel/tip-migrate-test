import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./workOrderType.component').then(m => m.WorkOrderType),
        children: [
            {
                path: '',
                redirectTo: 'workordertypequery',
                pathMatch: 'full'
            },
            {
                path: 'workordertypequery',
                loadComponent: () => import('./workOrderTypeQuery/workOrderTypeQuery.component').then(m => m.WorkOrderTypeQuery)
            },
            {
                path: 'workordertypelist',
                loadComponent: () => import('./workOrderTypeList/workOrderTypeList.component').then(m => m.WorkOrderTypeList)
            },
            {
                path: 'workordertypeformview',
                loadComponent: () => import('./workOrderTypeFormView/workOrderTypeFormView.component').then(m => m.WorkOrderTypeFormView)
            }
        ]
    }
];

export const WorkOrderTypeRoutes = applyUnsavedChangesGuard(routes);
