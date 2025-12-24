import { Routes } from '@angular/router';

export const ProcessCodeRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./processCode.component').then(m => m.ProcessCode),
        children: [
            {
                path: '',
                redirectTo: 'processcodequery',
                pathMatch: 'full'
            },
            {
                path: 'processcodequery',
                loadComponent: () => import('./processCodeQuery/processCodeQuery.component').then(m => m.ProcessCodeQuery)
            },
            {
                path: 'processcodelist',
                loadComponent: () => import('./processCodeList/processCodeList.component').then(m => m.ProcessCodeList)
            },
            {
                path: 'processcodeformview',
                loadComponent: () => import('./processCodeFormView/processCodeFormView.component').then(m => m.ProcessCodeFormView)
            }
        ]
    }
];
