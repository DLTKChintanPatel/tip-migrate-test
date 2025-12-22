import { Routes } from '@angular/router';

export const PartCriticalityCodeRoutes: Routes = [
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
