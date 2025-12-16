import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./apqVoid.component').then(m => m.ApqVoid),
    children: [
        {
            path: "",
            redirectTo: 'apqvoidquery',
            pathMatch: 'full'
        },
        {
            path: 'apqvoidquery',
            loadComponent: () => import('./apqVoidQuery/apqVoidQuery.component').then(m => m.ApqVoidQuery)
        },
        {
            path: 'apqvoidlist',
            loadComponent: () => import('./apqVoidList/apqVoidList.component').then(m => m.ApqVoidList)
        },
        {
            path: 'apqvoidform',
            loadComponent: () => import('./apqVoidForm/apqVoidForm.component').then(m => m.ApqVoidForm)
        }
    ]
}];

export const ApqVoidRoute = applyUnsavedChangesGuard(routes);