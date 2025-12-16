import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./partCriticalityCode.component').then(m => m.PartCriticalityCode),
        children: [
            {
                path: '',
                redirectTo: 'partcriticalitycodequery',
                pathMatch: 'full'
            },
            {
                path: 'partcriticalitycodequery',
                loadComponent: () => import('./partCriticalityCodeQuery/partCriticalityCodeQuery.component').then(m => m.PartCriticalityCodeQuery)
            },
            {
                path: 'partcriticalitycodelist',
                loadComponent: () => import('./partCriticalityCodeList/partCriticalityCodeList.component').then(m => m.PartCriticalityCodeList)
            },
            {
                path: 'partcriticalitycodeformview',
                loadComponent: () => import('./partCriticalityCodeFormView/partCriticalityCodeFormView.component').then(m => m.PartCriticalityCodeFormView)
            }
        ]
    }
];

export const PartCriticalityCodeRoutes = applyUnsavedChangesGuard(routes);
