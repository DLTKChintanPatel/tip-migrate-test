import { Routes } from '@angular/router';

export const FindingCodeRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./findingCode.component').then(m => m.FindingCode),
        children: [
            {
                path: '',
                redirectTo: 'findingcodequery',
                pathMatch: 'full'
            },
            {
                path: 'findingcodequery',
                loadComponent: () => import('./findingCodeQuery/findingCodeQuery.component').then(m => m.FindingCodeQuery)
            },
            {
                path: 'findingcodelist',
                loadComponent: () => import('./findingCodeList/findingCodeList.component').then(m => m.FindingCodeList)
            },
            {
                path: 'findingcodeformview',
                loadComponent: () => import('./findingCodeFormView/findingCodeFormView.component').then(m => m.FindingCodeFormView)
            }
        ]
    }
];
