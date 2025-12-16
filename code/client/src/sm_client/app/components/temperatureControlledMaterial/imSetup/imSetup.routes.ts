import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./imSetup.component').then(m => m.ImSetup),
    children: [
        {
            path: '',
            redirectTo: 'revisionhistory',
            pathMatch: 'full'
        },
        {
            path: 'revisionhistory',
            loadComponent: () => import('./revisionHistory/revisionHistory.component').then(m => m.RevisionHistory)
        },
        {
            path: 'activation',
            loadComponent: () => import('./activation/activation.component').then(m => m.Activation)
        },
        {
            path: 'validation',
            loadComponent: () => import('./validation/validation.component').then(m => m.Validation)
        },
        {
            path: 'comments',
            loadComponent: () => import('./comments/comments.component').then(m => m.Comments)
        }
    ]
}];

export const ImSetupRoute = applyUnsavedChangesGuard(routes);
