import { Routes } from "@angular/router";

export const DefectCodeRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./defectCode.component').then(m => m.DefectCode),
        children: [
            {
                path: '',
                redirectTo: 'defectcodequery',
                pathMatch: 'full'
            },
            {
                path: 'defectcodequery',
                loadComponent: () => import('./defectCodeQuery/defectCodeQuery.component').then(m => m.DefectCodeQuery)
            },
            {
                path: 'defectcodelist',
                loadComponent: () => import('./defectCodeList/defectCodeList.component').then(m => m.DefectCodeList)
            },
            {
                path: 'defectcodeformview',
                loadComponent: () => import('./defectCodeFormView/defectCodeFormView.component').then(m => m.DefectCodeFormView)
            }
        ]
    }
];
