import { Routes } from '@angular/router';

export const FracasRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./fracas.component').then(m => m.Fracas),
        children: [
            {
                path: '',
                redirectTo: 'fracasquery',
                pathMatch: 'full'
            },
            {
                path: 'fracasquery',
                loadComponent: () => import('./fracasQuery/fracasQuery.component').then(m => m.FracasQuery)
            },
            {
                path: 'fracaslist',
                loadComponent: () => import('./fracasList/fracasList.component').then(m => m.FracasList)
            },
            {
                path: 'fracasformview',
                loadComponent: () => import('./fracasFormView/fracasFormView.component').then(m => m.FracasFormView)
            }
        ]
    }
];
