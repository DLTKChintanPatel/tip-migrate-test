import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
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

export const FracasRoutes = applyUnsavedChangesGuard(routes);
