import { Routes } from "@angular/router";

export const DefectLocationRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./defectLocation.component').then(m => m.DefectLocation),
        children: [
            {
                path: '',
                redirectTo: 'defectlocationquery',
                pathMatch: 'full'
            },
            {
                path: 'defectlocationquery',
                loadComponent: () => import('./defectLocationQuery/defectLocationQuery.component').then(m => m.DefectLocationQuery)
            },
            {
                path: 'defectlocationlist',
                loadComponent: () => import('./defectLocationList/defectLocationList.component').then(m => m.DefectLocationList)
            },
            {
                path: 'defectlocationformview',
                loadComponent: () => import('./defectLocationFormView/defectLocationFormView.component').then(m => m.DefectLocationFormView)
            }
        ]
    }
];
