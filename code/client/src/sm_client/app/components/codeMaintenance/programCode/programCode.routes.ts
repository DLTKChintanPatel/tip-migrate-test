import { Routes } from "@angular/router";

export const ProgramCodeRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./programCode.component').then(m => m.ProgramCode),
        children: [
            {
                path: '',
                redirectTo: 'programcodequery',
                pathMatch: 'full'
            },
            {
                path: 'programcodequery',
                loadComponent: () => import('./programCodeQuery/programCodeQuery.component').then(m => m.ProgramCodeQuery)
            },
            {
                path: 'programcodelist',
                loadComponent: () => import('./programCodeList/programCodeList.component').then(m => m.ProgramCodeList)
            },
            {
                path: 'programcodeformview',
                loadComponent: () => import('./programCodeFormView/programCodeFormView.component').then(m => m.ProgramCodeFormView)
            }
        ]
    }
];
