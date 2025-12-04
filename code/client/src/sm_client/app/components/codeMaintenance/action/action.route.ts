import { Routes } from '@angular/router';

/**
 * Action Code Maintenance Routes
 * Route constant for Action module with child routes
 * Used with loadChildren in app-routing.module.ts
 */
export const ActionRoute: Routes = [
    {
        path: '',
        loadComponent: () => import('./action.component').then(m => m.Action),
        children: [
            {
                path: '',
                redirectTo: 'actionquery',
                pathMatch: 'full'
            },
            {
                path: 'actionquery',
                loadComponent: () => import('./actionQuery/actionQuery.component').then(m => m.ActionQuery)
            },
            {
                path: 'actionlist',
                loadComponent: () => import('./actionList/actionList.component').then(m => m.ActionList)
            },
            {
                path: 'actionformview',
                loadComponent: () => import('./actionFormView/actionFormView.component').then(m => m.ActionFormView)
            }
        ]
    }
];