import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./designAuthority.component').then(m => m.DesignAuthority),
        children: [
            {
                path: '',
                redirectTo: 'designauthorityquery',
                pathMatch: 'full'
            },
            {
                path: 'designauthorityquery',
                loadComponent: () => import('./designAuthorityQuery/designAuthorityQuery.component').then(m => m.DesignAuthorityQuery)
            },
            {
                path: 'designauthoritylist',
                loadComponent: () => import('./designAuthorityList/designAuthorityList.component').then(m => m.DesignAuthorityList)
            },
            {
                path: 'designauthorityformview',
                loadComponent: () => import('./designAuthorityFormView/designAuthorityFormView.component').then(m => m.DesignAuthorityFormView)
            }
        ]
    }
];

export const DesignAuthorityRoutes = applyUnsavedChangesGuard(routes);
